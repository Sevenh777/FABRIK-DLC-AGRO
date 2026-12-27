import test from 'node:test';
import assert from 'node:assert/strict';
import {retireTitan} from '../retire-titan-001.js';
import {createGranularEarth} from '../granular-earth-001.js';
const world={W:48,H:48,idx:(x,z)=>x>=0&&x<48&&z>=0&&z<48?z*48+x:-1,waterAt:()=>false};
test('retirar TITAN preserva solo, carga e estados do restante da frota e não duplica ao reabrir',()=>{
 const parcels=Array.from({length:864},()=>[0,.12,.1,0,0,0,0]);
 const s={clock:100,farm:{id:4},fleetPos:{megaExcavator:{x:20,z:21},excavator:{x:8,z:9},meca:{x:4,z:5,grip:{ether:true}}},fleetDamage:[['megaExcavator',1],['excavator',.2]],earth:{version:2,vertices:[],fineVertices:[],excavator:[[0,.12,.1,0,0,0,0]],megaExcavator:parcels,loose:[[4,.1,4,0,0,0,0]]}};
 const before=structuredClone(s);
 const got=retireTitan(s,world,{x:10,z:10});
 assert(!got.fleetPos.megaExcavator&&!got.earth.megaExcavator);
 assert.equal(got.earth.loose.length,865);assert.deepEqual(got.earth.loose[0],before.earth.loose[0]);
 assert.deepEqual(got.fleetPos.meca,before.fleetPos.meca);assert.deepEqual(got.fleetPos.excavator,before.fleetPos.excavator);assert.deepEqual(got.fleetDamage,[['excavator',.2]]);
 assert.deepEqual(got.farm,before.farm);assert.deepEqual(got.earth.excavator,before.earth.excavator);assert.deepEqual(got.earth.fineVertices,before.earth.fineVertices);
 assert(got.earth.loose.slice(1).every(g=>Math.hypot(g[0]-20,g[2]-21)<2.2));
 const e=createGranularEarth(world,got.earth,()=>false,()=>false,{sandbox:true,fineTerrain:true});
 assert.equal(e.loose.length,865);assert.equal(e.excavator.length,1);
 retireTitan(got,world,{x:10,z:10});assert.equal(got.earth.loose.length,865);
});
test('save sem TITAN fica inalterado, e carga sem posição válida usa ponto seguro do mapa',()=>{
 const old={earth:{version:2,loose:[]},fleetPos:{tractor:{x:3,z:4}}};assert.deepEqual(retireTitan(structuredClone(old),world,{x:10,z:10}),old);
 const s={earth:{version:2,megaExcavator:[[0,.1,.1,0,0,0,0]]},fleetPos:{megaExcavator:{x:-9,z:999}}};
 retireTitan(s,world,{x:0,z:0});assert.equal(s.earth.loose.length,1);assert(world.idx(Math.round(s.earth.loose[0][0]),Math.round(s.earth.loose[0][2]))>=0);
});
