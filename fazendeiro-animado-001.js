import * as T from 'three';

// Fazendeiro com esqueleto e ferramentas na mão. Mesma interface de fazendeiro.js:
// root e update(dt,distância,ângulo,noAr,impacto). O jogo move e levanta; aqui só se anima.
const VERSION='001';
export const FARMER_SCALE=.557;
// Avanço de um ciclo inteiro (dois passos) já na escala do jogo.
export const WALK_STRIDE=.756*(26/30)*FARMER_SCALE,RUN_STRIDE=4.56*(14/30)*FARMER_SCALE;
// Tempo no ar da animação de pulo; o resto dela amortece a chegada.
const AIR=2/3;
// clip: animação. lean: inclinação extra da coluna, em radianos, para a lâmina alcançar o chão com as
// pernas em pé. rest: ponto da animação que serve para só carregar. pour: trecho em que sai água.
export const TOOLS=Object.freeze({
 plow:{clip:'arar',right:'enxada',lean:0,rest:0},
 seed:{clip:'semear',left:'saco_sementes',lean:0,rest:0,stepping:true},
 harvest:{clip:'colher',right:'foice',left:'feixe_trigo',lean:.12,rest:0},
 water:{clip:'regar',right:'regador',lean:0,rest:0,pour:[.3,2.5]}
});
const CLIPS=['parado','andar','correr','pular',...Object.values(TOOLS).map(t=>t.clip)];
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

export function createFarmer({farmer,tools}){
 const root=new T.Group(),model=farmer.scene,bone=n=>model.getObjectByName(n);
 root.name='Fazendeiro animado';root.userData.wholeShadow=true;root.add(model);root.scale.setScalar(FARMER_SCALE);
 // A pose muda a cada quadro e o volume calculado na pose inicial cortaria o corpo na borda da tela.
 model.traverse(o=>{if(o.isMesh)o.frustumCulled=false;});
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
  const clip=farmer.animations.find(c=>c.name===name);if(!clip)throw Error('Falta a animação '+name);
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

 let tool=null,working=false,wet=false,speed=0,phase=0,heading=0,jump=-1;
 // Some na hora em que a ferramenta é guardada, sem esperar a transição do corpo.
 function setTool(next,{work=true,water:hasWater=false}={}){
  next=TOOLS[next]?next:null;working=!!next&&work;wet=next==='water'&&hasWater;
  if(next!==tool){
   tool=next;
   for(const [id,list] of Object.entries(held))for(const o of list)o.visible=id===tool;
   // Semear começa no mesmo pé da passada; as outras, do início do golpe.
   if(tool){const p=parts[TOOLS[tool].clip];p.time=TOOLS[tool].stepping?phase*p.length:0;}
  }
 }
 const want={};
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
  parts.parado.time=(parts.parado.time+dt)%parts.parado.length;
  if(jump>=0)parts.pular.time=Math.min(jump,parts.pular.length-.001);
  const spec=tool&&TOOLS[tool],job=spec&&parts[spec.clip];
  if(job){
   // Correndo, um lance de sementes a cada duas passadas; andando, um por passada, como na animação.
   if(!working)job.time=spec.rest;
   else if(spec.stepping&&move>.01)job.time+=job.length*cycle*(1-.5*run);
   else job.time+=dt;
   job.time%=job.length;
  }
  // Pernas: parado com a ferramenta usa a ação inteira; semear já tem passada e, parado, não marcha no lugar.
  const legs=jump>=0?{pular:1}:{[job&&working&&!spec.stepping?spec.clip:'parado']:1-move,andar:move*(1-run),correr:move*run};
  const arms=job?{[spec.clip]:1}:legs;
  const blend=dt?1-Math.exp(-dt*18):1;
  let up=0,low=0;
  for(const [name,p] of Object.entries(parts)){
   p.upWeight+=((arms[name]??0)-p.upWeight)*blend;p.lowWeight+=((legs[name]??0)-p.lowWeight)*blend;
   if(p.upWeight<.002)p.upWeight=0;if(p.lowWeight<.002)p.lowWeight=0;
   up+=p.upWeight;low+=p.lowWeight;
  }
  for(const p of Object.values(parts)){
   p.up.time=p.low.time=p.time;
   p.up.setEffectiveWeight(up?p.upWeight/up:0);p.low.setEffectiveWeight(low?p.lowWeight/low:0);
  }
  spine.quaternion.copy(spinePure);mixer.update(0);spinePure.copy(spine.quaternion);
  // O tronco da ferramenta foi feito sobre o quadril dela. Com as pernas andando, a coluna repõe essa inclinação.
  const share=job?(p=>p.upWeight/(up||1)*(1-p.lowWeight/(low||1)))(job):0;
  if(share>.001&&job.hip){
   hipTool.fromArray(job.hip.evaluate(job.time));
   if(working)hipTool.premultiply(lean.setFromAxisAngle(axis,spec.lean));
   spine.quaternion.premultiply(hipTool).premultiply(lean.copy(hips.quaternion).invert());
   spine.quaternion.copy(hipTool.copy(spinePure).slerp(spine.quaternion,share));
  }
  const [a,b]=spec?.pour??[1,0];
  pour(dt,wet&&working&&job.time>=a&&job.time<=b);
 }
 update(0,0,0,false,false);
 return {root,water,update,setTool,state:()=>({tool,working,speed,phase,jump,drops:fall.length,clip:tool&&TOOLS[tool].clip})};
}
