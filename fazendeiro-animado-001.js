import {unlit} from './unlit-001.js?v=001';
import * as T from 'three';
import {copyFarmer,farmerClip,makePose} from './fazendeiro-corpo-001.js?v=003';
import {runClip,RUNS} from './fazendeiro-corrida-001.js?v=002';
import {swimClip,SWIM,SWIM_CLIPS} from './fazendeiro-nado-001.js?v=004';

// Fazendeiro com esqueleto e ferramentas na mão. Mesma interface de fazendeiro.js:
// root e update(dt,distância,ângulo,noAr,impacto). O jogo move e levanta; aqui só se anima.
const VERSION='001';
export const FARMER_SCALE=.557;
// Avanço de um ciclo inteiro (dois passos) já na escala do jogo.
export const WALK_STRIDE=.756*(26/30)*FARMER_SCALE,JOG_STRIDE=RUNS.trote.stride*FARMER_SCALE,RUN_STRIDE=RUNS.correr.stride*FARMER_SCALE;
// Na corrida o pé esquerdo toca o chão no começo do ciclo; no andar, em 8% dele.
const RUN_PHASE=.92;
// Tempo no ar da animação de pulo; o resto dela amortece a chegada.
const AIR=2/3;
// clip: animação. lean: inclinação extra da coluna no golpe, em radianos, para a lâmina alcançar o
// chão. time e hit, em segundos: duração do ciclo e instante em que a célula muda; a animação inteira é
// acelerada para caber em time. pour: trecho da animação em que sai água.
// carry: pose dos braços entre os golpes, quando o início da animação é curvado demais para só carregar.
// Com 'ombro', a ferramenta vai apoiada no ombro direito e o resto do corpo anda como se estivesse livre.
export const TOOLS=Object.freeze({
 plow:{clip:'arar',right:'enxada',lean:0,time:1.6,hit:.98,carry:'ombro'},
 seed:{clip:'semear',left:'saco_sementes',lean:0,time:26/30,hit:.45,standing:true},
 harvest:{clip:'colher',right:'foice',left:'feixe_trigo',lean:.12,time:1.4,hit:.64,carry:'parado'},
 water:{clip:'regar',right:'regador',lean:0,time:2.8,hit:1.3,pour:[.3,2.5]}
});
const CLIPS=['parado','andar','trote','correr','pular','dirigir',...SWIM_CLIPS,...Object.values(TOOLS).map(t=>t.clip)];
const UPPER=/^(coluna|peito|ombro|braco|antebraco|mao|dedos|pontas|polegar|pega|pescoco|cabeca)/;

let pending=null;
// Baixa uma vez só. Se falhar, a próxima chamada tenta de novo; quem chama continua com o modelo antigo.
export function loadFarmer(read=readModel){
 return pending??=Promise.all([read('fazendeiro'),read('ferramentas')])
  .then(([farmer,tools])=>({farmer,tools})).catch(e=>{pending=null;throw e;});
}
async function readModel(name){
 const [{GLTFLoader},data]=await Promise.all([import('three/addons/loaders/GLTFLoader.js'),
  fetch('./modelos/'+name+'.glb?v='+VERSION).then(r=>{if(!r.ok)throw Error(name+'.glb: '+r.status);return r.arrayBuffer();})]);
 return new GLTFLoader().parseAsync(data,'');
}

