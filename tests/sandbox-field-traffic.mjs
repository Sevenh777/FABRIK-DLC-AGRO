import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {createMachineGround,onField} from '../sandbox-machine-ground-001.js';
import {createGranularEarth} from '../granular-earth-001.js';
import {createAgriculture} from '../agriculture-001.js';
const W=64,H=64,N=W*H,idx=(x,z)=>x<0||z<0||x>=W||z>=H?-1:z*W+x;
const make=()=>({W,H,idx,coords:i=>({x:i%W,z:Math.floor(i/W)}),waterAt:()=>0,unlocked:()=>true,grid:Array(N).fill(null),land:Array(N).fill(null),publicRoads:{mask:new Uint8Array(N),buildings:new Uint8Array(N),clear:new Uint8Array(N)},protectedCells:new Set()});
function drive(kind,guard){
 const w=make(),farm=createAgriculture(w,{freeform:true}),p=farm.add({x:20,z:20,width:8,depth:8}).plot;
 for(const job of ['plow','seed'])for(let z=20;z<28;z++)for(let x=20;x<28;x++)farm.work(p.id,job,x,z,0,1,{hand:true});
 const earth=createGranularEarth(w,null,()=>false,()=>true,{sandbox:true,editableBed:true,fineTerrain:true,onChange:(x,z)=>farm.disturb(x,z)});
 const ground=createMachineGround(w,e=>!(guard&&(onField(w,farm.contains,e.fineSource)||onField(w,farm.contains,e.fineDestination)))&&earth.pressure(e.fineSource,e.fineDestination,e.units));
 for(let pass=0;pass<3;pass++)for(let z=8;z<42;z+=.1)ground.sweep(kind,{x:24,z,yaw:0},{x:24,z:z+.1,yaw:0});
 return {farm,p:farm.get(p.id),earth};
}
test('máquina pesada passa pela lavoura sem desfazer nenhuma célula e ainda marca o solo fora dela',()=>{
 for(const kind of ['tractor','medium','tracked','q4','brasa','boreal']){
  assert(drive(kind,false).p.cover.includes('0'),kind+': sem a proteção o peso zerava células');
  const r=drive(kind,true);assert.equal(r.p.cover,'2'.repeat(64),kind);assert(r.p.plantedAt!==null);
  let rut=0;for(let z=9;z<18;z+=.25)for(let x=21;x<27;x+=.25)rut=Math.max(rut,Math.abs(r.earth.height(x,z)));
  assert(rut>.001,kind+': sulco fora do campo');
  assert.equal(r.earth.cut(24,24,2,true),2);assert(r.p.cover!==r.farm.get(r.p.id).cover,'escavar ainda desfaz');
 }
});
test('o jogo aplica a proteção ao peso das rodas',()=>{
 const s=readFileSync(new URL('../agro.js',import.meta.url),'utf8');
 assert.match(s,/onField\(world,farm\.contains,a\)\|\|onField\(world,farm\.contains,b\)\)return false/);
 assert.match(s,/!travelSoil&&farm\?\.disturb/);
});
