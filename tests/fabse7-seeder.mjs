import test from 'node:test';
import assert from 'node:assert/strict';
import * as T from 'three';
import {createMedium} from '../medium-fabse7-001.js';
import {createFabHitch,pinAt,covers} from '../fabse7-hitch-001.js';

function setup(saved={tool:'seed',down:true},height=()=>0){
 const scene=new T.Scene(),pose={x:0,z:0,yaw:0,speed:0};
 const v={pose,visual:createMedium(scene)};
 const kit=createFabHitch(scene,v,saved,{height,free:()=>true,valid:()=>true});
 function advance(n,travel=0,dt=1/60){
  for(let i=0;i<n;i++){
   kit.step(dt);
   v.visual.render({...pose,down:kit.lower,dt,travel});
   kit.update(dt,travel);
  }
 }
 advance(1,0,0);
 return {kit,v,advance,rows:kit.seed.rows};
}
test('as três saídas acompanham os tubos e os dosadores respeitam as sementes disponíveis',()=>{
 const {kit,v,advance,rows}=setup();
 v.pose.yaw=Math.PI/2;advance(1);
 const points=[];
 kit.sow((x,z)=>{points.push([x,z]);return points.length<3?{changed:1}:{needSeeds:true};});
 assert.equal(points.length,3);
 for(const [i,row] of rows.entries()){
  const tube=row.arm.localToWorld(new T.Vector3(0,-16,-24));
  assert(Math.hypot(tube.x-points[i][0],tube.z-points[i][1])<.01);
 }
 advance(4,.01);
 assert(rows[0].meter.rotation.x>0&&rows[1].meter.rotation.x>0);
 assert.equal(rows[2].meter.rotation.x,0);
 v.down=false;advance(60);
 const phase=rows.map(r=>r.tire.rotation.x);advance(6,.05);
 assert.deepEqual(rows.map(r=>r.tire.rotation.x),phase);
 kit.sow(()=>assert.fail('semeadeira levantada'));
});
test('rodas seguem os desníveis individualmente e percorrem distâncias diferentes na curva',()=>{
 const {rows,advance,v}=setup(undefined,(x,z)=>x>.4&&z< -2.08?.05:0);
 assert(rows[2].fork.rotation.x>rows[1].fork.rotation.x+.08);
 assert(Math.abs(rows[1].fork.rotation.x-rows[0].fork.rotation.x)<1e-6);
 for(const row of rows){
  const axle=row.tire.getWorldPosition(new T.Vector3());
  const end=row.shock.localToWorld(new T.Vector3(0,1,0));
  assert(Math.hypot(axle.y-end.y,axle.z-end.z)<1e-6);
 }
 v.pose.yaw=.03;advance(1,.08);
 assert(rows[0].tire.rotation.x>rows[1].tire.rotation.x);
 assert(rows[1].tire.rotation.x>rows[2].tire.rotation.x);
});
test('soltura mantém peças separadas no save e só permite novo engate depois de afastar',()=>{
 const {kit,v,advance}=setup({tool:'seed',down:false});
 v.pose.speed=.3;kit.release();assert(!kit.busy);
 v.pose.speed=0;kit.release();advance(120);
 const state=kit.snapshot();
 assert(state.seedReleased&&state.plow&&state.seed&&!v.tool);
 const {kit:k,v:copy,advance:tick}=setup(state);
 assert.deepEqual(k.snapshot(),state);
 copy.pose.speed=-.2;assert(!k.approach(-.01));
 copy.pose.z+=1;copy.pose.speed=1;k.approach(.01);
 copy.pose.z-=1;copy.pose.speed=-1;assert(k.approach(-.01));tick(120);
 assert.equal(copy.tool,'seed');assert.equal(k.seed.root.parent,copy.visual.socket);
 assert.deepEqual(k.plow.parked,state.plow);
});
test('save anterior com arado engatado preserva o arado e recebe uma única semeadeira fora dele',()=>{
 const {kit,v}=setup({tool:'plow',down:true});
 assert.equal(v.tool,'plow');assert(v.down);assert(kit.seed.parked);
 assert(!kit.attachedAt(kit.seed.parked.x,kit.seed.parked.z-.3));
 const pin=pinAt(v.pose);
 assert(covers(pin,.72,pin.z-1.14,0,'seed'));
 assert(!covers(pin,.36,pin.z-1.14,0,'seed'));
 assert(!covers(pin,.72,pin.z-1.14,0,'plow'));
});
