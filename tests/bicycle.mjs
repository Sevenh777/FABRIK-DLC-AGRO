import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import * as T from 'three';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {glbBytes} from '../tools/glb-node.mjs';
import {BICYCLE,bicycleClear,createBicycleDrive} from '../bicycle-001.js';
import {createBicycle} from '../bicycle-model-001.js';
import {VEHICLE_BODY,findVehicleExit} from '../vehicle-exit-001.js';

globalThis.self??=globalThis;
const V=(...a)=>new T.Vector3(...a),DT=1/60,M=1.86;
const model=name=>new GLTFLoader().parseAsync(glbBytes(name),'');

test('bicicleta em tamanho real, com as peças móveis separadas do quadro',()=>{
 const b=createBicycle(new T.Scene());b.render({x:0,z:0,yaw:0},0);b.root.rotation.set(0,0,0);b.bars.rotation.y=0;b.root.updateMatrixWorld(true);
 const size=new T.Box3().setFromObject(b.root).getSize(V()).multiplyScalar(M);
 assert(size.z>1.80&&size.z<2.0,'comprimento '+size.z);assert(size.y>1.1&&size.y<1.3,'altura '+size.y);assert(size.x>.6&&size.x<.8,'largura '+size.x);
 let tris=0;b.root.traverse(o=>{if(o.isMesh)tris+=o.geometry.index.count/3;});assert(tris<16000,tris+' triângulos');
 for(const n of ['Roda traseira','Roda dianteira','Guidão, garfo e cesta','Pedivela','Pedal esquerdo','Pedal direito','Descanso'])assert(b.root.getObjectByName(n),n);
 // As duas rodas encostam no chão e a dianteira acompanha o guidão.
 for(const w of [b.rear,b.front])assert(Math.abs(w.getWorldPosition(V()).y-.194)<.002);
 const before=b.front.getWorldPosition(V());b.bars.rotation.y=.5;b.root.updateMatrixWorld(true);
 const turned=V(0,0,1).applyQuaternion(b.bars.getWorldQuaternion(new T.Quaternion()));assert(turned.x>.4);assert(b.front.getWorldPosition(V()).distanceTo(before)<.05);
});

test('pedala com força, desce em roda livre e deita na curva',()=>{
 const d=createBicycleDrive({x:0,z:0,yaw:0},()=>true);let turns=0,last=d.pose.crank;
 for(let i=0;i<240;i++){d.update(DT,1,0);turns+=((d.pose.crank-last+Math.PI*2)%(Math.PI*2));last=d.pose.crank;}
 assert(Math.abs(d.pose.speed-BICYCLE.speed)<.01);assert(BICYCLE.speed>3.1&&BICYCLE.speed<7.5,'entre andar a pé e a moto');
 assert(turns>Math.PI*6);
 for(let i=0;i<30;i++)d.update(DT,0,0);
 const free=d.pose.crank;for(let i=0;i<30;i++)d.update(DT,0,0);
 assert(d.pose.speed>.5,'ainda desliza');assert(Math.abs(d.pose.crank-free)<.35,'pedal parado em roda livre');
 const c=createBicycleDrive({x:0,z:0,yaw:0},()=>true);for(let i=0;i<150;i++)c.update(DT,1,1);
 assert(c.pose.yaw!==0&&Math.abs(c.lean)>.08&&Math.abs(c.lean)<=.34);assert(Math.sign(c.lean)===-Math.sign(c.pose.steer));
 const wall=createBicycleDrive({x:0,z:0,yaw:0},(x,z)=>z<1);for(let i=0;i<200;i++)wall.update(DT,1,0);
 assert(wall.pose.z<1&&wall.pose.speed===0);
});

test('não entra na água nem atravessa sólidos; ponte é passagem',()=>{
 const w={W:9,H:9,idx:(x,z)=>x<0||z<0||x>8||z>8?-1:z*9+x,waterAt:i=>i%9===6,publicRoads:{mask:new Uint8Array(81)},agroBlockAt:i=>i%9===1};
 assert(bicycleClear(w,4,4,0));assert(!bicycleClear(w,6,4,0));assert(!bicycleClear(w,1,4,0));
 w.publicRoads.mask.fill(1);assert(bicycleClear(w,6,4,0));
 assert(findVehicleExit('bicycle',{x:4,z:4,yaw:0},()=>true));assert(VEHICLE_BODY.bicycle[0]<.25);
});

test('reserva: o fazendeiro de peças também segura as manoplas e pisa nos pedais',()=>{
 const b=createBicycle(new T.Scene());b.setOccupied(true);
 const old=b.root.getObjectByName('Fazendeiro');assert(old);
 for(const crank of [0,1.6,3.1,4.7]){
  b.render({x:3,z:5,yaw:.8,steer:.3,speed:4,crank},.02,.1,0);b.root.updateMatrixWorld(true);
  const body=old;
  for(const s of [-1,1]){
   const palm=body.getObjectByName('Luva '+s).localToWorld(V(0,-27,0));assert(palm.distanceTo(b.gripPoint(s,V()))<.02,'mão '+palm.distanceTo(b.gripPoint(s,V())));
   const sole=body.getObjectByName('Bota '+s).localToWorld(V(0,-10,0));assert(sole.distanceTo(b.pedalPoint(s,V()))<.05,'bota '+sole.distanceTo(b.pedalPoint(s,V())));
  }
 }
 b.setOccupied(false);assert(!b.root.getObjectByName('Fazendeiro'));
});

test('fazendeiro novo: palmas nas manoplas, botas nos pedais e um pé no chão ao parar',async()=>{
 // Mesma instância do módulo que o modelo da bicicleta importa.
 const from=fs.readFileSync(new URL('../bicycle-model-001.js',import.meta.url),'utf8').match(/fazendeiro-animado-001\.js\?v=\d+/)[0];
 const {loadFarmer}=await import('../'+from);await loadFarmer(model);
 const b=createBicycle(new T.Scene());b.setOccupied(true);await new Promise(r=>setTimeout(r,20));
 const body=b.root.getObjectByName('Fazendeiro animado');assert(body&&!b.root.getObjectByName('Fazendeiro'));
 const at=n=>body.getObjectByName(n).getWorldPosition(V());
 const draw=(p,lean=0)=>{b.render({x:3,z:5,yaw:.8,...p},.02,lean,0);b.root.updateMatrixWorld(true);};
 for(const steer of [-.5,0,.5])for(const crank of [0,.8,1.6,2.4,3.1,3.9,4.7,5.5]){
  draw({steer,crank,speed:4},.1);
  for(const [n,s] of [['E',1],['D',-1]]){
   const hand=at('pega_'+n).distanceTo(b.gripPoint(s,V()));assert(hand<.012,'palma a '+hand);
   const foot=at('ponta_pe_'+n).distanceTo(b.pedalPoint(s,V()));assert(foot<.05,'bota a '+foot);
  }
  const knees=['E','D'].map(n=>at('canela_'+n).sub(at('coxa_'+n)).length()/.557);assert(Math.abs(knees[0]-knees[1])<.01,'pernas não esticam');
 }
 draw({speed:0,crank:.9});
 const toe=at('ponta_pe_E');assert(toe.y<.07,'pé esquerdo no chão, '+toe.y);assert(at('ponta_pe_D').y>toe.y);
 b.setInterior(true);let seen=0;body.traverse(o=>{if(o.isMesh&&o.visible){seen++;assert.equal(o.name,'Luvas e braços');}});assert(seen>0,'na câmera interna só os braços');
});
