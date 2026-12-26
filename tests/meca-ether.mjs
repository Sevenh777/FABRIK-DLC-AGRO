import test from 'node:test';
import assert from 'node:assert/strict';
import * as T from 'three';
import {createEtherBoost,ETHER} from '../meca-ether-001.js';
import {createMecaDrive} from '../meca-001.js';
import {createMecaArms} from '../meca-grip-001.js';
import {createMeca} from '../meca-model-001.js';
test('core is Sandbox-only and separate from the arms; JFB and Ether cannot occupy the same slot',()=>{
 const career=createMecaArms({ether:true});assert(!career.etherEquipped);assert(!career.equipEther(true));
 const g=createMecaArms({},true);g.equipSaw(true);assert(g.equipEther(true));assert.equal(g.attachment,'saw');assert(g.etherEquipped);
 const save=g.snapshot();assert.equal(save.ether,true);assert.equal(save.tool,'saw');
 const reopened=createMecaArms(save,true);assert(reopened.etherEquipped);assert.equal(reopened.ether.phase,'ready');assert.equal(reopened.attachment,'saw');
 g.equipFire(true);assert(!g.etherEquipped);assert.equal(g.attachment,'fire');g.equipEther(true);assert.equal(g.attachment,null);assert(g.etherEquipped);
});
test('charge, active speed, cooldown and recovery use only local real simulation time',()=>{
 const e=createEtherBoost();assert.equal(e.rate,1);assert(e.begin());assert(!e.begin());
 for(let i=0;i<25;i++)e.update(.05);assert.equal(e.phase,'active');assert.equal(e.rate,ETHER.maxRate);
 for(let i=0;i<300;i++)e.update(.05);assert.equal(e.phase,'cooldown');assert.equal(e.rate,1);assert(!e.begin());
 for(let i=0;i<160;i++)e.update(.05);assert.equal(e.phase,'ready');assert(e.begin());e.update(.05,false);assert.equal(e.phase,'ready');
});
test('fourfold local movement, reverse, turning and jump cadence, with fixed collision substeps',()=>{
 const p={x:30,z:30,yaw:0};const flat=()=>0,free=()=>true;
 const run=rate=>{const d=createMecaDrive(p,free,flat);for(let i=0;i<60;i++)d.update(1/60,1,0,rate);return d;};
 const a=run(1),b=run(4);assert(b.pose.z-p.z>3.7*(a.pose.z-p.z));
 const d=createMecaDrive(p,free,flat);for(let i=0;i<15;i++)d.update(1/60,0,1,4);assert(d.pose.yaw>.6);
 d.relocate(p);for(let i=0;i<60;i++)d.update(1/60,-1,0,4);assert(d.pose.z<p.z-3);
 d.relocate(p);d.requestJump();for(let i=0;i<73;i++)d.update(1/60,0,0,4);assert(!d.jumping&&d.pose.z>p.z+8);
 const blocked=createMecaDrive(p,q=>q.z<30.3,flat);for(let i=0;i<80;i++)blocked.update(1/30,1,0,4);assert(blocked.pose.z<30.3);
});
test('boost visual is purple core distinct from JFB and responds without moving arms',()=>{
 const g=createMecaArms({},true),d=createMecaDrive({x:5,z:5,yaw:0},()=>true,()=>0),m=createMeca(new T.Scene());
 g.equipEther(true);m.render(d.pose,d.frame(),g);assert(m.etherCore.root.visible&&!m.core.root.visible);g.ether.begin();for(let i=0;i<25;i++)g.ether.update(.05);m.render(d.pose,d.frame(),g);assert(m.etherCore.root.visible);g.equipFire(true);m.render(d.pose,d.frame(),g);assert(!m.etherCore.root.visible&&m.core.root.visible);
});
