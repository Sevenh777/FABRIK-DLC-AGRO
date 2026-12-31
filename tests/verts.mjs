import test from 'node:test';
import assert from 'node:assert/strict';
import * as T from 'three';
import {findVerts,vertsLayout,bays,exhibits} from '../verts-site.js';
import {showroomModel} from '../verts-stock.js';
const site={x:75,z:126,end:156},layout=vertsLayout(site);
test('Verts prefere o sul, preserva partidas ocupadas e exige ligação com a estrada',()=>{
 const world={idx:(x,z)=>x+192*z,publicRoads:{mask:new Uint8Array(192*192)}};
 assert.equal(findVerts(world,()=>false),null);
 world.publicRoads.mask.fill(1,156*192,157*192);
 assert.deepEqual(findVerts(world,()=>false),site);
 const alt=findVerts(world,(_,x,z)=>x===72&&z===152);
 assert.deepEqual(alt,{x:44,z:126,end:156});
 assert.deepEqual(findVerts(world,()=>false,alt),alt);
 assert.equal(findVerts(world,()=>true),null);
});
test('Portões abertos, vitrine sólida, acesso ao balcão e passagem na ilha',()=>{
 const blocked=(x,z,vehicle)=>layout.blocks(site.x+x,site.z+z,vehicle);
 for(let z=4.8;z<31;z+=.1)assert(!blocked(-3,z),'corredor em '+z);
 assert(blocked(-4.7,7.6));assert(!blocked(-3,6));assert(blocked(-3,6,true));assert(blocked(-3,4));
 assert(blocked(4,23.13));assert(!blocked(11.8,-.2));
 assert(!blocked(1,20));assert(!blocked(1,21.81));
 assert.equal(layout.nearest(73,135),null);
 assert.equal(bays.length,14);
 for(const [id,x,z] of exhibits){
  assert(blocked(x,z));assert.equal(layout.nearest(site.x+x,site.z+z),id);
 }
});
test('Implementos reais em escala, isolados entre sessões e sem vínculos de engate',()=>{
 for(const [id,x,z,yaw,w,d] of exhibits.slice(-3)){
  const model=showroomModel(id),other=showroomModel(id);
  assert.notEqual(model,other);assert(!model.parent);
  model.position.set(x,0,z);model.rotation.y=yaw;
  const bounds=new T.Box3().setFromObject(model),size=bounds.getSize(new T.Vector3());
  assert(Math.abs(bounds.min.y)<.001);
  assert(Math.abs(size.x-w)<.08&&Math.abs(size.z-d)<.08,id);
  assert.equal(other.position.x,0);assert(model.children.length<5);
 }
});
