import * as T from 'three';
import {clone} from 'three/addons/utils/SkeletonUtils.js';

// Partes comuns do fazendeiro com esqueleto: a pé, na moto e na abertura.
// Cada uso recebe um esqueleto próprio; geometria, materiais e animações são os mesmos.
export function copyFarmer({farmer}){
 const model=clone(farmer.scene);
 // A pose muda a cada quadro e o volume calculado na pose inicial cortaria o corpo na borda da tela.
 model.traverse(o=>{if(o.isMesh)o.frustumCulled=false;});
 return model;
}
export const farmerClip=({farmer},name)=>{
 const clip=farmer.animations.find(c=>c.name===name);if(!clip)throw Error('Falta a animação '+name);
 return clip;
};

// Ajustes por cima da animação, em coordenadas do mundo. undo() devolve a pose da animação e deve vir antes
// do próximo quadro dela: o mixer só regrava o osso cujo valor mudou.
export function makePose(model){
 const V=()=>new T.Vector3(),Q=()=>new T.Quaternion(),pure=new Map(),place=new Map();
 const arms=Object.fromEntries(['D','E'].map(s=>[s,['braco_','antebraco_','mao_','pega_'].map(n=>model.getObjectByName(n+s))]));
 const legs=Object.fromEntries(['D','E'].map(s=>[s,['coxa_','canela_','pe_'].map(n=>model.getObjectByName(n+s))]));
 const S=V(),E=V(),W=V(),G=V(),goal=V(),dir=V(),pole=V(),elbow=V(),a=V(),b=V(),q=Q(),p=Q(),hand=Q(),none=Q();
 // Gira um osso por uma rotação dada no mundo.
 function turn(bone,world){
  if(!pure.has(bone))pure.set(bone,bone.quaternion.clone());
  bone.parent.getWorldQuaternion(p);
  bone.quaternion.premultiply(p).premultiply(world).premultiply(p.invert());
  bone.updateWorldMatrix(false,true);
 }
 // Desloca um osso por um vetor do mundo.
 function shift(bone,world){
  if(!place.has(bone))place.set(bone,bone.position.clone());
  bone.getWorldPosition(a).add(world);bone.position.copy(bone.parent.worldToLocal(a));bone.updateWorldMatrix(false,true);
 }
 // Leva a palma ao ponto e gira a mão junto com ele. O cotovelo dobra para o lado em que a animação o deixou.
 // Fora do alcance, o braço estica o que falta em vez de soltar a mão.
 // elbowTo, se vier, é para onde o cotovelo deve apontar no mundo: abre o braço e o tira de dentro do tronco.
 function reach(side,point,handTurn=none,weight=1,elbowTo=null){
  const [upper,lower,wrist,palm]=arms[side];
  wrist.getWorldPosition(W);palm.getWorldPosition(G);
  q.copy(none).slerp(handTurn,weight);
  wrist.getWorldQuaternion(hand).premultiply(q);
  goal.copy(G).lerp(point,weight).sub(G.sub(W).applyQuaternion(q));
  bend(upper,lower,wrist,elbowTo,weight);
 }
 // Leva o tornozelo ao ponto e gira o pé. O joelho dobra para o lado em que a animação o deixou.
 function step(side,ankle,footTurn){
  const [upper,lower,foot]=legs[side];
  foot.getWorldQuaternion(hand).premultiply(footTurn);goal.copy(ankle);
  bend(upper,lower,foot);
 }
 // Dois ossos até goal, com a ponta na orientação hand.
 function bend(upper,lower,wrist,to=null,weight=1){
  upper.getWorldPosition(S);lower.getWorldPosition(E);wrist.getWorldPosition(W);
  let m=S.distanceTo(E),n=E.distanceTo(W);
  dir.copy(goal).sub(S);const span=dir.length();dir.normalize();
  const stretch=span*1.0001/(m+n);
  if(stretch>1){
   for(const bone of [lower,wrist]){if(!place.has(bone))place.set(bone,bone.position.clone());bone.position.multiplyScalar(stretch);}
   m*=stretch;n*=stretch;upper.updateWorldMatrix(false,true);lower.getWorldPosition(E);wrist.getWorldPosition(W);
  }
  const along=(span*span+m*m-n*n)/(2*span);
  pole.copy(E).sub(S);a.copy(W).sub(S).normalize();pole.addScaledVector(a,-pole.dot(a));
  if(to)pole.normalize().lerp(to,weight);
  pole.addScaledVector(dir,-pole.dot(dir)).setLength(Math.sqrt(Math.max(0,m*m-along*along)));
  elbow.copy(S).addScaledVector(dir,along).add(pole);
  turn(upper,q.setFromUnitVectors(a.copy(E).sub(S).normalize(),b.copy(elbow).sub(S).normalize()));
  lower.getWorldPosition(E);wrist.getWorldPosition(W);
  turn(lower,q.setFromUnitVectors(a.copy(W).sub(E).normalize(),b.copy(S).addScaledVector(dir,span).sub(E).normalize()));
  // A mão fica na orientação pedida, sem herdar o giro do antebraço.
  wrist.getWorldQuaternion(q);turn(wrist,q.invert().premultiply(hand));
 }
 return {turn,shift,reach,step,undo(){for(const [bone,value] of pure)bone.quaternion.copy(value);for(const [bone,value] of place)bone.position.copy(value);pure.clear();place.clear();}};
}
