import test from 'node:test';
import assert from 'node:assert/strict';
import {UPKEEP,farmBill,machineUpkeep,createUpkeep} from '../farm-upkeep-001.js';
import {createCampaign,CAMP_FLEET,SEED_PRICES} from '../campaign-001.js';
const setup=(cash,total,old)=>{const w={n:cash},u=createUpkeep({wallet:{cash:()=>w.n,spend:n=>{if(w.n<n)return false;w.n-=n;return true;}},bill:()=>({total})},old);return {w,u};};
const cycle=u=>{let r=null;for(let i=0;i<UPKEEP.period&&!r;i++)r=u.tick();return r;};
test('a conta soma só o que o jogador tem',()=>{
 assert.deepEqual(farmBill().total,UPKEEP.house);
 const b=farmBill({cells:24,sprinklers:3,machines:[{name:'A',price:320,count:1},{name:'B',price:12400,count:2},{name:'C',price:900,count:0}]});
 assert.equal(b.rows.length,5);assert.equal(b.total,10+6+3+10+744);assert(b.rows.at(-1).name.includes('2'));
});
test('é leve: a frota inteira custa menos que uma safra grande no pior preço',()=>{
 const all=farmBill({cells:400,machines:Object.values(CAMP_FLEET).map(v=>({name:v.name,price:v.price,count:1}))}).total;
 assert(all>900&&all<400*13*.6,String(all));
 assert(farmBill({cells:24,machines:[{name:'t',price:320,count:1}]}).total<=30,'começo barato');
});
test('cobra uma vez por período e paga sozinha',()=>{
 const {w,u}=setup(1000,80);for(let i=1;i<UPKEEP.period;i++)assert.equal(u.tick(),null);
 const r=u.tick();assert.deepEqual([r.total,r.paid,r.debt,w.n,u.bills],[80,80,0,920,1]);assert.equal(u.tick(),null);
});
test('nunca tira a reserva; atraso é limitado e não tem juros',()=>{
 const {w,u}=setup(130,80);assert.equal(cycle(u).debt,50);assert.equal(w.n,UPKEEP.reserve);assert.equal(u.settle(),0);
 for(let i=0;i<20;i++)cycle(u);assert.equal(u.debt,80*UPKEEP.debt);assert.equal(w.n,UPKEEP.reserve);
 w.n=40;assert.equal(u.settle(),0);assert.equal(w.n,40);
 w.n=180;assert.equal(u.settle(),80);w.n=5000;assert.equal(u.settle(),80);assert.equal(u.debt,0);assert.equal(w.n,4920);
 assert(UPKEEP.reserve>Math.max(...Object.values(SEED_PRICES))*2);
});
test('conta menor depois não perdoa nem aumenta o atraso',()=>{
 let total=500;const w={n:0},u=createUpkeep({wallet:{cash:()=>w.n,spend:()=>false},bill:()=>({total})});cycle(u);assert.equal(u.debt,500);total=10;cycle(u);assert.equal(u.debt,500);
});
test('save vai e volta; estragado recomeça o prazo sem dívida',()=>{
 const {u}=setup(0,80);for(let i=0;i<UPKEEP.period+70;i++)u.tick();const s=JSON.parse(JSON.stringify(u.snapshot()));
 assert.deepEqual(setup(0,80,s).u.snapshot(),s);
 for(const old of [undefined,{},{left:0},{left:-4,debt:-9},{left:1e9,debt:'x',paid:1.5}])assert.deepEqual(setup(0,80,old).u.snapshot(),{version:1,left:UPKEEP.period,debt:0,paid:0});
});
test('com a carteira real da Carreira',()=>{
 const c=createCampaign({tractor:true,cash:150}),u=createUpkeep({wallet:{cash:()=>c.state().cash,spend:n=>c.spendCash(n)},bill:()=>({total:70})});
 cycle(u);assert.equal(c.state().cash,100);assert.equal(u.debt,20);c.receiveBonus(300);assert.equal(u.settle(),20);assert.equal(c.state().cash,380);assert.equal(machineUpkeep(1),1);
});
