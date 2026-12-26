import test from 'node:test';
import assert from 'node:assert/strict';
import {createAgriculture} from '../agriculture-001.js';
import {createCampaign,campaignLesson,seedNeed,SEED_PACK,SEED_PRICES} from '../campaign-001.js';
function setup(state,add={x:2,z:2,width:4,depth:6}){
 let time=0;
 const w={W:12,H:12,idx:(x,z)=>z*12+x,unlocked:()=>true,grid:[],land:[],waterAt:()=>false,getClock:()=>time};
 const g=createCampaign(state),f=createAgriculture(w,{seeds:{left:k=>g.seedStock(k),use:(k,n)=>g.takeSeeds(k,n)}});
 const {plot:{id}}=f.add(add);
 const work=(job,cut={hand:true})=>{let last;for(let z=add.z;z<add.z+add.depth;z++)for(let x=add.x;x<add.x+add.width;x++){const r=f.work(id,job,x,z,0,1,cut);if(!r.ok)last=r;}return last;};
 return {g,f,id,work,p:()=>f.get(id),grow:()=>{time+=400;}};
}
test('each sown cell uses one seed and sowing stops when they run out',()=>{
 const s=setup({seeds:{wheat:10}});s.work('plow');
 const stop=s.work('seed');
 assert.equal(s.g.seedStock('wheat'),0);assert.equal(s.f.coverage(s.p()).seeded,10);assert(stop.needSeeds);assert.match(stop.reason,/Mercado Agrícola/);
 assert.equal(s.p().plantedAt,null);assert.equal(seedNeed(s.p()),14);
 assert.equal(campaignLesson(s.f,s.p(),s.g.state()),'seeds');
 s.g.receiveSeeds('wheat',20);assert.equal(s.work('seed'),undefined);
 assert.equal(s.g.seedStock('wheat'),6);assert.notEqual(s.p().plantedAt,null);assert.equal(seedNeed(s.p()),0);
});
test('a wide seeder never spends more seeds than it has',()=>{
 const s=setup({seeds:{wheat:2}});s.work('plow');
 const r=s.f.work(s.id,'seed',3,3,0,1,{offset:0,halfWidth:1.5});
 assert.equal(r.changed,2);assert.equal(s.g.seedStock('wheat'),0);
});
test('buying charges once, needs cash and unlocks other crops with the tractor',()=>{
 const g=createCampaign({cash:30});
 assert.equal(g.buySeeds('corn'),0);assert.equal(g.buySeeds('wheat',5),0);assert.equal(g.buySeeds('wheat',.5),0);assert.equal(g.buySeeds('soy'),0);
 assert.equal(g.buySeeds('wheat'),SEED_PRICES.wheat);
 assert.equal(g.state().cash,18);assert.equal(g.seedStock('wheat'),SEED_PACK);
 const t=createCampaign({...g.state(),tractor:true,cash:100});
 assert.equal(t.seedStock('wheat'),SEED_PACK);assert.equal(t.buySeeds('corn',2),48);assert.equal(t.seedStock('corn'),48);
 assert.deepEqual(createCampaign(t.state()).state(),t.state());
 assert.equal(createCampaign({seeds:{wheat:-3,corn:'x'}}).seedStock('wheat'),0);
});
test('goal asks for seeds before plowing only when they can be bought',()=>{
 const s=setup({cash:50,sold:24,order:'complete'});
 assert.equal(campaignLesson(s.f,s.p(),s.g.state()),'seeds');
 s.g.buySeeds('wheat');assert.equal(campaignLesson(s.f,s.p(),s.g.state()),'plow');
});
test('cooperative aid only reaches a farmer with no way forward',()=>{
 const s=setup({cash:5,sold:24,order:'complete'});
 assert.equal(s.g.seedAid(s.f,s.p()),'wheat');assert.equal(s.g.seedStock('wheat'),0,'consultar não entrega');
 assert.equal(s.g.seedAid(s.f,s.p(),true),'wheat');assert.equal(s.g.seedStock('wheat'),SEED_PACK);
 assert.equal(s.g.seedAid(s.f,s.p(),true),null);
 for(const state of [{cash:12},{cash:0,flour:1}]){const o=setup(state);assert.equal(o.g.seedAid(o.f,o.p(),true),null);}
 const planted=setup({seeds:{wheat:24}});planted.work('plow');planted.work('seed');assert.equal(planted.g.seedAid(planted.f,planted.p(),true),null);
});
test('without the option, as in Sandbox, sowing stays free',()=>{
 const w={W:12,H:12,idx:(x,z)=>z*12+x,unlocked:()=>true,grid:[],land:[],waterAt:()=>false,getClock:()=>0};
 const f=createAgriculture(w),{plot:{id}}=f.add({x:2,z:2,width:3,depth:3});
 for(const job of ['plow','seed'])for(let z=2;z<5;z++)for(let x=2;x<5;x++)assert.equal(f.work(id,job,x,z,0,1,{hand:true}).changed,1);
});
