import test from 'node:test';
import assert from 'node:assert/strict';
import * as T from 'three';
import {createFireRing,FIRE_RING} from '../meca-fire-001.js';
import {createMecaDrive} from '../meca-001.js';
import {createMecaArms} from '../meca-grip-001.js';
import {createMeca} from '../meca-model-001.js';
import {createGranularEarth} from '../granular-earth-001.js';
const w={W:64,H:64,idx:(x,z)=>x>=0&&z>=0&&x<64&&z<64?x+z*64:-1,waterAt:()=>0};
test('JFB-01: Sandbox-only, saved equipment, no automatic activation',()=>{
 const career=createMecaArms({tool:'fire'},false);assert.equal(career.attachment,null);assert(!career.equipFire(true));
 const sandbox=createMecaArms({},true);assert(sandbox.equipFire(true));assert.deepEqual(sandbox.snapshot(),{equipped:false,tool:'fire'});assert.equal(createMecaArms(sandbox.snapshot(),true).attachment,'fire');
 assert(sandbox.equipSaw(true));assert.equal(sandbox.attachment,'saw');
});
test('the visible expanding ring covers each cell once, clipped at the game-map edge',()=>{
 for(const dt of [1/60,1/30,.09]){
  const f=createFireRing({x:4,z:35},64,64),seen=new Set();
  while(!f.done){const s=f.step(dt);for(const p of s.cells){assert(!seen.has(p.id));assert(s.contact(p.x,p.z));seen.add(p.id);}}
  let expected=0;for(let z=0;z<64;z++)for(let x=0;x<64;x++)if(Math.hypot(x-4,z-35)<=FIRE_RING.radius){expected++;assert(seen.has(w.idx(x,z)));}
  assert.equal(seen.size,expected);assert(!seen.has(w.idx(30,35)));
 }
});
test('fire jump visibly higher, one impact, planted stance and touching wrist pad; normal jump emits nothing',()=>{
 const p={x:40,z:40,yaw:0},d=createMecaDrive(p,()=>true,()=>0),m=createMeca(new T.Scene()),g=createMecaArms({},true);g.equipFire(true);d.requestJump('fire');let high=0,impacts=0,poseSeen=false,minHand=Infinity;
 for(let i=0;i<400;i++){d.update(1/60,0,0);const f=d.frame();m.render(d.pose,f,g,()=>0);high=Math.max(high,...f.feet.map(q=>q.y));if(d.takeImpact())impacts++;
  if(f.jump==='land'&&f.firePose>.95){poseSeen=true;const bb=new T.Box3().setFromObject(m.fist,true);minHand=Math.min(minHand,bb.min.y);assert(bb.min.y>-.075&&bb.min.y<.14);assert(m.legs[1].shin.position.y<m.legs[0].shin.position.y-.30);}
 }
 assert.equal(impacts,1);assert(high>7&&poseSeen&&!d.jumping&&d.pose.z>p.z+5);assert(m.core.root.visible);assert(minHand<.10);
 d.requestJump();for(let i=0;i<300;i++){d.update(1/60,0,0);assert.equal(d.takeImpact(),null);}
 d.requestJump('fire');for(let i=0;i<50;i++)d.update(1/60,0,0);d.relocate(p);assert.equal(d.takeImpact(),null);assert(!d.jumping);
});
test('crater shifts fine terrain to rim, persists and is forbidden in Career',()=>{
 const e=createGranularEarth(w,null,()=>false,()=>false,{sandbox:true,fineTerrain:true});assert(e.fireCrater(30,30,3.5)>0);assert(e.height(30,30)<-.35);assert(e.height(34,30)>.08);
 const saved=e.snapshot(),total=saved.fineVertices.reduce((a,p)=>a+p[1],0);assert.equal(total,0);
 const restored=createGranularEarth(w,saved,()=>false,()=>false,{sandbox:true,fineTerrain:true});assert.equal(restored.height(30,30),e.height(30,30));
 const career=createGranularEarth(w,null,()=>false,()=>false,{sandbox:false,fineTerrain:true});assert.equal(career.fireCrater(30,30,3.5),0);assert.equal(career.height(30,30),0);
});
test('JFB right arm returns exactly to its neutral articulation after all landing frames',()=>{
 const p={x:40,z:40,yaw:0},d=createMecaDrive(p,()=>true,()=>0),g=createMecaArms({},true),m=createMeca(new T.Scene()),fresh=createMeca(new T.Scene());
 g.equipFire(true);d.requestJump('fire');
 for(let i=0;i<360;i++){d.update(1/60,0,0);const f=d.frame();m.render(d.pose,f,g,()=>0);}
 assert(!d.jumping);fresh.render(d.pose,d.frame(),g,()=>0);
 for(const k of ['shoulder','upper','lower','wrist'])assert(m.arms[0][k].quaternion.angleTo(fresh.arms[0][k].quaternion)<1e-6,'no lingering orientation: '+k);
 const shoulder=m.arms[0].upper.getWorldPosition(new T.Vector3()),wrist=m.arms[0].wrist.getWorldPosition(new T.Vector3());
 assert(wrist.y<shoulder.y-1,'right arm must not be flipped upward after the jump');
});
