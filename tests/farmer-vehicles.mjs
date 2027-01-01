import test from 'node:test';
import assert from 'node:assert/strict';
import * as T from 'three';
import {criarFazendeiro} from '../fazendeiro.js';
import {FARMER_SCALE} from '../fazendeiro-animado-001.js';
import {createTrailBike} from '../trail-bike-model-001.js';
import {makeArrivalScene} from '../campaign-home-model-001.js';
import {OLD_TRUCK_SEAT as SEAT} from '../old-truck-001.js';
import {ARRIVAL_SECONDS,ARRIVAL_EXIT,doorstep,localPoint} from '../campaign-arrival-001.js';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {glbBytes} from '../tools/glb-node.mjs';
import {createFarmer} from '../fazendeiro-animado-001.js';

globalThis.self??=globalThis;
const model=name=>new GLTFLoader().parseAsync(glbBytes(name),''),load=async()=>({farmer:await model('fazendeiro'),tools:await model('ferramentas')});
const V=(...a)=>new T.Vector3(...a);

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
  assert(Math.abs(seat.x-SEAT.x)<.01&&Math.abs(seat.z-SEAT.z)<.01);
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

test('Serra 250 com o modelo novo: palmas nas manoplas, solas nas pedaleiras e só os braços na câmera interna',async()=>{
 const scene=new T.Scene(),bike=createTrailBike(scene),online=globalThis.fetch;
 bike.render({x:0,z:0,yaw:0},0);const parked=new T.Box3().setFromObject(bike.root);
 // Sem rede fica o piloto de peças; montar de novo tenta outra vez e troca o piloto no lugar.
 globalThis.fetch=async()=>({ok:false,status:404});bike.setOccupied(true);await new Promise(r=>setTimeout(r,30));
 assert(bike.root.getObjectByName('Fazendeiro')&&!bike.root.getObjectByName('Fazendeiro animado'));bike.setOccupied(false);
 globalThis.fetch=async u=>({ok:true,arrayBuffer:async()=>glbBytes(/modelos\/(\w+)/.exec(u)[1])});
 try{bike.setOccupied(true);for(let i=0;i<300&&!bike.root.getObjectByName('Fazendeiro animado');i++)await new Promise(r=>setTimeout(r,10));}finally{globalThis.fetch=online;}
 const body=bike.root.getObjectByName('Fazendeiro animado');assert(body&&!bike.root.getObjectByName('Fazendeiro'));
 bike.root.updateMatrixWorld(true);const size=body.getWorldScale(new T.Vector3()).x;assert(Math.abs(size-FARMER_SCALE)<.01,'piloto do mesmo tamanho de quando anda: '+size);
 const skins=[];body.traverse(o=>{if(o.isMesh)skins.push(o);});
 const inner=skins.filter(o=>o.name==='Luvas e braços'),whole=skins.filter(o=>!inner.includes(o));
 assert(inner.length&&inner.every(o=>!o.visible)&&whole.every(o=>o.visible));
 const bones={};body.traverse(o=>{if(o.isBone)bones[o.name]=o;});
 for(const inside of [false,true]){
  bike.setInterior(inside);assert(inner.every(o=>o.visible===inside)&&whole.every(o=>o.visible===!inside));
  for(const steer of [-.62,-.35,0,.41,.62])for(const compression of [-.11,0,.1]){
   bike.render({x:12,z:5,yaw:.9,steer,bikePhysics:true,bodyY:.12,
    q:new T.Quaternion().setFromEuler(new T.Euler(.1,.9,-.27)),wheelOffset:[compression,0],wheelRoll:[2,1]},0);
   bike.root.updateMatrixWorld(true);
   for(const [side,s] of [['D',-1],['E',1]])
    assert(bones['pega_'+side].getWorldPosition(V()).distanceTo(bike.bars.localToWorld(V(.264*s,.183,-.026)))<.001);
  }
 }
 // Apoio dos pés medido na malha: a parte da sola sobre cada pedaleira.
 bike.setInterior(false);bike.render({x:0,z:0,yaw:0,steer:.41},0);bike.root.updateMatrixWorld(true);
 for(const s of [-1,1]){
  let low=Infinity;
  for(const o of whole.filter(o=>o.isSkinnedMesh)){
   o.skeleton.update();
   for(let i=0;i<o.geometry.attributes.position.count;i++){const p=bike.root.worldToLocal(o.getVertexPosition(i,V()).applyMatrix4(o.matrixWorld));if(Math.abs(p.z+.12)<.045&&Math.abs(p.x*s-.2)<.06&&p.y<.55)low=Math.min(low,p.y);}
  }
  assert(Math.abs(low-.418)<.004,'sola a '+low.toFixed(3));
 }
 // Repintar parado não acumula ajuste nos ossos.
 const q=bones.peito.quaternion.clone(),hand=bones.mao_D.quaternion.clone();for(let i=0;i<60;i++)bike.render({x:0,z:0,yaw:0,steer:.41},0);
 assert(bones.peito.quaternion.angleTo(q)<.06&&bones.mao_D.quaternion.angleTo(hand)<.15);
 bike.setOccupied(false);assert(!body.parent);bike.render({x:0,z:0,yaw:0,roll:0},0);
 assert(new T.Box3().setFromObject(bike.root).equals(parked));
 bike.setOccupied(true);assert.equal(bike.root.getObjectByName('Fazendeiro animado'),body);
});
test('chegada com o modelo novo: mãos no volante, saída contínua e um só fazendeiro',async()=>{
 const assets=await load();
 for(const yaw of [0,Math.PI/2,Math.PI,-Math.PI/2]){
  const scene=new T.Scene(),site={x:70,z:30,c:Math.cos(yaw),s:Math.sin(yaw),yaw};
  const film=makeArrivalScene(scene,site,criarFazendeiro()),farmer=createFarmer({...assets,tools:await model('ferramentas')}),{root}=farmer;
  const bone=n=>root.getObjectByName(n).getWorldPosition(V()),count=()=>{let n=0;scene.traverseVisible(o=>{if(/^Fazendeiro/.test(o.name))n++;});return n;};
  film.render(.5);assert.equal(film.setActor(farmer),true);assert.equal(film.setActor(farmer),false);
  const wheel=film.truck.root.getObjectByName('Volante');
  for(let t=.5;t<7;t+=1/30){
   film.render(t);scene.updateMatrixWorld(true);assert.equal(count(),1);
   for(const s of ['D','E']){const p=wheel.worldToLocal(bone('pega_'+s));assert(Math.abs(Math.hypot(p.x,p.y)-.097)<.002&&Math.abs(p.z+.012)<.002,s+' fora do aro em '+t.toFixed(2));}
  }
  const seat=film.truck.root.worldToLocal(bone('quadril'));assert(Math.abs(seat.x-SEAT.x)<.01&&Math.abs(seat.z-SEAT.z)<.02);
  assert(bone('coxa_D').y-bone('canela_D').y<.08,'coxas deitadas no banco');
  let prev=root.position.clone();
  for(let i=0;i<270;i++){film.render(7+i/60);assert(root.visible&&root.position.distanceTo(prev)<.055);prev.copy(root.position);}
  scene.updateMatrixWorld(true);assert(bone('quadril').y>.4&&bone('coxa_D').y-bone('canela_D').y>.12,'termina em pé');
  const to=localPoint(site,doorstep.x,doorstep.z);assert(Math.hypot(root.position.x-to.x,root.position.z-to.z)<.01);
  film.render(ARRIVAL_SECONDS);assert(!root.visible);assert.equal(count(),0);assert.equal(root.rotation.z,0);
  film.park();assert(!root.visible);
 }
 // Chegou tarde: a cena termina com o modelo antigo.
 const scene=new T.Scene(),site={x:70,z:30,c:1,s:0,yaw:0},film=makeArrivalScene(scene,site,criarFazendeiro());
 film.render(ARRIVAL_EXIT);assert.equal(film.setActor(createFarmer({...assets,tools:await model('ferramentas')})),false);
 film.render(ARRIVAL_EXIT+1);assert(scene.getObjectByName('Fazendeiro').visible);
});
