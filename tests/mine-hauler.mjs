import test from 'node:test';
import assert from 'node:assert/strict';
import * as T from 'three';
import {createGranularEarth} from '../granular-earth-001.js';
import {FINE_PARCEL} from '../fine-earth-001.js';
import {createMineHauler,MINE_HAULER,minePoint,mineFits,mineGround} from '../mine-hauler-001.js';
import {createMineHauler as model} from '../mine-hauler-model-001.js';
import {vehicleCovers} from '../vehicle-exit-001.js';
const W=96,H=96,world={W,H,idx:(x,z)=>x>=0&&x<W&&z>=0&&z<H?z*W+x:-1,waterAt:()=>false};
const make=raw=>createGranularEarth(world,raw,()=>false,()=>false,{sandbox:true,fineTerrain:true});
const total=(e,m)=>e.snapshot().fineVertices.reduce((s,[,v])=>s+v,0)/FINE_PARCEL+e.loose.length+m.amount;
test('MAMMOTH só coleta terra deslocada, conserva parcelas e bascula em outro ponto',()=>{
 const e=make(),m=createMineHauler(),p={x:40,z:40,yaw:0,ground:0};
 m.toggleIntake();for(let i=0;i<30;i++)m.step(.04,p,e);assert.equal(m.amount,0);assert.equal(e.snapshot().fineVertices.length,0);
 // Actual soil is moved by the same system as GOLIATH.
 const n=e.wheelCut(15,15,700);assert.equal(n,700);
 assert.equal(e.wheelDeposit(40,46,700,()=>false,0),700);
 e.settleTerrain(16000);assert.equal(total(e,m),0);
 for(let i=0;i<250;i++)m.step(.04,p,e);assert(m.amount>150,'coleta '+m.amount);assert.equal(total(e,m),0);
 const prev=m.amount,raw=m.snapshot(),saved=e.snapshot(),r=createMineHauler(raw),restored=make(saved);assert.equal(r.amount,prev);assert(!r.intake);
 const dest={x:62,z:55,yaw:Math.PI/2,ground:0};assert(!r.toggleDump(1));assert(r.toggleDump(0));
 for(let i=0;i<300;i++)r.step(.04,dest,restored);assert.equal(r.amount,0);assert.equal(total(restored,r),0);assert(r.angle<.04);
 const out=minePoint(dest,0,-6.65);assert(restored.height(out.x,out.z)>.08);
});
test('caçamba não perde material quando saída bloqueada ou motor desligado',()=>{
 const e=make(),m=createMineHauler({amount:300}),pose={x:40,z:40,yaw:0,ground:0};
 m.toggleDump();for(let i=0;i<100;i++)m.step(.04,pose,e,{protect:()=>true});assert.equal(m.amount,300);assert(m.locked);
 m.step(.04,pose,e,{enabled:false});assert.equal(m.amount,300);assert(!m.dumping);
 for(let i=0;i<100;i++)m.step(.04,pose,e);assert.equal(m.amount,300);assert(!m.locked);
});
test('modelo colosso com seis pneus, caçamba girando por eixo traseiro e rotor independente',()=>{
 const m=model(new T.Scene()),state=createMineHauler({amount:2000}),p={x:0,z:0,yaw:0,ground:0,steer:.3};
 m.render(p,state,2,.1);assert.equal(m.wheels.length,4);assert.equal(m.root.userData.brand,'SET7');
 const box=new T.Box3().setFromObject(m.root).getSize(new T.Vector3());assert(box.x>6&&box.y>6&&box.z>11);
 assert(m.eye(new T.Vector3()).y>5);assert.equal(m.wheels[0].joint.rotation.y,.3);assert(Math.abs(m.wheels[0].spin.rotation.x)>1);
 const oldY=m.bed.localToWorld(new T.Vector3(0,2,8)).y;state.toggleDump();for(let i=0;i<40;i++)state.step(.04,p,{wheelDeposit:()=>0});
 m.render(p,state);assert(m.bed.localToWorld(new T.Vector3(0,2,8)).y>oldY+3);
 assert(vehicleCovers('mineHauler',p,3,5));assert(!mineFits(p,(x,z)=>!(x>2&&z>4)));
 const slope=mineGround(p,(x,z)=>.1*z);assert(slope.pitch<0);
});
test('MAMMOTH aceita 10.000 parcelas e preserva carga anterior sem conversão',()=>{
 const p={x:40,z:40,yaw:0,ground:0},e={height:()=>0,mineCollect:(_x,_z,n)=>n,settleTerrain:()=>{}};
 const m=createMineHauler({amount:3600});assert.equal(m.amount,3600);m.toggleIntake();
 for(let i=0;i<320;i++)m.step(.1,p,e);assert.equal(m.amount,10000);
 const saved=createMineHauler(m.snapshot());assert.equal(saved.amount,10000);assert.equal(createMineHauler({amount:10001}).amount,10000);
 let dumped=0;const sink={wheelDeposit:(_x,_z,n)=>{dumped+=n;return n;},settleTerrain:()=>{}};
 assert(saved.toggleDump());for(let i=0;i<400;i++)saved.step(.1,p,sink);
 assert.equal(dumped,10000);assert.equal(saved.amount,0);assert.equal(saved.angle,0);
});
test('tampa traseira fecha no transporte e abre pelo próprio eixo antes de descarregar',()=>{
 const p={x:0,z:0,yaw:0,ground:0},m=model(new T.Scene()),state=createMineHauler({amount:10000});let releases=0;
 const e={wheelDeposit:(_x,_z,n)=>{assert(m.gate.rotation.x>.45);releases+=n;return n;},settleTerrain:()=>{}};
 m.render(p,state);assert.equal(m.gate.rotation.x,0);assert.equal(m.gate.parent,m.bed);
 const hinge=m.gate.position.clone(),closed=m.gate.localToWorld(new T.Vector3(0,-1.66,-.04)).clone();
 state.toggleDump();for(let i=0;i<8;i++){state.step(.05,p,e);m.render(p,state);}assert.equal(releases,0);assert(m.gate.rotation.x>0);
 for(let i=0;i<44;i++){state.step(.05,p,e);m.render(p,state);}
 assert(m.gate.rotation.x>2.1);assert(m.gate.position.equals(hinge));assert(releases>0);
 const open=m.gate.localToWorld(new T.Vector3(0,-1.66,-.04));assert(open.z<closed.z-.2);
 state.toggleDump();for(let i=0;i<60;i++){state.step(.05,p,e);m.render(p,state);}assert.equal(m.gate.rotation.x,0);assert.equal(state.angle,0);
});
