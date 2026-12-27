import test from 'node:test';
import assert from 'node:assert/strict';
import * as T from 'three';
import {MEGA_SCALE,MEGA_CAPACITY,MEGA_EXCAVATOR,megaDig,megaEdge,megaFits} from '../mega-excavator-001.js';
import {createBatExcavator} from '../excavator-model-001.js';
import {DIG,PARK,FRONT_DIG,FRONT_PARK,excavatorTip,excavatorArmContact,excavatorArm,driveArm,createExcavatorDrive} from '../excavator-001.js';
import {createGranularEarth,CAPACITY} from '../granular-earth-001.js';
import {FINE_PARCEL} from '../fine-earth-001.js';
import {vehicleCovers,findVehicleExit,VEHICLE_BODY} from '../vehicle-exit-001.js';
const world={W:96,H:96,idx:(x,z)=>x>=0&&x<96&&z>=0&&z<96?z*96+x:-1,waterAt:()=>false};
const p={x:40,z:40,yaw:.1,ground:0,machineScale:MEGA_SCALE,frontShovel:true};
test('TITAN: modelo ocupa escala industrial própria e contato da concha coincide com o solo',()=>{
 const m=createBatExcavator(new T.Scene(),{titan:true}),small=createBatExcavator(new T.Scene());
 m.render(p,FRONT_PARK);small.render(p,PARK);
 const dims=new T.Box3().setFromObject(m.root).getSize(new T.Vector3()),original=new T.Box3().setFromObject(small.root).getSize(new T.Vector3());
 assert(dims.y>9&&dims.x>8&&dims.z>12,JSON.stringify(dims));assert(dims.y>original.y*3.5);
 assert.equal(m.root.userData.vehicleName,MEGA_EXCAVATOR.name);
 assert.equal(m.root.userData.brand,'SET7');
 let a={...FRONT_PARK};for(let i=0;i<300;i++){
  a=driveArm(a,.035,{boom:Math.sin(i*.05),stick:Math.cos(i*.029),bucket:Math.sin(i*.07),swing:.5},true).arm;
  assert(!excavatorArmContact(a,true));const pose={...p,yaw:i*.02,pitch:.1*Math.sin(i),roll:.1*Math.cos(i)};
  m.render(pose,a,{left:i*.1,right:-i*.07});
  const tip=excavatorTip(pose,a,0);
  assert(m.bucketLip(new T.Vector3()).distanceTo(new T.Vector3(tip.x,tip.y,tip.z))<1e-7);
 }
 const eye=m.eye(new T.Vector3());assert(eye.y>6);
 m.setLights(true,true);let light; m.root.traverse(o=>{if(o.isSpotLight)light=o;});assert(light?.visible&&!light.castShadow);m.setLights(false,true);assert(!light.visible);
});
test('TITAN: esteiras independentes, peso/velocidade, colisão e saída têm o tamanho da máquina',()=>{
 const p={x:40,z:40,yaw:0};
 const drive=createExcavatorDrive(p,q=>megaFits(q,(_x,z)=>z<49),MEGA_SCALE);
 for(let i=0;i<100;i++)drive.updateTracks(.03,1,1);
 assert(drive.pose.z>41&&drive.pose.z<44);
 assert(drive.travel.left>0&&drive.travel.right>0);
 drive.stop();const pivot=createExcavatorDrive(p,()=>true,MEGA_SCALE);const original={...pivot.pose};for(let i=0;i<100;i++)pivot.updateTracks(.03,-1,1);
 assert(Math.abs(pivot.pose.yaw-original.yaw)>.5);
 assert(Math.hypot(pivot.pose.x-original.x,pivot.pose.z-original.z)<.001);
 assert(vehicleCovers('megaExcavator',p,44,40));assert(!vehicleCovers('excavator',p,44,40));
 assert(findVehicleExit('megaExcavator',p,()=>true));
 assert(!megaFits(p,(x,z)=>!(Math.abs(x-42)<.45&&Math.abs(z-42)<.45)));
});
test('TITAN: corte ampliado toca faixa real e conserva volume, carga independente e persistente',()=>{
 const e=createGranularEarth(world,null,()=>false,()=>false,{sandbox:true,fineTerrain:true});
 const normal=createGranularEarth(world,null,()=>false,()=>false,{sandbox:true,fineTerrain:true});
 const a={...FRONT_DIG};const tip=excavatorTip(p,a,0);
 assert(megaEdge(p,a).some(q=>q.y<.36),JSON.stringify(tip));
 assert.equal(megaDig(e,p,{...a,boom:-1.38,stick:.36},{...a,boom:-1.38,stick:.36},{manual:true}).gained,0);
 const out=megaDig(e,p,a,a,{manual:true,limit:100});
 assert(out.gained>=25,JSON.stringify(out));assert.equal(e.excavator.length,0);
 assert.equal(e.megaExcavator.length,out.gained);
 assert(megaEdge(p,a).some(q=>e.height(q.x,q.z)<-.05));
 assert.equal(e.height(p.x,p.z),0);
 assert.equal(normal.cut(15,15,100,true),CAPACITY);
 // Fill the giant independent bucket using explicit contact cuts; verify
 // capacity without requiring hundreds of manual animation frames.
 while(e.megaExcavator.length<MEGA_CAPACITY){
  const gained=e.cut(65+(e.megaExcavator.length%3),68,Math.min(36,MEGA_CAPACITY-e.megaExcavator.length),'megaExcavator',undefined,true);assert(gained>0);
 }
 assert.equal(e.cut(68,68,1,'megaExcavator'),0);assert.equal(e.megaExcavator.length,12*CAPACITY);
 const saved=JSON.parse(JSON.stringify(e.snapshot())),restored=createGranularEarth(world,saved,()=>false,()=>false,{sandbox:true,fineTerrain:true});
 assert.equal(restored.megaExcavator.length,MEGA_CAPACITY);assert.equal(restored.excavator.length,0);
 const m=createBatExcavator(new T.Scene(),{titan:true});
 const dump={swing:1.48,boom:-1.23,stick:2.5,tilt:.5};assert(!excavatorArmContact(dump,true));m.render(p,dump);
 // Dump the load under scaled gravity; soil lands through the same
 // terrain mechanism as other excavators.
 for(let i=0;i<420;i++)restored.tick(1/45,null,undefined,null,undefined,[[m.bucketFrame,restored.megaExcavator]]);
 assert.equal(restored.megaExcavator.length,0);assert(restored.snapshot().fineVertices.some(([,h])=>h>0));
 const stats=restored.snapshot();console.log('TITAN first cut',out.gained,'capacity',MEGA_CAPACITY,'snapshot keys',Object.keys(stats).join(','));
 const balance=(stats.fineVertices??[]).reduce((n,[,h])=>n+h,0)/FINE_PARCEL+restored.loose.length;
 if(stats.fineVertices)assert(Math.abs(balance)<1e-8,'conservação de volume');
 assert.equal(createGranularEarth(world,null).cut(30,30,10,'megaExcavator'),0);
});

