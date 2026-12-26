import test from 'node:test';
import assert from 'node:assert/strict';
import * as T from 'three';
import {VORTEX,createVortexFlight,createVortexCharge,sweptCells} from '../meca-vortex-001.js';
import {createMecaArms} from '../meca-grip-001.js';
import {createMeca} from '../meca-model-001.js';
import {createMecaDrive} from '../meca-001.js';
import {createSandboxTrees} from '../sandbox-trees-001.js';
import {createSandboxDemolition} from '../sandbox-demolition-001.js';
import {createSandboxFleet} from '../sandbox-fleet-001.js';
const world={W:192,H:192,idx:(x,z)=>x>=0&&z>=0&&x<192&&z<192?z*192+x:-1};
test('V-01 is sandbox-only, charge is single-shot, cancel on detach, no active shot saved',()=>{
 const career=createMecaArms({tool:'vortex'});assert.equal(career.attachment,null);assert(!career.equipVortex(true));
 const g=createMecaArms({},true);assert(g.equipVortex(true));assert(g.vortex.begin());assert(!g.vortex.begin());assert(!g.equipSaw(true));
 let n=0;for(let i=0;i<100;i++)n+=+g.vortex.update(.03);assert.equal(n,1);assert(!g.vortex.busy);
 assert.deepEqual(g.snapshot(),{equipped:false,tool:'vortex'});assert(!createMecaArms(g.snapshot(),true).vortex.busy);
 assert(g.equipSaw(true));assert.equal(g.attachment,'saw');
});
test('fictional effect crosses the map continuously and stops on the map edge',()=>{
 for(const dt of [1/30,1/60,.1]){
  const f=createVortexFlight({x:8,z:5},0,world.W,world.H),visited=new Set();let n=0;
  while(!f.done){const {a,b}=f.step(dt);for(const p of sweptCells(a,b,world.W,world.H))visited.add(p.id);assert(++n<1000);}
  assert.equal(f.length,186);for(let z=5;z<192;z++){assert(visited.has(world.idx(8,z)));assert(visited.has(world.idx(10,z)));assert(!visited.has(world.idx(14,z)));}
 }
 const f=createVortexFlight({x:4,z:4},Math.PI/4,192,192);assert(Math.abs(f.length-Math.hypot(187,187))<1e-7);
});
test('three prongs rotate as one, knees flex while feet stay fixed',()=>{
 const p={x:10,z:10,yaw:0},d=createMecaDrive(p,()=>true,()=>0),g=createMecaArms({},true),m=createMeca(new T.Scene());
 g.equipVortex(true);m.render(p,d.frame(),g,()=>0);assert(m.vortex.root.visible);assert(!m.claw.root.visible&&!m.saw.root.visible);
 assert.equal(m.vortex.prongs.length,3);const y=m.body.position.y,feet=m.legs.map(l=>l.foot.position.clone());g.vortex.begin();for(let i=0;i<20;i++)g.vortex.update(.05);
 m.render(p,d.frame(),g,()=>0);assert(m.body.position.y<y-.35);assert(m.legs.every((l,i)=>l.foot.position.distanceTo(feet[i])<1e-5));
 assert(m.vortex.rotor.rotation.z>0);const mouth=m.vortex.mouth.getWorldPosition(new T.Vector3());assert(mouth.z>p.z+1&&mouth.y>.25);
});
test('erased tree, structure and vehicle persist, without trunk, rubble or wreck; unrelated entities survive',()=>{
 const trees=createSandboxTrees(world),q={id:world.idx(10,10),x:10,z:10,i:10,j:10,sx:1,sy:1,sz:1,r:.2},other={...q,id:world.idx(15,10),i:15,x:15};
 trees.register(q);trees.register(other);assert(trees.erase(q.id));assert(!trees.blocks(10,10));assert(trees.blocks(15,10));
 const reload=createSandboxTrees(world,trees.snapshot(),()=>0,trees.removedSnapshot());reload.register(q);assert(reload.isFallen(q.id));
 const scene=new T.Scene(),d=createSandboxDemolition(world,scene,()=>0);
 const part=()=>({x0:9,x1:11,z0:9,z1:11,y0:0,y1:2,x:10,y:1,z:10,w:2,h:2,d:2,color:0xaaaaaa});
 let n=0;const group=new T.Group();scene.add(group);const o=d.register({id:'house',nodes:[group],parts:[part()],onDestroy(){n++;}});
 assert.equal(d.eraseAt(10,10).length,1);assert.equal(n,1);assert.equal(group.parent,null);assert(!d.blocks(10,10));assert.equal(o.debris.length,0);d.update(0);assert.equal(d.mesh.count,0);
 const d2=createSandboxDemolition(world,new T.Scene(),()=>0,d.snapshot());d2.register({id:'house',nodes:[],parts:[part()]});d2.update(0);assert(d2.isDestroyed('house'));assert.equal(d2.mesh.count,0);assert(!d2.blocks(10,10));
 const fleet=createSandboxFleet([],scene),car=new T.Group();scene.add(car);assert(fleet.erase('bike'));fleet.visual('bike',car);assert(!car.visible);assert(fleet.broken('bike'));assert(!fleet.erased('utv'));assert(!fleet.shards.has('bike'));
 const f2=createSandboxFleet(fleet.snapshot(),scene),copy=new T.Group();f2.visual('bike',copy);assert(!copy.visible);assert(f2.erased('bike'));f2.repair('bike');f2.visual('bike',copy);assert(copy.visible);assert(!f2.broken('bike'));
});
