import test from 'node:test';
import assert from 'node:assert/strict';
import * as T from 'three';
import {createAgroCombine} from '../combine-model-001.js';
import {createAgriculture,harvestTankCapacity} from '../agriculture-001.js';
import {buildGrainHeader,grainWork,grainCut,headerApproach,headerContains,parkedHeader} from '../grain-header-001.js';
import {buildCornHeader,cornCut,cornWork,cornContains} from '../corn-header-001.js';

function field(crop,plantedAt=0){
 const w={W:40,H:40,idx:(x,z)=>x+40*z,grid:Array(1600).fill(null),land:Array(1600).fill(null),unlocked:()=>true,waterAt:()=>false,getClock:()=>1800};
 const f=createAgriculture(w);
 f.load({version:5,nextId:2,bagged:0,baggedCrops:{},plots:[{id:1,x:10,z:10,width:8,depth:8,area:64,state:'prepared',axis:'z',crop,stock:0,stockCrops:{},tank:0,cover:'2'.repeat(64),plantedAt}]});
 return f;
}
for(const crop of ['wheat','canola','corn']){
 test('Cereais · corte físico e capacidade · '+crop,()=>{
  const f=field(crop),first=grainWork(f,1,13.5,10-grainCut.offset,0,1);
  assert.equal(first.changed,crop==='corn'?0:4);
  assert.equal(f.get(1).cover.slice(0,8),crop==='corn'?'22222222':'22000022');
  assert.equal(grainWork(f,1,13.5,10-grainCut.offset,0,1).changed,0);
  for(let z=10;z<18;z++)for(const x of [11.5,15.5])grainWork(f,1,x,z-grainCut.offset,0,1);
  const p=f.get(1);
  assert.equal(p.tank,crop==='corn'?0:64);assert.equal(harvestTankCapacity(p),96);
  assert.equal(f.coverage(p).seeded,64-p.tank);
  if(crop!=='corn'){assert(f.unload(1).ok);assert.equal(f.get(1).stockCrops[crop],p.tank);}
  const young=field(crop,1799);grainWork(young,1,13,9,0,1);assert.equal(young.get(1).tank,0);
 });
}
test('Cereais · engate em curva, área ocupada, animação e descarte',()=>{
 const scene=new T.Scene(),v=createAgroCombine(scene,null,buildGrainHeader),pose={x:13,z:8,yaw:Math.PI/2};
 const n=k=>scene.getObjectByName(k),q=parkedHeader(pose);
 assert(headerContains(q,14.9,9));assert(!headerContains(q,13,8));
 assert(headerApproach(q,pose).aligned);assert(!headerApproach(q,{...pose,z:8.4}).aligned);
 assert(!headerApproach(q,{...pose,yaw:0}).aligned);
 assert.equal(v.lowered,false);
 for(let i=0;i<10;i++)v.render({...pose,dt:.05,speed:1,down:true,working:true});
 assert(v.lowered);
 const reel=n('combine_reel'),auger=n('grain_screw'),knife=n('grain_knife');
 assert(reel.rotation.x>0&&auger.rotation.x>0&&Math.abs(knife.position.x)>0);
 assert(!n('chopped_straw').visible);
 v.render({...pose,down:true,cut:true});assert(n('chopped_straw').visible);
 const before=reel.rotation.x;
 v.park(q);v.render({...pose,x:8,working:true,down:true});
 assert.equal(n('combine_platform').parent,scene);assert.equal(reel.rotation.x,before);
 assert.equal(v.lowered,false);v.park(null);
 assert(v.root.getObjectByName('combine_platform'));
 assert(v.stats.triangles<11500&&v.stats.batches<=22);
 v.dispose();assert.equal(scene.children.length,0);
});

test('M8 · rolos colhem todo o campo de milho maduro e descarregam só milho',()=>{
 const f=field('corn'),id=1;
 for(const wrong of [field('wheat'),field('canola'),field('corn',1799)]){
  assert.equal(cornWork(wrong,id,13,10-cornCut.offset,0,1).changed??0,0);
  assert.equal(wrong.get(id).tank,0);
 }
 assert.equal(cornWork(f,id,13,10-cornCut.offset-.55,0,1).changed,0);
 assert.equal(cornWork(f,id,13,10-cornCut.offset,0,1).changed,3);
 assert.equal(f.get(id).cover.slice(0,8),'22000222');
 for(let z=10;z<18;z++)for(const x of [13,16,10])cornWork(f,id,x,z-cornCut.offset,0,1);
 const n=64;assert.equal(f.get(id).tank,n);assert.equal(harvestTankCapacity(f.get(id)),96);
 assert.equal(f.coverage(f.get(id)).seeded,64-n);
 assert(f.unload(id).ok);assert.deepEqual(f.get(id).stockCrops,{corn:n});
});
test('M8 · colisão das pontas, trava no engate, garras, rosca e troca sem acumular geometria',()=>{
 const scene=new T.Scene(),v=createAgroCombine(scene,null,buildCornHeader);
 const q={x:4,z:7,yaw:Math.PI/2},loose=parkedHeader(q);
 assert(cornContains(loose,loose.x+1.24,loose.z+1.37));
 assert(!cornContains(loose,loose.x+1.4,loose.z));
 const screw=scene.getObjectByName('corn_screw');
 const g=scene.getObjectByName('corn_gathering_chains').children[0].geometry;
 const pos=g.attributes.position.array,before=pos.slice(),cost=v.stats;
 assert(!v.exchange(buildGrainHeader,loose));
 for(let i=0;i<12;i++)v.render({...q,dt:.05,speed:1,down:true,working:true});
 assert(v.lowered&&screw.rotation.x>0);
 assert(pos.some((value,i)=>value!==before[i]));
 const angle=screw.rotation.x;v.park(loose);v.render({...q,working:true,down:true});
 assert.equal(screw.rotation.x,angle);
 for(let i=0;i<3;i++){
  assert(v.exchange(buildGrainHeader,loose));assert(!scene.getObjectByName('corn_platform'));
  assert(v.exchange(buildCornHeader,loose));assert.deepEqual(v.stats,cost);
 }
 v.park(null);assert(v.root.getObjectByName('corn_platform'));
 assert(cost.triangles<11500&&cost.batches<=22);v.dispose();assert.equal(scene.children.length,0);
});