test('TITAN: front shovel faces outward and lower/upper stairs never enter either crawler',()=>{
 const m=createBatExcavator(new T.Scene(),{titan:true}),ground={x:40,z:40,yaw:.4,ground:0,machineScale:MEGA_SCALE,frontShovel:true};
 const v=new T.Vector3(),fromWorld=new T.Matrix4(),local=new T.Vector3(),front=new T.Vector3(),origin=new T.Vector3();
 const checks=[];
 for(const group of [m.lowerAccess,m.upperAccess]){group.traverse(o=>{if(o.isMesh)checks.push(o);});}
 assert(checks.length>=4);
 for(let i=0;i<=72;i++){
  const a={...FRONT_PARK,swing:i*Math.PI/36};m.render(ground,a,{left:i*.17,right:-i*.13});
  m.bucketFrame.getWorldPosition(origin);m.bucketLip(v);
  front.set(Math.sin(ground.yaw+a.swing),0,Math.cos(ground.yaw+a.swing));assert(v.clone().sub(origin).dot(front)>1.5,'dentes para fora, não apontados para a máquina');
  fromWorld.copy(m.root.matrixWorld).invert();
  // In root coordinates the worst-case moving track envelope is x ±.57–1.13,
  // y<.686, |z|<1.49. Verify every access vertex over an entire 360° turn.
  for(const o of checks){
   const matrix=new T.Matrix4().multiplyMatrices(fromWorld,o.matrixWorld),attr=o.geometry.attributes.position;
   for(let n=0;n<attr.count;n++){
    local.fromBufferAttribute(attr,n).applyMatrix4(matrix);
    assert(!(Math.abs(local.x)>.56&&Math.abs(local.x)<1.14&&local.y<.686&&Math.abs(local.z)<1.49),'escada intersecta envelope da esteira');
   }
  }
 }
 assert(m.lowerAccess.parent===m.root&&m.upperAccess.parent===m.upper);
});
