import test from 'node:test';
import assert from 'node:assert/strict';
import * as T from 'three';
import {criarFazendeiro} from '../fazendeiro.js';
import {createTrailBike} from '../trail-bike-model-001.js';
import {makeArrivalScene} from '../campaign-home-model-001.js';
import {ARRIVAL_SECONDS,doorstep,localPoint} from '../campaign-arrival-001.js';

test('Serra 250: luvas seguem as manoplas e botas acompanham as pedaleiras',()=>{
 const scene=new T.Scene(),bike=createTrailBike(scene);
 bike.render({x:0,z:0,yaw:0},0);
 const parked=new T.Box3().setFromObject(bike.root);
 bike.setOccupied(true);
 const body=bike.root.getObjectByName('Fazendeiro');
 const rider=body.getObjectByName('Piloto da moto'),arms=body.getObjectByName('Luvas e braços');
 assert(rider.visible&&arms.visible);
 for(const steer of [-.62,-.35,0,.41,.62])for(const compression of [-.11,0,.1]){
  bike.render({x:12,z:5,yaw:.9,steer,bikePhysics:true,bodyY:.12,
   q:new T.Quaternion().setFromEuler(new T.Euler(.1,.9,-.27)),wheelOffset:[compression,0],wheelRoll:[2,1]},0);
  for(const s of [-1,1]){
   const palm=arms.getObjectByName('Luva '+s).localToWorld(new T.Vector3(0,-27,0));
   const grip=bike.bars.localToWorld(new T.Vector3(.264*s,.183,-.026));
   assert(palm.distanceTo(grip)<.001);
   const sole=rider.getObjectByName('Bota '+s).localToWorld(new T.Vector3(0,-10,0));
   const peg=bike.root.localToWorld(new T.Vector3(s*.196,.418,-.155));
   assert(sole.distanceTo(peg)<.001);
  }
 }
 bike.setInterior(true);assert(!rider.visible&&arms.visible);
 bike.setInterior(false);assert(rider.visible&&arms.visible);
 bike.setOccupied(false);assert(!rider.visible&&!arms.visible);
 assert(!body.parent);
 bike.render({x:0,z:0,yaw:0,roll:0},0);
 assert(new T.Box3().setFromObject(bike.root).equals(parked));
 bike.setOccupied(true);assert.equal(bike.root.getObjectByName('Fazendeiro'),body);
});
test('chegada mantém um fazendeiro do banco até a cabana e libera o personagem ao pular',()=>{
 for(const yaw of [0,Math.PI/2,Math.PI,-Math.PI/2]){
  const scene=new T.Scene(),site={x:70,z:30,c:Math.cos(yaw),s:Math.sin(yaw),yaw};
  const farmer=criarFazendeiro(),film=makeArrivalScene(scene,site,farmer);
  const {root,joints}=farmer;
  film.render(6.7);
  const seat=film.truck.root.worldToLocal(joints.hips.getWorldPosition(new T.Vector3()));
  assert(Math.abs(seat.x+.25)<.01&&Math.abs(seat.z-.45)<.01);
  assert(joints.limbs[0].thigh.rotation.x < -1);
  let prev=root.position.clone();
  for(let i=0;i<270;i++){
   film.render(6.7+i/60);
   assert(root.visible&&root.position.distanceTo(prev)<.055);
   prev.copy(root.position);
  }
  assert.equal(scene.getObjectsByProperty('name','Fazendeiro').length,1);
  const to=localPoint(site,doorstep.x,doorstep.z);
  assert(Math.hypot(root.position.x-to.x,root.position.z-to.z)<.01);
  film.render(ARRIVAL_SECONDS);assert(!root.visible);
  film.render(3);film.park();assert(!root.visible);
  assert.equal(root.rotation.z,0);
 }
});