export function createFarmer(assets){
 const {tools}=assets,root=new T.Group(),model=copyFarmer(assets),bone=n=>model.getObjectByName(n);
 root.name='Fazendeiro animado';root.userData.wholeShadow=true;root.add(model);root.scale.setScalar(FARMER_SCALE);
 model.updateMatrixWorld(true);
 const [bindD,bindE]=['pega_D','pega_E'].map(n=>bone(n).getWorldQuaternion(new T.Quaternion()).invert());
 // Ferramentas presas na pose inicial, antes de qualquer animação.
 const held={};
 for(const [id,t] of Object.entries(TOOLS)){
  held[id]=[];
  for(const [name,hand] of [[t.right,'pega_D'],[t.left,'pega_E']]){
   if(!name)continue;
   const o=tools.scene.getObjectByName(name),grip=bone(hand);
   if(!o||!grip)throw Error('Falta no modelo: '+name);
   root.updateMatrixWorld(true);
   o.quaternion.copy(grip.getWorldQuaternion(new T.Quaternion())).invert();
   o.position.set(0,0,0);o.visible=false;
   o.traverse(q=>{if(q.isMesh)q.frustumCulled=false;});
   grip.add(o);held[id].push(o);
  }
 }
 const spout=held.water[0].getObjectByName('bico_regador'),spine=bone('coluna'),hips=bone('quadril');

 // Cada animação vira duas: da coluna para cima e da cintura para baixo.
 const mixer=new T.AnimationMixer(model),parts={};
 for(const name of CLIPS){
  const clip=RUNS[name]?runClip(assets,name):SWIM_CLIPS.includes(name)?swimClip(assets,name):farmerClip(assets,name);
  const cut=(tag,upper)=>{
   const a=mixer.clipAction(new T.AnimationClip(name+tag,clip.duration,clip.tracks.filter(k=>UPPER.test(k.name)===upper)));
   a.play();a.setEffectiveWeight(0);return a;
  };
  const turn=clip.tracks.find(k=>k.name==='quadril.quaternion');
  parts[name]={length:clip.duration,time:0,up:cut('·cima',true),low:cut('·pernas',false),upWeight:0,lowWeight:0,
   hip:turn?.createInterpolant(new Float32Array(4))};
 }
 const spinePure=spine.quaternion.clone(),hipTool=new T.Quaternion(),lean=new T.Quaternion(),axis=new T.Vector3(1,0,0);

 // Gotas em coordenadas do mundo. Saem com a velocidade de quem anda e caem perto do bico.
 const drops=22,water=new T.InstancedMesh(new T.BoxGeometry(.010,.034,.010),unlit(new T.MeshBasicMaterial({color:0xa9dcf2,transparent:true,opacity:.75})),drops);
 water.name='Água do regador';water.frustumCulled=false;water.userData.noShadow=true;water.count=0;
 const fall=[],from=new T.Vector3(),aim=new T.Vector3(),put=new T.Object3D(),was=new T.Vector3(),drift=new T.Vector3();let spill=0;
 function pour(dt,on){
  // Passo longo demais para ser caminhada (troca de lugar) não empurra a água.
  if(dt>0){drift.subVectors(root.position,was).divideScalar(dt).setY(0);if(drift.length()>6)drift.set(0,0,0);was.copy(root.position);}
  for(let i=fall.length;i--;){
   const d=fall[i];d.vy-=6*dt;d.x+=d.vx*dt;d.y+=d.vy*dt;d.z+=d.vz*dt;
   if(d.y<=d.ground)fall.splice(i,1);
  }
  spill=on?Math.min(2,spill+dt*46):0;
  if(spill>=1){
   root.updateMatrixWorld(true);spout.getWorldPosition(from);aim.set(0,0,1).transformDirection(spout.matrixWorld);
   for(;spill>=1&&fall.length<drops;spill--){
    const r=()=>Math.random()-.5;
    fall.push({x:from.x+r()*.045,y:from.y+r()*.02,z:from.z+r()*.045,vx:drift.x+aim.x*.42+r()*.18,vy:-.15+r()*.1,vz:drift.z+aim.z*.42+r()*.18,ground:root.position.y});
   }
  }
  water.count=fall.length;water.visible=root.visible&&fall.length>0;
  fall.forEach((d,i)=>{put.position.set(d.x,d.y,d.z);put.updateMatrix();water.setMatrixAt(i,put.matrix);});
  if(fall.length)water.instanceMatrix.needsUpdate=true;
 }

 // Só na abertura: quanto do tronco e das pernas ainda está sentado, de 0 a 1.
 const pose=makePose(model),seat={up:0,low:0};
 function sit(up,low=up){seat.up=up;seat.low=low;}
 // Depois de update e de posicionar a raiz: leva as mãos a pontos do mundo, como o aro do volante.
 function hold(points,turn,weight){root.updateMatrixWorld(true);for(const [side,point] of Object.entries(points))pose.reach(side,point,turn,weight);}
 // Objeto comprido nas mãos, como a vara de pesca: point é onde a palma segura e want, a orientação do cabo (z ao longo dele).
 const wrists={D:bindD,E:bindE},wish=new T.Quaternion(),own=new T.Quaternion();
 function grip(side,point,want,weight=1,elbowTo=null){
  root.updateMatrixWorld(true);bone('pega_'+side).getWorldQuaternion(own).multiply(wrists[side]);
  pose.reach(side,point,wish.copy(want).multiply(own.invert()),weight,elbowTo);
 }
 // Inclina para a frente e gira o tronco. Antes das mãos.
 function tilt(forward,twist){
  root.updateMatrixWorld(true);root.getWorldQuaternion(own);wish.setFromEuler(new T.Euler(forward,twist,0,'YXZ'));
  pose.turn(spine,wish.premultiply(own).multiply(own.invert()));
 }
 // Enxada no ombro: palma e ferramenta em relação ao peito, medidas na pose parada, e a pose em que o golpe termina.
 const chest=bone('peito'),palm=bone('pega_D'),shoulder={palm:new T.Vector3(),turn:new T.Quaternion()},ground={palm:new T.Vector3(),turn:new T.Quaternion()};
 const front={palm:new T.Vector3(-.13,1.04,.33),turn:new T.Quaternion().setFromRotationMatrix(new T.Matrix4().makeBasis(new T.Vector3(1,0,0),new T.Vector3(0,.2,-.98),new T.Vector3(0,.98,.2)))};
 let rest=0,lead=0;
 const at=new T.Vector3(),toolTurn=new T.Quaternion(),now=new T.Quaternion();
 function shoulderCarry(o,weight){
  root.updateMatrixWorld(true);
  const s=T.MathUtils.smoothstep(rest,0,1);
  chest.getWorldQuaternion(now);
  at.copy(shoulder.palm).multiplyScalar(FARMER_SCALE).applyQuaternion(now).add(chest.getWorldPosition(from));
  toolTurn.copy(now).multiply(shoulder.turn);
  if(!working&&s<1){
   // Do fim do golpe até o ombro, com o cabo subindo pela frente do corpo.
   root.getWorldQuaternion(now);root.getWorldPosition(from);
   const world=p=>aim.copy(p.palm).multiplyScalar(FARMER_SCALE).applyQuaternion(now).add(from),low=s<.5,k=low?s*2:s*2-1;
   if(low){at.copy(world(ground)).lerp(world(front),k);toolTurn.copy(now).multiply(ground.turn).slerp(now.multiply(front.turn),k);}
   else{at.lerp(world(front),1-k);toolTurn.slerp(now.multiply(front.turn),1-k);}
  }
  o.getWorldQuaternion(now);pose.reach('D',at,toolTurn.multiply(now.invert()),weight);
 }
 // Parado e virando, cada pé fica onde pisou até o corpo passar dele; aí dá um passo curto. Yaw e posição são do
 // mundo, relativos à raiz, que não anda nesse momento.
 const feet=['E','D'].map(side=>({side,bone:bone('pe_'+side),yaw:0,x:0,z:0,go:null,y:1,down:false})),ankle=new T.Vector3(),up=new T.Vector3(0,1,0);
 const steps=[];let planted=false,calm=0;
 const wrap=a=>Math.atan2(Math.sin(a),Math.cos(a));
 function mark(f){if(steps.length<8)steps.push({side:f.side,x:ankle.x,z:ankle.z,yaw:f.yaw});}
 function stand(dt,still,turn){
  if(!still){planted=false;return;}
  root.updateMatrixWorld(true);
  // Lugar de cada pé na pose parada, em relação ao corpo.
  for(const f of feet){
   f.bone.getWorldPosition(ankle).sub(root.position);f.y=ankle.y;
   const c=Math.cos(heading),s=Math.sin(heading);f.u=ankle.x*c-ankle.z*s;f.v=ankle.x*s+ankle.z*c;
   if(!planted){f.yaw=heading;f.go=null;f.x=ankle.x;f.z=ankle.z;}
  }
  planted=true;calm=Math.abs(turn)>.01?0:calm+dt;
  const lag=f=>Math.abs(wrap(heading-f.yaw)),moving=feet.find(f=>f.go);
  if(!moving){
   // O pé do lado para onde ele vira sai primeiro. Ao parar de virar, um último passo acerta os pés.
   const [a,b]=wrap(heading+turn-feet[0].yaw)>=0?feet:[feet[1],feet[0]],f=lag(b)>lag(a)+.05?b:a;
   if(lag(f)>(calm>.10?.07:.36))f.go={t:0,time:T.MathUtils.clamp(.26-lag(f)*.09,.13,.24),x:f.x,z:f.z,yaw:f.yaw};
  }
  for(const f of feet){
   let lift=0;
   if(f.go){
    const g=f.go;g.t+=dt;const k=Math.min(1,g.t/g.time),e=k*k*(3-2*k),to=heading+T.MathUtils.clamp(turn,-.5,.5)*(1-k),c=Math.cos(to),s=Math.sin(to);
    f.yaw=g.yaw+wrap(to-g.yaw)*e;f.x=g.x+(f.u*c+f.v*s-g.x)*e;f.z=g.z+(-f.u*s+f.v*c-g.z)*e;lift=Math.sin(k*Math.PI)*.055;
    if(k>=1){f.go=null;ankle.set(f.x,0,f.z).add(root.position);mark(f);}
   }
   if(!f.go&&!lift&&lag(f)<.002)continue;
   ankle.set(f.x,f.y+lift,f.z).add(root.position);
   pose.step(f.side,ankle,now.setFromAxisAngle(up,wrap(f.yaw-heading)));
  }
 }
 // Andando, a pegada sai quando o tornozelo chega à altura de apoio.
 function footfalls(on){
  if(!on){for(const f of feet)f.down=true;return;}
  root.updateMatrixWorld(true);
  for(const f of feet){
   f.bone.getWorldPosition(ankle);const h=(ankle.y-root.position.y)/FARMER_SCALE,down=f.down?h<.21:h<.165;
   if(down&&!f.down){f.yaw=heading;mark(f);}
   f.down=down;
  }
 }
 let tool=null,working=false,speed=0,phase=0,strokes=0,heading=0,jump=-1;
 // swing: segundos desde o início do golpe, contados pelo jogo; null só carrega.
 // Ao guardar, a ferramenta some na hora, sem esperar a transição do corpo.
 function setTool(next,swing=null){
  next=TOOLS[next]?next:null;const begin=!working;working=!!next&&swing!==null;
  // Saindo do ombro, o golpe pula a parte em que a lâmina subiria do chão. A hora de acertar não muda.
  if(working&&begin)lead=TOOLS[next].carry==='ombro'?rest*.56:0;
  if(next!==tool){tool=next;for(const [id,list] of Object.entries(held))for(const o of list)o.visible=id===tool;}
  if(tool){const t=TOOLS[tool],p=parts[t.clip];const k=working&&swing<t.hit?lead+swing/t.hit*(t.hit-lead):swing;p.time=working?Math.min(k/t.time*p.length,p.length-.001):0;}
 }
 // swim: 0 em pé, 1 nadando. Nadando, root.position.y é a linha da água.
 function update(dt,distance,angle,air,impact,swim=0){
  const soft=1-Math.exp(-dt*14);
  if(dt>0)speed+=(distance/dt-speed)*soft;
  // Parado, o corpo vira no ritmo dos passos; andando, acompanha a direção quase na hora.
  const turn=wrap(angle-heading),quick=dt?1-Math.exp(-dt*16):1,still=!distance&&speed<.12&&!air&&jump<0&&!working&&!seat.low&&!swim;
  heading+=still&&dt?T.MathUtils.clamp(turn*quick,-dt*5.2,dt*5.2):turn*quick;
  root.rotation.y=heading;
  const move=T.MathUtils.smoothstep(speed,.06,.32),run=T.MathUtils.smoothstep(speed,.55,1.4),fast=T.MathUtils.smoothstep(speed,1.6,2.9);
  // A fase avança com o chão percorrido: o pé apoiado não desliza em nenhuma velocidade.
  const cycle=distance/T.MathUtils.lerp(T.MathUtils.lerp(WALK_STRIDE,JOG_STRIDE,run),RUN_STRIDE,fast);
  phase=(phase+cycle)%1;
  const stroke=T.MathUtils.smoothstep(speed,.15,.9);
  if(swim){
   // Ao arrancar e ao parar, as braçadas seguem um ritmo mínimo.
   strokes=(strokes+Math.max(distance/SWIM.stride,dt*.35*stroke))%1;parts.nadar.time=strokes*parts.nadar.length;
   parts.boiar.time=(parts.boiar.time+dt)%parts.boiar.length;
  }
  if(swim>.5)jump=-1;
  else if(air&&jump<0||air&&jump>AIR)jump=0;
  else if(jump>=0){
   jump+=dt;
   if(air)jump=Math.min(jump,AIR);
   else if(impact)jump=Math.max(jump,AIR);
   else if(jump<AIR||jump>=parts.pular.length||move>.5)jump=-1;
  }
  parts.andar.time=phase*parts.andar.length;for(const n of ['trote','correr'])parts[n].time=(phase+RUN_PHASE)%1*parts[n].length;
  for(const p of [parts.parado,parts.dirigir])p.time=(p.time+dt)%p.length;
  if(jump>=0)parts.pular.time=Math.min(jump,parts.pular.length-.001);
  const spec=tool&&TOOLS[tool],job=spec&&parts[spec.clip];
  // Pernas: o golpe usa o corpo inteiro. O de semear dá uma passada, então os pés ficam na pose parada.
  const dry=jump>=0?{pular:1}:{[working&&!spec.standing?spec.clip:'parado']:1-move,andar:move*(1-run),trote:move*run*(1-fast),correr:move*run*fast};
  const legs=swim?{...Object.fromEntries(Object.entries(dry).map(([k,v])=>[k,v*(1-swim)])),nadar:swim*stroke,boiar:swim*(1-stroke)}:dry;
  const onShoulder=!!spec&&spec.carry==='ombro';
  const arms=job&&!(onShoulder&&!working)?{[!working&&spec.carry||spec.clip]:1}:legs;
  rest=!onShoulder?1:dt?T.MathUtils.clamp(rest+(working?-dt/.32:dt/.5),0,1):rest;
  const seated=(list,n)=>n?{...Object.fromEntries(Object.entries(list).map(([k,v])=>[k,v*(1-n)])),dirigir:n}:list;
  const wantUp=seated(arms,seat.up),wantLow=seated(legs,seat.low);
  const blend=dt?1-Math.exp(-dt*18):1;
  let up=0,low=0;
  for(const [name,p] of Object.entries(parts)){
   p.upWeight+=((wantUp[name]??0)-p.upWeight)*blend;p.lowWeight+=((wantLow[name]??0)-p.lowWeight)*blend;
   if(p.upWeight<.002)p.upWeight=0;if(p.lowWeight<.002)p.lowWeight=0;
   up+=p.upWeight;low+=p.lowWeight;
  }
  for(const p of Object.values(parts)){
   p.up.time=p.low.time=p.time;
   p.up.setEffectiveWeight(up?p.upWeight/up:0);p.low.setEffectiveWeight(low?p.lowWeight/low:0);
  }
  pose.undo();spine.quaternion.copy(spinePure);mixer.update(0);spinePure.copy(spine.quaternion);
  // O tronco da ferramenta foi feito sobre o quadril dela. Com as pernas andando, a coluna repõe essa inclinação.
  const share=job?(p=>p.upWeight/(up||1)*(1-p.lowWeight/(low||1)))(job):0;
  if(share>.001&&job.hip){
   hipTool.fromArray(job.hip.evaluate(job.time));
   if(working)hipTool.premultiply(lean.setFromAxisAngle(axis,spec.lean));
   spine.quaternion.premultiply(hipTool).premultiply(lean.copy(hips.quaternion).invert());
   spine.quaternion.copy(hipTool.copy(spinePure).slerp(spine.quaternion,share));
  }
  stand(dt,still&&dt>0,wrap(angle-heading));footfalls(move>.3&&jump<0&&!swim);
  const load=onShoulder?(working?T.MathUtils.smoothstep(rest,0,1):1):0;
  if(load>.001)shoulderCarry(held[tool][0],load);
  const [a,b]=spec?.pour??[1,0];
  pour(dt,working&&job.time>=a&&job.time<=b);
 }
 update(0,0,0,false,false);
 {
  // Fim do golpe de arar, medido na própria animação.
  const read=(p,t,o)=>{root.updateMatrixWorld(true);root.worldToLocal(palm.getWorldPosition(p));o.getWorldQuaternion(t);};
  const hoe=held.plow[0],p=parts.arar;
  for(const q of Object.values(parts)){q.up.setEffectiveWeight(0);q.low.setEffectiveWeight(0);}
  p.up.time=p.low.time=0;p.up.setEffectiveWeight(1);p.low.setEffectiveWeight(1);mixer.update(0);read(ground.palm,ground.turn,hoe);
  p.up.setEffectiveWeight(0);p.low.setEffectiveWeight(0);
  parts.parado.up.setEffectiveWeight(1);parts.parado.low.setEffectiveWeight(1);mixer.update(0);root.updateMatrixWorld(true);
  // Cabo do peito ao ombro direito, lâmina atrás e virada para fora.
  const z=new T.Vector3(-.05,.66,-.75).normalize(),x=new T.Vector3(.1,.75,.66).addScaledVector(z,-new T.Vector3(.1,.75,.66).dot(z)).normalize();
  const want=new T.Quaternion().setFromRotationMatrix(new T.Matrix4().makeBasis(x,new T.Vector3().crossVectors(z,x),z));
  chest.getWorldQuaternion(now).invert();shoulder.turn.copy(now).multiply(want);
  shoulder.palm.set(-.21,1.17,.27).multiplyScalar(FARMER_SCALE).sub(chest.getWorldPosition(from)).applyQuaternion(now).divideScalar(FARMER_SCALE);
  parts.parado.up.setEffectiveWeight(0);parts.parado.low.setEffectiveWeight(0);
  for(const q of Object.values(parts))q.upWeight=q.lowWeight=0;
  spinePure.copy(spine.quaternion);update(0,0,0,false,false);
 }
 return {root,water,update,setTool,sit,hold,grip,tilt,steps,state:()=>({tool,working,speed,phase,strokes,jump,drops:fall.length,clip:tool&&TOOLS[tool].clip})};
}
