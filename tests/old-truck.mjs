import test from 'node:test';
import assert from 'node:assert/strict';
import * as T from 'three';
import {createOldTruck,OLD_TRUCK_SEAT as SEAT} from '../old-truck-001.js';
import {arrivalFrame,ARRIVAL_SECONDS,ARRIVAL_STOP,houseBlocks} from '../campaign-arrival-001.js';

const still={door:0,bumper:0,hood:0,cap:0},size=o=>new T.Box3().setFromObject(o,true);
const setup=()=>{const truck=createOldTruck(new T.Scene());truck.render({x:0,z:0,yaw:0});truck.setBreakdown(still);truck.root.updateMatrixWorld(true);return truck;};
test('caminhão velho: tamanho de verdade, pneus no chão e peças móveis em pivôs próprios',()=>{
 const {root}=setup(),box=size(root),d=box.getSize(new T.Vector3()).multiplyScalar(1.86);
 assert(d.z>5&&d.z<5.5,'comprimento '+d.z.toFixed(2));assert(d.y>2.2&&d.y<2.5,'altura '+d.y.toFixed(2));assert(d.x>2&&d.x<2.45,'largura '+d.x.toFixed(2));
 assert(Math.abs(box.min.y-.027)<.004);
 for(const name of ['DoorL','DoorR','Volante','Hood','Bumper','Tailgate','Cap'])assert(root.getObjectByName(name)?.children.length,name);
});
test('caminhão velho: rodas giram o que andou e as da frente esterçam com o volante',()=>{
 const truck=setup(),wheels=truck.root.children.filter(o=>o.children[0]?.isGroup);assert.equal(wheels.length,4);
 truck.render({x:0,z:1,yaw:0,steer:.3},.257);
 for(const w of wheels){assert(Math.abs(w.children[0].rotation.x-1)<1e-9);assert.equal(w.rotation.y,w.position.z>0?.3:0);}
 assert(Math.abs(truck.root.getObjectByName('Volante').rotation.z+.78)<1e-9);
});
test('caminhão velho: quebra por partes, sem nada entrar no chão',()=>{
 const truck=setup(),{root}=truck,at=n=>size(root.getObjectByName(n)),shut=at('DoorL'),hood=at('Hood');
 truck.setBreakdown({...still,door:1.15});root.updateMatrixWorld(true);assert(at('DoorL').min.x<shut.min.x-.35,'porta abre para fora');
 truck.setBreakdown({...still,hood:1});root.updateMatrixWorld(true);assert(at('Hood').max.y>hood.max.y+.03,'capô levanta');
 for(let t=ARRIVAL_STOP;t<=ARRIVAL_SECONDS;t+=.05){truck.setBreakdown(arrivalFrame(t));root.updateMatrixWorld(true);for(const n of ['Bumper','Cap'])assert(at(n).min.y>.010,n+' no chão em '+t.toFixed(2)+': '+at(n).min.y);}
 assert(at('Bumper').min.y<.06&&at('Cap').min.y<.06,'terminam no chão');
});
test('caminhão velho: parado, cabe na área em que o jogador não entra',()=>{
 const truck=setup(),f=arrivalFrame(ARRIVAL_SECONDS),site={x:0,z:0,c:1,s:0,yaw:0};
 truck.render({x:f.x,z:f.z,yaw:f.yaw});truck.root.updateMatrixWorld(true);
 const v=new T.Vector3();
 truck.root.traverse(o=>{if(!o.isMesh)return;const p=o.geometry.attributes.position;for(let i=0;i<p.count;i+=7){v.fromBufferAttribute(p,i).applyMatrix4(o.matrixWorld);if(v.y>.35)assert(houseBlocks(site,v.x,v.z,0),[v.x,v.z].map(n=>n.toFixed(2)).join());}});
});
test('caminhão velho: o banco cabe entre o assoalho e o teto',()=>{assert(SEAT.y+.186>.32&&SEAT.y+1.029<1.21);});
