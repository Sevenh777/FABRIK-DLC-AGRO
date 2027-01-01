import test from 'node:test';
import assert from 'node:assert/strict';
import {SERVICE,serviceNuts,createOilJob,createWheelJob,createServiceBook} from '../service-job-001.js';
import {farmBill,machineUpkeep,servicedUpkeep} from '../farm-upkeep-001.js';
import {CAMP_FLEET} from '../campaign-001.js';
const run=(job,until,max=4000)=>{for(let i=0;i<max&&!until();i++)job.tick(.02);assert(until(),'chegou lá');};
const mid=(SERVICE.band[0]+SERVICE.band[1])/2;
test('óleo: só fecha depois de escorrer, e só enche com o bujão fechado',()=>{
 const j=createOilJob();assert.equal(j.press('jug'),'dirty');assert.equal(j.press('plug'),'open');assert.equal(j.press('plug'),'wait');
 run(j,()=>!j.old);assert.equal(j.press('jug'),'leak');for(let i=0;i<100;i++)j.tick(.02);assert(j.leaking);assert.equal(j.level,0);j.release();
 assert.equal(j.press('plug'),'closed');assert.equal(j.press('jug'),'pour');run(j,()=>j.level>.3);assert.equal(j.release(),'low');assert(!j.done);
 j.press('jug');run(j,()=>j.level>=mid);assert(!j.done,'só vale ao soltar');assert.equal(j.release(),'done');assert(j.done);assert.equal(j.press('plug'),'');
});
test('óleo demais tem conserto: tira pelo bujão e termina',()=>{
 const j=createOilJob();j.press('plug');run(j,()=>!j.old);j.press('plug');j.press('jug');let e='';for(let i=0;i<999&&!e;i++)e=j.tick(.02);assert.equal(e,'over');assert(!j.done);assert.equal(j.press('jug'),'over');
 j.press('plug');run(j,()=>j.level<mid);assert.equal(j.press('plug'),'closed');assert(j.done);
});
test('roda: vizinha entorta, o outro lado não; cedo ou tarde demais não aperta',()=>{
 const j=createWheelJob(6),hold=(i,to)=>{assert.equal(j.press(i),'turn');run(j,()=>j.meter>=to);return j.release();};
 assert.equal(hold(0,.3),'loose');assert.equal(hold(0,mid),'tight');assert.equal(j.press(0),'already');assert.equal(j.press(1),'crooked');assert.equal(j.press(5),'crooked');assert.equal(j.at,-1);
 j.press(3);let e='';for(let i=0;i<999&&!e;i++)e=j.tick(.02);assert.equal(e,'over');assert.equal(j.torque[3],0);assert.equal(j.release(),'');
 for(const i of [3,1,4,2])assert.equal(hold(i,mid),'tight');assert.equal(hold(5,mid),'done');assert(j.done);for(const bad of [-1,6,1.5,null,undefined])assert.equal(j.press(bad),'');
});
test('nenhuma ordem aceita deixa a roda sem saída, com 4 a 8 porcas',()=>{
 for(const n of new Set([...Object.values(SERVICE.nuts),SERVICE.rest])){
  const seen=new Set(),j=createWheelJob(n);let wrong=0;
  const walk=mask=>{if(seen.has(mask))return;seen.add(mask);for(let i=0;i<n;i++)j.tight[i]=!!(mask>>i&1);if(mask===(1<<n)-1)return;const next=[];for(let i=0;i<n;i++)if(!(mask>>i&1))j.fits(i)?next.push(i):wrong++;assert(next.length,n+' porcas, estado '+mask.toString(2));for(const i of next)walk(mask|1<<i);};
  walk(0);assert(wrong>0,n+' porcas têm o que pensar');
 }
 for(const id of Object.keys(CAMP_FLEET))assert(serviceNuts(id)>=4);assert.equal(serviceNuts('q4'),8);
});
test('conta: revisada paga metade, só a unidade revisada',()=>{
 const m=[{name:'UTV',price:2400,count:2,serviced:1}],b=farmBill({machines:m,cut:SERVICE.cut});
 assert.deepEqual(b.rows.slice(1),[{name:'UTV',cost:72},{name:'UTV · revisado',cost:36}]);assert.equal(farmBill({machines:[{name:'x',price:2400,count:1,serviced:5}],cut:.5}).total,46);
 assert.equal(servicedUpkeep(1,.5),1);for(const v of Object.values(CAMP_FLEET))assert(servicedUpkeep(v.price,SERVICE.cut)<machineUpkeep(v.price));
});
test('revisão vence, acompanha a unidade e o save estragado é ignorado',()=>{
 const b=createServiceBook();b.mark('utv');b.swap('utv','utv#2');assert.equal(b.left('utv'),0);assert.equal(b.left('utv#2'),SERVICE.bills);
 for(let i=1;i<SERVICE.bills;i++)assert.deepEqual(b.bill(),[]);const c=createServiceBook(JSON.parse(JSON.stringify(b.snapshot())));assert.equal(c.left('utv#2'),1);assert.deepEqual(c.bill(),['utv#2']);assert.equal(c.size,0);
 b.drop('utv#2');assert.equal(b.size,0);for(const old of [null,[1],'x',{utv:0},{utv:99},{utv:1.5},{'__proto__x':1,'<b>':2}])assert.equal(createServiceBook(old).size,0);
});
