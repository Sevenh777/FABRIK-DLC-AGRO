import test from 'node:test';
import assert from 'node:assert/strict';
import * as T from 'three';
import {createCompactRig} from '../compact-tractor-model-001.js';
const pose={x:0,yaw:0,z:0};
test('SET7 pequeno mantém rodas, engate e limite de malhas',()=>{
 const rig=createCompactRig(new T.Scene());
 const wheels=rig.root.children.filter(o=>o.isGroup&&o.children[0]?.isGroup);
 assert.equal(wheels.length,4);
 rig.render({...pose,steer:.31},{...pose,z:-1.81},{travel:.25});
 for(const w of wheels){
  assert.equal(w.rotation.y,w.position.z>0?.31:0);
  assert(Math.abs(w.children[0].rotation.x-.25/(w.position.y*rig.root.scale.y))<1e-6);
 }
 let meshes=0;
 for(const o of [rig.cart,rig.root])o.traverse(m=>{if(m.isMesh)meshes++;});
 assert(meshes<=18);
 rig.render(pose,null);assert(!rig.cart.visible);
});
test('carretinha abre para fora e mantém haste presa durante o basculamento',()=>{
 const rig=createCompactRig(new T.Scene()),tail=rig.cart.getObjectByName('tampa'),shaft=rig.cart.getObjectByName('haste');
 for(const tipping of [true,false]){
  for(let i=0;i<60;i++){
   rig.render(pose,pose,{dt:.03,cargo:12,crop:'corn',tipping});
   const a=shaft.localToWorld(new T.Vector3(0,1,0)),b=rig.bed.localToWorld(new T.Vector3(0,-.065,.615));
   assert(a.distanceTo(b)<.00001);
  }
  if(tipping){assert(rig.bed.rotation.x<-.60);assert(tail.rotation.x+rig.bed.rotation.x>.4);}
  else assert(Math.abs(tail.rotation.x)<.001);
 }
});
test('trator pequeno encolhe, mas a barra de tração alcança o pino gravado nas partidas',()=>{
 const rig=createCompactRig(new T.Scene());rig.render(pose,null);rig.root.updateMatrixWorld(true);
 const top=new T.Box3().setFromObject(rig.root);assert(top.max.y>1.3&&top.max.y<1.45,'cerca de 2,5 m: '+top.max.y*1.86);
 const bar=new T.Box3().setFromObject(rig.root.getObjectByName('barra de tração'));
 assert(bar.min.z< -.79&&bar.min.z> -.85,'pino a 0,79: '+bar.min.z);assert(bar.min.y<.40&&bar.max.y>.38,'altura do engate');
});
