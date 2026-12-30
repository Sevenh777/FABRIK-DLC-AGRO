import * as T from 'three';
import assert from 'node:assert/strict';
import {unlinkSync} from 'node:fs';
import {entry,key,storage} from './sandbox-harness.mjs';

try{
 const career=key.replace(/sandbox$/,'career');
 storage.set(key,'{"run":"sandbox"}');storage.set(career,'{"run":"career"}');
 location.search='?visita=estrada';
 const g=await import(entry.href+'?estrada');
 assert.equal(g.AGRO_SAVE_KEY,key+'.estrada');
 const w=g.world,roads=g.scene.getObjectByName('village_roads');
 const ground=roads.children.filter(m=>m.name==='Estrada de chão');
 assert(ground.length>1&&g.verts&&g.marketView);
 const ray=new T.Raycaster(new T.Vector3(),new T.Vector3(0,-1,0));
 function onRoad(x,z){
  ray.ray.origin.set(x,2,z);
  return ray.intersectObjects(ground,false).some(({uv,object})=>{
   const {map,alphaMap}=object.material;
   const {data,width,height}=map.image;
   const pixel=Math.floor(uv.x*width)+width*Math.floor((uv.y%1)*height);
   const cell=w.idx(Math.round(x),Math.round(z));
   return data[4*pixel+3]>=107&&alphaMap.image.data[2*cell+1]===255;
  });
 }
 assert(onRoad(g.orbit.target.x,g.orbit.target.z));
 const spine=new Set(w.publicRoads.spine.filter(i=>{
  const {x,z}=w.coords(i);
  // The market's own forecourt covers the first part of the guide.
  return x!==g.marketView.root.position.x||z>=19;
 }));
 let checked=0;
 for(const i of spine){
  const {x,z}=w.coords(i);
  assert(onRoad(x,z),'centro da via em '+x+','+z);checked++;
  for(let k=1;k<8;k++){
   if(spine.has(i+1)){assert(onRoad(x+k/8,z),'curva em '+x+','+z);checked++;}
   if(spine.has(i+w.W)){assert(onRoad(x,z+k/8),'curva em '+x+','+z);checked++;}
  }
 }
 assert(checked>4000);
 g.startWalk();assert.equal(g.mode,'walk');
 assert(Math.hypot(g.walk.x-16.7,g.walk.z-26)<1);
 g.save();
 assert(storage.has(g.AGRO_SAVE_KEY));
 assert.equal(storage.get(key),'{"run":"sandbox"}');assert.equal(storage.get(career),'{"run":"career"}');
 console.log('Visita à estrada, caminhada, saves isolados e piso contínuo em '+checked+' pontos.');
}finally{unlinkSync(entry);}
