import test from 'node:test';
import assert from 'node:assert/strict';
import * as T from 'three';
import {createVehicleRenderBatches} from '../render-batches-001.js';
import {createLogisticsVisual} from '../agro-logistics-visual-001.js';

test('parked vehicle batches preserve world geometry, source objects, materials, shadows and edits',()=>{
 const scene=new T.Scene(),root=new T.Group(),part=new T.Group();root.userData.vehicleName='test';root.position.set(17,2,9);root.rotation.y=.4;scene.add(root);root.add(part);
 const mat=new T.MeshStandardMaterial({color:0xff1111}),glass=mat.clone();glass.transparent=true;
 const geo=new T.BoxGeometry(1,2,3),sources=[];
 for(let i=0;i<16;i++){const m=new T.Mesh(geo,mat);m.position.set(i*.4,0,0);m.castShadow=i<8;m.receiveShadow=true;part.add(m);sources.push(m);}
 const transparent=new T.Mesh(geo,glass);part.add(transparent);
 const renderer=createVehicleRenderBatches(scene),count=()=>scene.children.filter(o=>o.name==='agro-vehicle-render-batch');
 renderer.render(()=>assert.equal(count().length,0));
 renderer.render(()=>{
  assert.equal(count().length,2);assert.equal(count().reduce((n,m)=>n+m.geometry.index.count,0),16*geo.index.count);
  assert.equal(sources.filter(o=>o.visible).length,0);assert.equal(transparent.visible,true);
  assert.equal(count().filter(o=>o.castShadow).length,1);
  const a=new T.Box3().setFromObject(count().find(o=>o.castShadow),true);const b=new T.Box3();for(const o of sources.slice(0,8))b.union(new T.Box3().setFromObject(o,true));
  assert.ok(a.min.distanceTo(b.min)<1e-5&&a.max.distanceTo(b.max)<1e-5);
 });
 assert.equal(count().length,0);assert.ok(sources.every(o=>o.visible));
 part.rotation.y=.3;renderer.render(()=>assert.equal(count().length,0));
 renderer.render(()=>assert.equal(count().length,2));
 sources[0].visible=false;renderer.render(()=>assert.equal(count().length,0));renderer.render(()=>assert.equal(count().length,2));assert.equal(sources[0].visible,false);
 geo.attributes.position.needsUpdate=true;renderer.render(()=>assert.equal(count().length,0));
 assert.throws(()=>renderer.render(()=>{throw new Error('draw');}),/draw/);assert.ok(sources.slice(1).every(o=>o.visible));assert.equal(count().length,0);
 renderer.dispose();
});

test('logistics batches keep near geometry, cull in sectors, preserve cargo and restore detail',()=>{
 const scene=new T.Scene(),world={coords:i=>({x:i%128,z:Math.floor(i/128)})},nodes=new Map(),moves=new Map();
 for(let i=0;i<160;i++){const id=(i%80)+Math.floor(i/80)*128;nodes.set(id,{type:'belt',dir:0,item:i%2?'wheat':null});}
 const net={nodes,moves,curve:()=>0,outputCell:i=>i};
 const visual=createLogisticsVisual(scene,world,net,()=>0),staticRoot=visual.root.children[0];
 const detail=staticRoot.children.map(m=>[m,m.geometry]);
 assert.ok(detail.length>2);assert.equal(detail.reduce((n,[m])=>n+m.count,0),320);
 const camera=new T.PerspectiveCamera();camera.position.set(0,0,0);visual.update(.5,.03,null,camera);
 assert.ok(detail.some(([m,g])=>m.geometry!==g)&&detail.some(([m,g])=>m.geometry===g));
 camera.position.set(39,0,0);visual.update(.5,.03,null,camera);assert.ok(detail.every(([m,g])=>m.geometry===g));
 const cargo=visual.root.children.filter(m=>m.isInstancedMesh).find(m=>m.count===80);assert.ok(cargo);
 const version=cargo.instanceMatrix.version;visual.update(.5,.03,null,camera);assert.equal(cargo.instanceMatrix.version,version);
 nodes.get(1).dir=1;visual.update(.5,.03,null,camera);assert.ok(cargo.instanceMatrix.version>version);
});
