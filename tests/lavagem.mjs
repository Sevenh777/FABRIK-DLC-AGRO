import test from 'node:test';
import assert from 'node:assert/strict';
import {GRIME,GRID,WASH,cellAt,grimeRate,grimeName,createGrime,createWashJob,washPrice} from '../grime-001.js';
import {USED,usedPrice} from '../used-market-001.js';
import {SERVICE,createServiceBook} from '../service-job-001.js';
import {CAMP_FLEET,FIRST_TRACTOR_PRICE,FIRST_COMBINE_PRICE} from '../campaign-001.js';
const N=GRID.x*GRID.y*GRID.z,size={x:1.4,y:1,z:2.2};
// Caixa oca com uma peça escondida no meio.
const shell=()=>{const occ=new Uint8Array(N);for(let k=0;k<GRID.z;k++)for(let j=0;j<GRID.y;j++)for(let i=0;i<GRID.x;i++)if(!i||!j||!k||i===GRID.x-1||j===GRID.y-1||k===GRID.z-1||i===7&&j===3&&k===10)occ[cellAt(i,j,k)]=1;return occ;};
test('suja conforme o chão: lavoura mais que mato, mato mais que estrada; chuva e poça pesam',()=>{
 assert(grimeRate(2)>grimeRate(1)&&grimeRate(1)>grimeRate(3)&&grimeRate(3)>0);assert.equal(grimeRate(0),0);
 assert(grimeRate(2,true)>grimeRate(2));assert(grimeRate(3,false,.5)>grimeRate(3));
 const g=createGrime();for(let i=0;i<5000;i++)g.drive('utv',.5,2,true,1);assert.equal(g.level('utv'),1);assert.equal(g.drive('utv',0,2),1);
 assert.equal(grimeName(0),'Limpo');assert.equal(grimeName(1),'Coberto de barro');
});
test('sujeira e lavagem paga acompanham a unidade, e save estragado é ignorado',()=>{
 const g=createGrime({utv:.5,'truck#2':.3,x:'a',medium:-1,'../x':1,compact:9},['utv','compact','nada']);
 assert.deepEqual(g.snapshot(),{utv:.5,'truck#2':.3,compact:1});assert.deepEqual(g.paidList,['utv','compact']);
 g.swap('utv','utv#2');assert.equal(g.level('utv'),0);assert.equal(g.level('utv#2'),.5);assert(g.paid('utv#2')&&!g.paid('utv'));
 g.drive('utv#2',1,2);assert(!g.paid('utv#2'),'sair rodando encerra a lavagem pela metade');
 g.finish('compact');assert.equal(g.level('compact'),0);assert(!g.paid('compact'));
 for(const bad of [null,[],'x',5])assert.equal(createGrime(bad,bad).size,0);
});
test('lavar custa menos do que devolve, na venda e na revisão',()=>{
 for(const p of [FIRST_TRACTOR_PRICE,FIRST_COMBINE_PRICE,...Object.values(CAMP_FLEET).map(v=>v.price)]){
  const cost=washPrice(p);assert(Number.isSafeInteger(cost)&&cost>=WASH.least);assert(usedPrice(p,true)-usedPrice(p)>cost,'preço '+p);assert(usedPrice(p,true)<p);
 }
 assert.equal(washPrice(0),WASH.least);assert.equal(washPrice(NaN),WASH.least);
 const b=createServiceBook();b.mark('utv',true);assert.equal(b.left('utv'),SERVICE.bills+SERVICE.clean);assert.equal(createServiceBook(b.snapshot()).left('utv'),SERVICE.bills+SERVICE.clean);
});
test('jato: acerta a lataria de frente, limpa em volta, e o que não se vê fica fora da conta',()=>{
 const dirt=new Float32Array(N).fill(1),job=createWashJob({occ:shell(),dirt,size,eye:1.4});
 assert.equal(job.progress(),0);assert.equal(job.seen[cellAt(7,3,10)],0,'peça escondida');
 const hit=job.trace({x:-1,y:.5,z:1.1},{x:1,y:0,z:0});assert(hit.x<1/GRID.x&&Math.abs(hit.t-1)<.05);
 assert.equal(job.trace({x:-1,y:3,z:1.1},{x:1,y:0,z:0}),null);assert.equal(job.trace({x:-1,y:.5,z:1.1},{x:1,y:0,z:0},.5),null,'fora do alcance');
 assert(job.spray(hit,.3,.1)>0);assert(job.progress()>0);assert.equal(dirt[cellAt(13,3,10)],1,'o outro lado continua sujo');
 const wet=job.wet[cellAt(0,0,10)];for(let i=0;i<20;i++)job.drain(.05);assert(job.wet[cellAt(0,0,10)]>wet,'a água escorre');
});
test('lavagem termina dando a volta no veículo, e a parada no meio guarda o que falta',()=>{
 const dirt=new Float32Array(N).fill(.8),job=createWashJob({occ:shell(),dirt,size});let half=0;
 for(const [o,d,span] of [[{x:-1},{x:1,y:0,z:0},2.2],[{x:2.4},{x:-1,y:0,z:0},2.2],[{z:-1},{x:0,y:0,z:1},1.4],[{z:3.2},{x:0,y:0,z:-1},1.4]]){
  for(let u=.05;u<span;u+=.15)for(let y=.05;y<1;y+=.15)for(let i=0;i<5;i++){const p=job.trace({x:o.x??u,y,z:o.z??u},d);if(p)job.spray(p,.25,.05);}
  if(!half)half=job.mean();
 }
 assert(half>.2&&half<.8);assert(job.progress()>WASH.done,'progresso '+job.progress());job.rinse();assert(job.done);assert.equal(job.mean(),0);assert(dirt.every(v=>v===0));
});
