import test from 'node:test';
import assert from 'node:assert/strict';
import {cropTicks,growTime,keepGrowth,wheatStage,GROWTH_PACE} from '../crop-stages-001.js';
import {createAgriculture} from '../agriculture-001.js';
const seconds=p=>cropTicks({area:24,fertilized:0,...p})*.4;
test('trigo leva no mínimo 5 minutos, mesmo adubado, e as outras culturas crescem na mesma proporção',()=>{
 assert.equal(seconds({crop:'wheat'}),360);assert.equal(seconds({crop:'canola'}),432);assert.equal(seconds({crop:'corn'}),540);
 for(const crop of ['wheat','canola','corn'])assert(seconds({crop,fertilized:24})>=300,crop);
 assert.equal(growTime(45),'45 s');assert.equal(growTime(360),'6 min');assert.equal(growTime(306),'5 min 6 s');
});
test('save antigo mantém a fase da planta, madura ou verde, e só é convertido uma vez',()=>{
 let clock=200;
 const world={W:20,H:20,idx:(x,z)=>x+20*z,grid:[],land:[],waterAt:()=>0,unlocked:()=>true,getClock:()=>clock};
 const plot=(id,plantedAt)=>({id,x:id*3,z:2,width:2,depth:2,area:4,state:'prepared',axis:'z',plantedAt,stock:0,cover:'2222',tank:0,crop:'wheat',stockCrops:{},treated:null,fertilized:0});
 const save={clock,farm:{version:5,nextId:5,bagged:0,baggedCrops:{},plots:[plot(1,10),plot(2,125),plot(3,null)]},irrigation:[[2,125,5,'0000','0000']]};
 save.farm.plots[2].cover='0000';
 const next=keepGrowth(JSON.parse(JSON.stringify(save)));
 const [ripe,green,empty]=next.farm.plots;
 assert.equal(wheatStage(ripe,clock),'ripe');assert.equal(wheatStage(green,clock),'medium');assert.equal(empty.plantedAt,null);assert.equal(next.irrigation[0][1],green.plantedAt);
 const f=createAgriculture(world);f.load(next.farm);assert.equal(f.secondsLeft(f.get(2)),180,'metade do ciclo continua metade');
 const again={...next,growth:GROWTH_PACE},copy=JSON.stringify(again);assert.equal(JSON.stringify(keepGrowth(again)),copy);
 const back=createAgriculture(world);back.load(JSON.parse(JSON.stringify(f.snapshot())));assert.equal(back.stage(back.get(1)),'ripe');
});
