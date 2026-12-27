import test from 'node:test';
import assert from 'node:assert/strict';
import * as T from 'three';
import {WHEEL_MACHINE,WHEEL_GEOMETRY as G,WHEEL_PARK,WHEEL_CAPACITY,wheelEdge,wheelGap,wheelLocal,wheelWorld,wheelDischarge,wheelPacketPoint,wheelFits,createWheelDrive,createWheelProcess} from '../bucketwheel-001.js';
import {createBucketWheel} from '../bucketwheel-model-001.js';
import {createGranularEarth} from '../granular-earth-001.js';
import {FINE_PARCEL} from '../fine-earth-001.js';
const world={W:96,H:96,idx:(x,z)=>x>=0&&x<96&&z>=0&&z<96?z*96+x:-1,waterAt:()=>false};
const pose={x:46,z:46,yaw:.3,ground:0,pitch:0,roll:0},arm={swing:.4,tilt:.22};
const total=(e,p)=>(e.snapshot().fineVertices??[]).reduce((n,[,h])=>n+h,0)/FINE_PARCEL+e.loose.length+p.amount;
test('GOLIATH: colossal truss, rotating bucket wheel, cabin, track animations and physical cutting transform agree',()=>{
 const m=createBucketWheel(new T.Scene()),process=createWheelProcess();
 m.render(pose,arm,process);assert.equal(m.root.userData.brand,'SET7');assert.equal(m.root.userData.vehicleName,WHEEL_MACHINE.name);
 m.render({x:0,z:0,yaw:0,ground:0},WHEEL_PARK,process);const bounds=new T.Box3().setFromObject(m.root).getSize(new T.Vector3());assert(bounds.y>13&&bounds.z>32);m.render(pose,arm,process);
 const wheel=m.wheel.getWorldPosition(new T.Vector3()),logical=wheelWorld(pose,arm,wheelLocal(arm,0,0,G.length));
 assert(wheel.distanceTo(new T.Vector3(logical.x,logical.y,logical.z))<1e-7);
 const eye=m.eye(new T.Vector3());assert(eye.y>5);
 const actual=m.boom.localToWorld(new T.Vector3(G.halfWidth,-G.radius,G.length)),contact=wheelEdge(pose,arm);
 assert(contact.some(q=>Math.hypot(q.x-actual.x,q.y-actual.y,q.z-actual.z)<.75));
 assert(m.packets.isInstancedMesh);assert.equal(m.packets.count,0);
 const flat=()=>0;assert(wheelGap(pose,arm,flat)<0);assert(wheelGap(pose,WHEEL_PARK,flat)>1);
 const tip=wheelDischarge(pose,arm);assert((tip.x-pose.x)*Math.sin(pose.yaw+arm.swing)+(tip.z-pose.z)*Math.cos(pose.yaw+arm.swing)<-10);
});
test('GOLIATH: differential track steering and full body footprint, not just the centre',()=>{
 const drive=createWheelDrive(pose,()=>true);
 for(let i=0;i<100;i++)drive.update(.03,1,0);
 assert(Math.hypot(drive.pose.x-pose.x,drive.pose.z-pose.z)>2);
 assert(drive.travel.left>2&&drive.travel.right>2);
 drive.stop();let yaw=drive.pose.yaw;for(let i=0;i<100;i++)drive.update(.03,0,1);assert(drive.pose.yaw<yaw-.5);
 assert(!wheelFits({x:40,z:40,yaw:0},(x,z)=>!(Math.abs(x-43.4)<.45&&Math.abs(z-43.4)<.45)));
});
test('GOLIATH: operating wheel cuts continuously, moves real parcels on both conveyors and dumps behind with zero net volume',()=>{
 const e=createGranularEarth(world,null,()=>false,()=>false,{sandbox:true,fineTerrain:true}),p=createWheelProcess();
 assert(p.toggle());let max=0,received=0;
 for(let i=0;i<130;i++){p.step(.035,pose,arm,e);max=Math.max(max,p.amount);received+=p.lastCut;}
 assert(received>150&&max>100,'cut volume '+received);
 assert(wheelEdge(pose,arm).some(q=>e.height(q.x,q.z)<-.12));assert.equal(e.height(pose.x,pose.z),0);
 const loaded=p.snapshot();assert(p.amount>0);const restored=createWheelProcess(loaded);assert.equal(restored.amount,p.amount);assert(!restored.enabled);
 const e2=createGranularEarth(world,JSON.parse(JSON.stringify(e.snapshot())),()=>false,()=>false,{sandbox:true,fineTerrain:true});
 let dumped=0;for(let i=0;i<270;i++){restored.step(.035,pose,arm,e2);dumped+=restored.lastDump;}
 assert.equal(restored.amount,0);assert.equal(dumped,p.amount);assert(Math.abs(total(e2,restored))<1e-8);
 const rear=wheelWorld(pose,arm,wheelPacketPoint(arm,1,0));
 let mound=0;for(let dz=-2;dz<=2;dz+=.25)for(let dx=-2;dx<=2;dx+=.25)mound=Math.max(mound,e2.height(rear.x+dx,rear.z+dz));
 assert(mound>.12,'deposição real na traseira '+mound);
 assert.equal(createGranularEarth(world,null).wheelCut(10,10,10),0);
});
test('GOLIATH: blocked chute keeps material, pauses cutting at capacity, unloads without duplication after unblocking',()=>{
 const e=createGranularEarth(world,null,()=>false,()=>false,{sandbox:true,fineTerrain:true});
 // Simulate an existing load already arriving at the end of the rear conveyor.
 const p=createWheelProcess({packets:[[WHEEL_CAPACITY,1,0]]});
 p.toggle();p.step(.05,pose,arm,e,{protect:()=>true});assert.equal(p.amount,WHEEL_CAPACITY);assert.equal(p.lastDump,0);assert.equal(p.lastCut,0);
 p.stop();for(let i=0;i<3;i++)p.step(.05,pose,arm,e);assert.equal(p.amount,0);assert(e.snapshot().fineVertices.some(([,h])=>h>0));
});
