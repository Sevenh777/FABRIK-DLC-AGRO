import test from 'node:test';
import assert from 'node:assert/strict';
import * as T from 'three';
import {createMedium,UNIT} from '../medium-fabse7-001.js';
import {createFabHitch,pinAt,footprint,covers,compatible} from '../fabse7-hitch-001.js';

function fixture(saved){
 const scene=new T.Scene(),pose={x:10,z:12,yaw:0,speed:0};
 const v={pose,visual:createMedium(scene),tool:null,down:false};
 let blocked=false;
 const kit=createFabHitch(scene,v,saved,{height:()=>0,free:()=>!blocked,valid:p=>p.x>0});
 function tick(count,dt=1/60,travel=0){
  for(let i=0;i<count;i++){
   kit.step(dt);
   v.visual.render({...pose,down:kit.lower,dt,travel});
   kit.update(dt,travel);
  }
 }
 tick(1,0);
 return {v,kit,tick,scene,block:()=>{blocked=true;}};
}
test('FABSE7 inicia livre e ignora implemento desconhecido, parado, alinhado e sem cabo',()=>{
 const {kit,v,tick,block}=fixture({tool:'unknown',down:true,plow:{x:-1,z:12,yaw:0}});
 assert.equal(v.tool,null);assert(!v.down);assert(compatible(v.pose,kit.plow.parked));
 const reverse=blocked=>{v.pose.speed=-1.85;return kit.approach(-.04,blocked);};
 v.pose.speed=.1;assert(!kit.approach(.01));
 assert(!reverse(true));assert.equal(v.pose.speed,-1.85);
 v.pose.x+=.13;assert(!reverse());v.pose.x-=.13;
 v.pose.yaw=.16;assert(!reverse());v.pose.yaw=0;
 v.down=true;tick(60);assert(!reverse());
 v.down=false;tick(12);assert(!reverse());tick(60);
 block();assert(!reverse());assert(!kit.busy);assert.equal(v.pose.speed,-1.85);
});
test('FABSE7 mantém os três pinos no engate e a faixa entre as ponteiras',()=>{
 const {v,kit,tick}=fixture();
 v.pose.speed=-1.85;assert(kit.approach(-.04));assert.equal(v.pose.speed,0);assert(kit.busy);tick(24);assert.equal(v.tool,null);
 tick(96);assert(!kit.busy);assert.equal(kit.plow.root.parent,v.visual.socket);
 const top=v.visual.root.getObjectByName('terceiro ponto'),unit=UNIT*1.03;
 for(let i=0;i<60;i++){
  v.down=true;tick(1);
  const a=top.localToWorld(new T.Vector3(0,0,-19));
  const b=kit.plow.root.localToWorld(new T.Vector3(0,16,0));
  assert(a.distanceTo(b)<1e-6);
  for(const side of [-10,10]){
   const pin=v.visual.lift.localToWorld(new T.Vector3(side,0,-19));
   assert(pin.distanceTo(kit.plow.root.localToWorld(new T.Vector3(side,0,0)))<1e-6);
  }
 }
 assert(kit.working);
 const tip=kit.plow.deck.localToWorld(new T.Vector3(76,-19.2,-23));
 assert(Math.abs(tip.y)<.006);
 assert(Math.abs(tip.z-v.pose.z-kit.cut.offset)<unit);
 assert(Math.abs(tip.x-v.pose.x-kit.cut.halfWidth)<1e-6);
 const discs=kit.plow.root.getObjectByName('Discos de corte');
 tick(4,1/60,.01);assert(discs.rotation.x>0);
 v.down=false;tick(60);const rotation=discs.rotation.x;tick(5,1/60,.02);
 assert.equal(discs.rotation.x,rotation);assert(!kit.working);
});
test('FABSE7 restaura o arado baixo, solta sem duplicar e retoma o implemento estacionado',()=>{
 const {v,kit,tick,scene}=fixture({tool:'plow',down:true});
 assert(kit.working);kit.release();assert(!kit.busy);
 v.down=false;tick(60);kit.release();tick(120);
 assert.equal(kit.plow.root.parent,scene);assert(!v.tool);
 const state=kit.snapshot(),copy=fixture({tool:null,...state});
 assert.deepEqual(copy.kit.plow.parked,state.plow);
 copy.v.pose.speed=-.1;
 assert(!copy.kit.approach(-.01));
 copy.v.pose.z+=.8;copy.v.pose.speed=1;assert(!copy.kit.approach(.01));
 copy.v.pose.z-=.8;copy.v.pose.speed=-1;
 assert(copy.kit.approach(-.01));copy.tick(120);assert.equal(copy.v.tool,'plow');assert(!copy.kit.plow.parked);
});
test('FABSE7 gira a colisão da barra inteira e preserva espaço ao lado do terceiro ponto',()=>{
 const pin=pinAt({x:3,z:4,yaw:Math.PI/2});
 assert(covers(pin,pin.x-.45,5));assert(!covers(pin,pin.x-.03,5));
 assert(!covers(pin,pin.x-.9,4));
 assert(footprint(pin,(x,z)=>z>5&&x<pin.x-.6));
 assert(!compatible({x:3,z:4,yaw:0},pin));
});
