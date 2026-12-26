import test from 'node:test';
import assert from 'node:assert/strict';
import * as T from 'three';
import {createMedium} from '../medium-fabse7-001.js';
import {createFabHitch} from '../fabse7-hitch-001.js';
import {createAgriculture} from '../agriculture-001.js';

function fixture(saved={},dry=()=>false){
 const scene=new T.Scene(),pose={x:10,z:10.8,yaw:0,speed:0},v={pose,visual:createMedium(scene)};
 const kit=createFabHitch(scene,v,{tool:'fertilizer',down:true,...saved},{height:()=>0,free:()=>true,valid:()=>true,dry});
 function tick(travel=0,dt=1/30){
  pose.z+=travel;kit.step(dt);v.visual.render({...pose,down:kit.lower,dt,travel});kit.update(dt,travel);
 }
 tick(0,0);
 return {pose,v,kit,tick};
}
test('FABSE7 aplica só no avanço e uma vez por planta sob a barra',()=>{
 const {kit,tick,v}=fixture();
 const world={W:64,H:64,idx:(x,z)=>x+64*z,grid:[],land:[],waterAt:()=>0,unlocked:()=>true,getClock:()=>1};
 const farm=createAgriculture(world,{freeform:true}),field=farm.add({x:6,z:6,width:10,depth:14}).plot;
 for(let i=0;i<30;i++)tick();
 assert.deepEqual(kit.spray(),[]);tick(.04);
 const points=kit.spray();assert.equal(points.length,16);
 assert.equal(farm.fertilize(points),0);
 for(const tool of ['plow','seed'])for(let x=6;x<16;x++)for(let z=6;z<20;z++)
  farm.work(field.id,tool,x,z,0,1,{single:true,offset:0});
 assert.equal(farm.fertilize(points),5);assert.equal(farm.fertilize(points),0);
 tick(-.03);assert.deepEqual(kit.spray(),[]);
 v.down=false;tick(.05);assert.deepEqual(kit.spray(),[]);
});
test('FABSE7 arrasta o tanque pela curva e restaura a articulação',()=>{
 const {pose,kit,tick,v}=fixture();
 kit.release();assert(!kit.busy);
 pose.yaw=.22;tick(.12);
 const state=kit.snapshot();assert(Math.abs(state.bend)>.05);
 const loaded=fixture(state);assert(Math.abs(loaded.kit.snapshot().bend-state.bend)<.001);
 assert.equal(kit.fertilizer.root.parent,v.visual.socket);
 const edge=kit.fertilizer.bar.localToWorld(new T.Vector3(114,0,0));
 assert(kit.attachedAt(edge.x,edge.z,.04));
});
test('FABSE7 exige parada, alinhamento e barra levantada para soltar',()=>{
 const {pose,kit,tick,v}=fixture({down:false,bend:.4});
 for(let i=0;i<30;i++)tick();
 kit.release();assert(!kit.busy);
 kit.straighten();tick();assert.equal(kit.snapshot().bend,0);
 pose.speed=.2;kit.release();assert(!kit.busy);
 pose.speed=0;kit.release();assert(kit.busy);
 for(let i=0;i<65;i++)tick();
 assert.equal(v.tool,null);assert(kit.snapshot().fertilizerReleased);
 assert(!kit.fertilizer.mist.visible);
 const reload=fixture({...kit.snapshot(),tool:null});
 assert.deepEqual(reload.kit.snapshot().fertilizer,kit.snapshot().fertilizer);
});
test('FABSE7 vazia não solta névoa e volta a aplicar quando há adubo',()=>{
 let dry=true;const {kit,tick}=fixture({},()=>dry);
 for(let i=0;i<30;i++)tick();
 tick(.04);assert(!kit.fertilizer.mist.visible);assert.deepEqual(kit.spray(),[]);assert.match(kit.message(),/vazia/);
 dry=false;tick(.04);assert.equal(kit.spray().length,16);
});
