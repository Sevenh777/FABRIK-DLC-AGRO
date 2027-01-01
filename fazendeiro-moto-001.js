import * as T from 'three';
import {BIKE_SCALE as K} from './bike-size.js?v=001';
import {copyFarmer,farmerClip,makePose} from './fazendeiro-corpo-001.js?v=002';

// Piloto com esqueleto na SET7 Serra 250. A animação foi feita com o guidão reto; aqui o tronco e os
// braços acompanham a direção. Mesma interface do piloto de peças: body, pose(compressão) e show().
export const RIDER_SCALE=.80,GRIP=Object.freeze({x:.264,y:.183,z:-.026});
const ARM=/^(braco|antebraco|mao|dedos|pontas|polegar|pega)_/;

// Só os triângulos presos aos ossos do braço, para a câmera interna. Usa os mesmos vértices da malha inteira.
export function armsOf(mesh){
 const g=mesh.geometry,{skinIndex,skinWeight}=g.attributes,bones=mesh.skeleton.bones.map(b=>ARM.test(b.name)),keep=[];
 const share=i=>{let n=0;for(let k=0;k<4;k++)if(bones[skinIndex.getComponent(i,k)])n+=skinWeight.getComponent(i,k);return n;};
 for(let i=0;i<g.index.count;i+=3){
  const t=[0,1,2].map(k=>g.index.getX(i+k));
  if(t.every(v=>share(v)>.5))keep.push(...t);
 }
 if(!keep.length)return null;
 const cut=new T.BufferGeometry();for(const [name,a] of Object.entries(g.attributes))cut.setAttribute(name,a);cut.setIndex(keep);
 const out=new T.SkinnedMesh(cut,mesh.material);out.name='Luvas e braços';out.frustumCulled=false;
 out.bind(mesh.skeleton,mesh.bindMatrix);mesh.parent.add(out);return out;
}

export function createRider(assets,bars){
 const body=new T.Group(),model=copyFarmer(assets);
 body.name='Fazendeiro animado';body.scale.setScalar(RIDER_SCALE);body.add(model);
 const whole=[];model.traverse(o=>{if(o.isMesh)whole.push(o);});
 const arms=whole.filter(o=>o.isSkinnedMesh).map(armsOf).filter(Boolean);
 const mixer=new T.AnimationMixer(model),action=mixer.clipAction(farmerClip(assets,'pilotar'));action.play();
 const adjust=makePose(model),[spine,chest,head,right,left,armD,armE]=['coluna','peito','cabeca','ombro_D','ombro_E','braco_D','braco_E'].map(n=>model.getObjectByName(n));
 const up=new T.Vector3(),side=new T.Vector3(),q=new T.Quaternion(),turn=new T.Quaternion(),frame=new T.Quaternion(),point=new T.Vector3();
 const about=(axis,angle)=>q.setFromAxisAngle(axis,angle);
 let first=false;
 function pose(compression){
  const angle=bars.rotation.y;
  adjust.undo();action.time=performance.now()*.001%action.getClip().duration;mixer.update(0);
  body.updateWorldMatrix(true,true);
  body.getWorldQuaternion(frame);up.set(0,1,0).applyQuaternion(frame);side.set(1,0,0).applyQuaternion(frame);
  // O tronco gira com o guidão e se inclina um pouco para a mão de fora alcançar a manopla.
  if(!first){
   adjust.turn(spine,about(side,.34*Math.abs(angle)+Math.max(-.032,Math.min(.032,compression*.35))));
   adjust.turn(spine,about(up,angle*.36));adjust.turn(chest,about(up,angle*.36));
   for(const shoulder of [right,left])adjust.turn(shoulder,about(up,angle*.55));
   adjust.turn(head,about(side,-.28*Math.abs(angle)));
  }else{
   // Na câmera interna só os braços aparecem. Eles saem de baixo e de trás da lente, sem manga na frente da vista.
   for(const [arm,s] of [[armD,-1],[armE,1]])adjust.shift(arm,point.set(s*.05,-.24,-.10).multiplyScalar(K).applyQuaternion(frame));
  }
  bars.updateWorldMatrix(true,false);about(up,angle);turn.copy(q);
  for(const [s,x] of [['D',-GRIP.x],['E',GRIP.x]])adjust.reach(s,bars.localToWorld(point.set(x,GRIP.y,GRIP.z)),turn);
 }
 return {body,pose,show(occupied,inside){
  first=inside;
  for(const o of whole)o.visible=occupied&&!inside;
  for(const o of arms)o.visible=occupied&&inside;
 }};
}
