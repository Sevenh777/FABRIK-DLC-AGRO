import test from 'node:test';
import assert from 'node:assert/strict';
import * as T from 'three';
import {createAgroCombine} from '../combine-model-001.js';
import {createCombineDrive} from '../combine-drive-001.js';
import {createAgriculture,harvestTankCapacity} from '../agriculture-001.js';
import {chooseFarmDock} from '../agriculture-drive-001.js';

function field(){
 const n=40,grid=Array(n*n).fill(null),land=grid.slice(),clock=900;
 const w={W:n,H:n,idx:(x,z)=>x+z*n,grid,land,unlocked:()=>true,waterAt:()=>0,getClock:()=>clock};
 const a=createAgriculture(w);
 a.load({version:4,nextId:2,bagged:0,plots:[{id:1,x:10,z:10,width:16,depth:8,area:128,state:'prepared',axis:'z',stock:0,tank:0,cover:'2'.repeat(128),plantedAt:0}]});
 return a;
}
test('plataforma corta apenas na passada à frente, coleta uma vez e preserva o restante com o tanque cheio',()=>{
 const a=field(),p=a.get(1),dock=chooseFarmDock(p,r=>a.check(r).ok);
 const work=(...args)=>a.work(1,'harvest',...args);
 const drive=createCombineDrive({x:10.55,z:8.35,yaw:0},()=>true,work,dock);
 const push=(d,gas,time)=>{for(let i=0;i<time;i++)d.update(.04,gas,0);};
 push(drive,1,12);assert.equal(a.get(1).tank,0);
 push(drive,0,18);drive.toggle();push(drive,-1,35);assert.equal(a.get(1).tank,0);
 push(drive,1,105);assert(a.get(1).tank>=12);assert(a.get(1).tank<=24);
 const cap=harvestTankCapacity(p);
 assert.equal(cap,96);
 const pass=x=>{
  const d=createCombineDrive({x,z:8.31,yaw:0},()=>true,work,dock);d.toggle();push(d,1,110);
 };
 for(let x=12;x<26;x+=2)pass(x);
 assert.equal(a.get(1).tank,cap);assert.equal(a.coverage(a.get(1)).seeded,p.area-cap);
 assert.equal(a.get(1).stock,0);
 const saved=JSON.stringify(a.snapshot());pass(24);assert.equal(JSON.stringify(a.snapshot()),saved);
 assert.equal(a.unload(1).quantity,cap);assert.equal(a.get(1).stock,cap);
});
test('SET7 · capacidade mínima, campos grandes e retomada da colheita após descarga',()=>{
 for(const [area,cap] of [[1,96],[24,96],[64,96],[144,96],[256,172],[900,600]]){
  assert.equal(harvestTankCapacity({area}),cap);
 }
 const a=field();
 const cut=()=>{for(let x=10;x<26;x++)for(let z=10;z<18;z++)a.work(1,'harvest',x,z,0,1,{offset:0,single:true});};
 cut();assert.equal(a.get(1).tank,96);
 assert.equal(a.unload(1).quantity,96);cut();
 assert.equal(a.unload(1).quantity,32);assert.equal(a.get(1).stock,128);
 assert.equal(a.coverage(a.get(1)).seeded,0);
});
test('direção, colisão e presença na grade não confundem giro com deslocamento',()=>{
 const d=createCombineDrive({x:8,z:8,yaw:0},(x,z)=>x<13&&z<13,()=>({changed:0}),{centerX:8,centerZ:8,width:2,depth:2,external:true});
 assert(d.docked);for(let i=0;i<30;i++)d.update(.04,0,1);
 assert.equal(d.x,8);assert.equal(d.z,8);assert(d.steer>.5);
 for(let i=0;i<160;i++)d.update(.04,1,0);assert(!d.docked);assert(d.z<13);
});
import {combinePlane,runningGear} from '../combine-running-001.js';
import {dischargePoint} from '../combine-model-001.js';
import {makeHeavyGround} from '../heavy-ground-001.js';
import {trailerReceiveStatus} from '../compact-tractor-001.js';
test('SET7 sem plataforma, rodado duplo, esterço traseiro, cabine e orçamento',()=>{
 const scene=new T.Scene(),v=createAgroCombine(scene);
 const nodes=name=>{const a=[];v.root.traverse(o=>{if(o.name===name)a.push(o)});return a;};
 v.render({x:1,z:2,steer:.45,travel:.29,dt:.1,load:.6,lightsOn:true});
 assert.equal(nodes('combine_wheel_roll').length,6);
 assert(nodes('combine_wheel_roll').every(o=>o.rotation.x>0));
 assert(nodes('combine_rear_steering').every(o=>o.rotation.y<0));
 assert.equal(nodes('combine_front_axle').length,4);assert(nodes('combine_front_axle').every(o=>o.rotation.y===0));
 assert(!nodes('combine_platform').length&&!nodes('combine_reel').length);
 assert(v.root.children.find(o=>o.isSpotLight).visible);
 assert(v.eye(new T.Vector3()).y>1.11);assert(v.stats.batches<=16);assert(v.stats.triangles<8000);
 console.log('SET7 e grade',v.stats);v.dispose();assert.equal(scene.children.length,0);
});
test('tubo limitado por tempo, sem salto ao redirecionar e sem fluxo antes de alinhar',()=>{
 const scene=new T.Scene(),v=createAgroCombine(scene),arm=scene.getObjectByName('unload_pipe');
 const flow=scene.getObjectByName('grain_stream'),q={x:0,z:0,yaw:0},step=o=>v.render({...q,dt:.1,...o});
 const t=dischargePoint(q,{centerX:2.4,centerZ:.1});
 assert(t);assert.equal(dischargePoint(q,{centerX:-2.4,centerZ:0}),null);
 assert(trailerReceiveStatus({tank:2,crop:'wheat'},{...q,pipeSide:1},{x:2.4,z:.1},0).ok);
 step({load:.85});const high=scene.getObjectByName('tank_fill').position.y;
 for(let i=0;i<10;i++){step({unloading:true,unloadTo:t});assert(!flow.visible);}
 const yaw=arm.rotation.y;step({dt:2,unloading:true,unloadTo:{centerX:.8,centerZ:-1.5}});
 assert(Math.abs(arm.rotation.y-yaw)<.107);
 for(let i=0;i<12;i++)step({unloading:true,aimOnly:true,unloadTo:t});
 assert(v.aligned&&!flow.visible);
 step({unloading:true,unloadTo:t});assert(flow.visible);
 assert(scene.getObjectByName('tank_fill').position.y<high);
 step({});assert(arm.rotation.y<-1.3&&!flow.visible);
 for(let i=0;i<18;i++)step({});assert(Math.abs(arm.rotation.y)<1e-7);
 v.dispose();
});
test('rodas gêmeas sobem juntas e o eixo traseiro oscila sobre um tronco',()=>{
 const tree={a:{x:.35,z:0,y:.096},b:{x:1,z:0,y:.096},radius:.096};
 const ground=makeHeavyGround(()=>0,()=>[tree],()=>[]),scene=new T.Scene(),v=createAgroCombine(scene);
 const pivots=[];v.root.traverse(o=>{if(o.name==='combine_wheel_roll')pivots.push(o.parent);});
 const step=z=>{
  const p={x:0,z,yaw:0},fit=ground.support('combine',p,combinePlane({...p,contacts:Array(6).fill(0)}));
  v.render(fit);return pivots.map((m,i)=>m.getWorldPosition(new T.Vector3()).y-runningGear[i].r);
 };
 const up=step(-.432);assert(up[1]>.18&&up[3]>.18&&up[0]<.03);
 const rear=step(.8316);assert(rear[5]>.18&&rear[4]<.03);
 assert(step(2).every(h=>Math.abs(h)<.001));v.dispose();
});
