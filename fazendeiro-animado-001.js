import * as T from 'three';
import {copyFarmer,farmerClip,makePose} from './fazendeiro-corpo-001.js?v=001';

// Fazendeiro com esqueleto e ferramentas na mão. Mesma interface de fazendeiro.js:
// root e update(dt,distância,ângulo,noAr,impacto). O jogo move e levanta; aqui só se anima.
const VERSION='001';
export const FARMER_SCALE=.557;
// Avanço de um ciclo inteiro (dois passos) já na escala do jogo.
export const WALK_STRIDE=.756*(26/30)*FARMER_SCALE,RUN_STRIDE=4.56*(14/30)*FARMER_SCALE;
// Tempo no ar da animação de pulo; o resto dela amortece a chegada.
const AIR=2/3;
// clip: animação. lean: inclinação extra da coluna no golpe, em radianos, para a lâmina alcançar o
// chão. time e hit, em segundos: duração do ciclo e instante em que a célula muda; a animação inteira é
// acelerada para caber em time. pour: trecho da animação em que sai água.
// carry: pose dos braços entre os golpes, quando o início da animação é curvado demais para só carregar.
export const TOOLS=Object.freeze({
 plow:{clip:'arar',right:'enxada',lean:0,time:1.6,hit:.98},
 seed:{clip:'semear',left:'saco_sementes',lean:0,time:26/30,hit:.45,standing:true},
 harvest:{clip:'colher',right:'foice',left:'feixe_trigo',lean:.12,time:1.4,hit:.64,carry:'parado'},
 water:{clip:'regar',right:'regador',lean:0,time:2.8,hit:1.3,pour:[.3,2.5]}
});
const CLIPS=['parado','andar','correr','pular','dirigir',...Object.values(TOOLS).map(t=>t.clip)];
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
  const clip=farmerClip(assets,name);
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
 const drops=22,water=new T.InstancedMesh(new T.BoxGeometry(.010,.034,.010),new T.MeshBasicMaterial({color:0xa9dcf2,transparent:true,opacity:.75}),drops);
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
 let tool=null,working=false,speed=0,phase=0,heading=0,jump=-1;
 // swing: segundos desde o início do golpe, contados pelo jogo; null só carrega.
 // Ao guardar, a ferramenta some na hora, sem esperar a transição do corpo.
 function setTool(next,swing=null){
  next=TOOLS[next]?next:null;working=!!next&&swing!==null;
  if(next!==tool){tool=next;for(const [id,list] of Object.entries(held))for(const o of list)o.visible=id===tool;}
  if(tool){const t=TOOLS[tool],p=parts[t.clip];p.time=working?Math.min(swing/t.time*p.length,p.length-.001):0;}
 }
 function update(dt,distance,angle,air,impact){
  const soft=1-Math.exp(-dt*14);
  if(dt>0)speed+=(distance/dt-speed)*soft;
  heading+=Math.atan2(Math.sin(angle-heading),Math.cos(angle-heading))*(dt?1-Math.exp(-dt*16):1);
  root.rotation.y=heading;
  const move=T.MathUtils.smoothstep(speed,.06,.32),run=T.MathUtils.smoothstep(speed,.55,1.5);
  // A fase avança com o chão percorrido: o pé apoiado não desliza em nenhuma velocidade.
  const cycle=distance/T.MathUtils.lerp(WALK_STRIDE,RUN_STRIDE,run);
  phase=(phase+cycle)%1;
  if(air&&jump<0||air&&jump>AIR)jump=0;
  else if(jump>=0){
   jump+=dt;
   if(air)jump=Math.min(jump,AIR);
   else if(impact)jump=Math.max(jump,AIR);
   else if(jump<AIR||jump>=parts.pular.length||move>.5)jump=-1;
  }
  parts.andar.time=phase*parts.andar.length;parts.correr.time=phase*parts.correr.length;
  for(const p of [parts.parado,parts.dirigir])p.time=(p.time+dt)%p.length;
  if(jump>=0)parts.pular.time=Math.min(jump,parts.pular.length-.001);
  const spec=tool&&TOOLS[tool],job=spec&&parts[spec.clip];
  // Pernas: o golpe usa o corpo inteiro. O de semear dá uma passada, então os pés ficam na pose parada.
  const legs=jump>=0?{pular:1}:{[working&&!spec.standing?spec.clip:'parado']:1-move,andar:move*(1-run),correr:move*run};
  const arms=job?{[!working&&spec.carry||spec.clip]:1}:legs;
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
  const [a,b]=spec?.pour??[1,0];
  pour(dt,working&&job.time>=a&&job.time<=b);
 }
 update(0,0,0,false,false);
 return {root,water,update,setTool,sit,hold,state:()=>({tool,working,speed,phase,jump,drops:fall.length,clip:tool&&TOOLS[tool].clip})};
}
