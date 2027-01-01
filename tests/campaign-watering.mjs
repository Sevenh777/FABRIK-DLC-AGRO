import test from 'node:test';
import assert from 'node:assert/strict';
import {createAgriculture} from '../agriculture-001.js';
import {createCampaign,campaignLesson,WATER_CAN} from '../campaign-001.js';
let time=0;
const world=()=>({W:20,H:20,idx:(x,z)=>x+20*z,coords:i=>({x:i%20,z:Math.floor(i/20)}),grid:[],land:[],waterAt:()=>0,unlocked:()=>true,getClock:()=>time});
function setup(options={watering:true}){
 time=1;const f=createAgriculture(world(),options),id=f.add({x:2,z:2,width:4,depth:6}).plot.id,points=[];
 for(let z=2;z<8;z++)for(let x=2;x<6;x++)points.push({x,z});
 const work=(...tools)=>{for(const tool of tools)for(const p of points)assert(f.work(id,tool,p.x,p.z,0,1,{hand:true}).changed);};
 return {f,id,points,work,plot:()=>f.get(id)};
}
test('regar só vale para planta em crescimento, uma vez por célula e até onde a água dá',()=>{
 const s=setup();assert.equal(s.f.water(s.points),0);assert.equal(s.f.waterLeft(s.plot()),0);
 s.work('plow','seed');assert.equal(s.f.waterLeft(s.plot()),24);
 assert.equal(s.f.water([s.points[0],s.points[0],{x:15,z:15}]),1);assert.equal(s.f.water(s.points,5),5);assert.equal(s.f.waterLeft(s.plot()),18);
 time=1000;assert.equal(s.f.stage(s.plot()),'ripe');assert.equal(s.f.waterLeft(s.plot()),0);assert.equal(s.f.water(s.points),0);
});
test('campo todo regado rende 25% a mais; seco rende o normal e a safra seguinte começa seca',()=>{
 const s=setup();s.work('plow','seed');s.f.water(s.points);time=1000;s.work('harvest');
 assert.equal(s.f.bagged(),30);assert.equal(s.plot().watered,null);
 s.work('plow','seed');time=2000;s.work('harvest');assert.equal(s.f.bagged(),54);
});
test('chuva rega metade e o regador completa; save guarda a rega e aceita partida antiga; sem a opção nada muda',()=>{
 const s=setup();s.work('plow','seed');s.f.water(s.points.slice(0,7));
 const saved=JSON.parse(JSON.stringify(s.f.snapshot())),next=createAgriculture(world(),{watering:true});next.load(saved);
 assert.equal(next.waterLeft(next.get(s.id)),17);assert(next.rain());assert(!next.rain());assert.equal(next.waterLeft(next.get(s.id)),8);assert.equal(next.water(s.points),8);
 delete saved.plots[0].watered;delete saved.plots[0].portionRemainder;const old=createAgriculture(world(),{watering:true});old.load(saved);assert.equal(old.waterLeft(old.get(s.id)),24);
 const free=setup({});free.work('plow','seed');assert.equal(free.f.waterLeft(free.plot()),0);assert(!('watered' in free.plot()));
});
test('regador gasta, enche no poço e o guia segue a água sem prender o jogador',()=>{
 const g=createCampaign({seeds:{wheat:48}}),s=setup();assert.equal(g.waterStock(),WATER_CAN);assert(!('water' in g.state()));
 const step=()=>campaignLesson(s.f,s.plot(),g.state());
 s.work('plow','seed');assert.equal(step(),'water');
 assert(g.takeWater(WATER_CAN));assert(!g.takeWater(1));assert.equal(step(),'well');
 const again=createCampaign(JSON.parse(JSON.stringify(g.state())));assert.equal(again.waterStock(),0);
 assert.equal(again.fillWater(),WATER_CAN);assert.equal(again.waterStock(),WATER_CAN);
 time=1000;assert.equal(step(),'harvest','sem regar, a safra segue');
});
test('aspersor rega sozinho o que alcança, uma célula por vez, e o guia só pede regador no resto',()=>{
 const s=setup(),g=createCampaign({seeds:{wheat:48}}),step=()=>campaignLesson(s.f,s.plot(),g.state());
 s.f.setSprinklers([{id:9,x:7,z:4}]);assert.equal(s.f.sprinkle().size,0);assert.equal(s.f.sprinklerCover(7,4),24);assert.equal(s.f.sprinklerCover(18,18),0);
 s.work('plow','seed');assert.equal(s.f.dryByHand(s.plot()),0);assert.equal(step(),'grow');
 for(let n=23;n>=0;n--){assert(s.f.sprinkle().has(9));assert.equal(s.f.waterLeft(s.plot()),n);}
 assert.equal(s.f.sprinkle().size,0);time=1000;s.work('harvest');assert.equal(s.f.bagged(),30);s.f.takeBags('wheat',30);
 // Longe demais, só uma parte é alcançada; sem aspersor, volta tudo ao regador.
 s.f.setSprinklers([{id:9,x:10,z:4}]);s.work('plow','seed');const left=s.f.dryByHand(s.plot());assert(left>0&&left<24);assert.equal(step(),'water');
 while(s.f.sprinkle().size);assert.equal(s.f.waterLeft(s.plot()),left);
 s.f.setSprinklers([]);assert.equal(s.f.dryByHand(s.plot()),left);
 const free=setup({});free.f.setSprinklers([{id:9,x:7,z:4}]);free.work('plow','seed');assert.equal(free.f.sprinkle().size,0);
});
test('aspersor no meio do campo: o ciclo inteiro segue igual e a própria célula dele também é regada',()=>{
 const s=setup(),q=s.plot();s.f.setSprinklers([{id:9,x:q.x+1,z:q.z+2}]);assert.equal(s.f.sprinklerCover(q.x+1,q.z+2),q.area);
 s.work('plow','seed');let n=0;while(s.f.sprinkle().size)n++;assert.equal(n,q.area);assert.equal(s.f.dryByHand(s.plot()),0);
});
