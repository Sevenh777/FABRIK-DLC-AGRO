import test from 'node:test';
import assert from 'node:assert/strict';
import {createAgriculture} from '../agriculture-001.js';
import {createCampaign,fertilizerNeed,FERTILIZER_PACK,FERTILIZER_PRICE,STARTER_FERTILIZER} from '../campaign-001.js';
const world=()=>({W:20,H:20,idx:(x,z)=>x+20*z,coords:i=>({x:i%20,z:Math.floor(i/20)}),grid:[],land:[],waterAt:()=>0,unlocked:()=>true,getClock:()=>1});
const old={cash:100,tractor:true,fleet:{medium:true}};
function setup(state){
 const g=createCampaign(state),f=createAgriculture(world(),{fertilizer:{left:()=>g.fertilizerStock(),use:n=>g.takeFertilizer(n)}}),id=f.add({x:2,z:2,width:6,depth:4}).plot.id,points=[];
 for(let z=2;z<6;z++)for(let x=2;x<8;x++)points.push({x,z});
 const plant=()=>{for(const tool of ['plow','seed'])for(const p of points)f.work(id,tool,p.x,p.z,0,1,{hand:true});};
 return {g,f,id,points,plant};
}
test('cada célula adubada gasta uma dose, sem cobrar repetição nem terra vazia',()=>{
 const s=setup({...old,fertilizer:10});
 assert.equal(s.f.fertilize(s.points),0);assert.equal(s.g.fertilizerStock(),10);
 s.plant();assert.equal(fertilizerNeed(s.f.get(s.id)),12);
 assert.equal(s.f.fertilize([s.points[0],s.points[0],s.points[1]]),2);assert.equal(s.g.fertilizerStock(),8);
 assert.equal(s.f.fertilize(s.points.slice(0,2)),0);assert.equal(s.g.fertilizerStock(),8);
 assert.equal(s.f.fertilize(s.points),8);assert.equal(s.g.fertilizerStock(),0);
 assert.equal(s.f.fertilize(s.points),0);assert.equal(s.f.get(s.id).fertilized,10);assert.equal(fertilizerNeed(s.f.get(s.id)),2);
});
test('compra exige máquina que aduba e dinheiro; o estoque volta no save',()=>{
 assert.equal(createCampaign({cash:100,tractor:true}).buyFertilizer(),0);
 const g=createCampaign({...old,cash:15,fertilizer:0});
 assert.equal(g.buyFertilizer(5),0);assert.equal(g.buyFertilizer(.5),0);assert.equal(g.buyFertilizer(),FERTILIZER_PRICE);
 assert.equal(g.state().cash,5);assert.equal(createCampaign(g.state()).fertilizerStock(),FERTILIZER_PACK);
 g.takeFertilizer(FERTILIZER_PACK);assert.equal(createCampaign(JSON.parse(JSON.stringify(g.state()))).fertilizerStock(),0,'estoque zerado não ganha tambor de novo');
});
test('save antigo com máquina recebe a cota uma vez; máquina nova começa vazia',()=>{
 assert.equal(createCampaign(old).fertilizerStock(),STARTER_FERTILIZER);
 const g=createCampaign({cash:10000,tractor:true});assert(!('fertilizer' in g.state()));
 assert(g.buyVehicle('medium',()=>true));assert.equal(g.state().fertilizer,0);
});
