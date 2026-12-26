import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {createAgroWorld} from '../agro-world.js';
import {createLands,lotEdges} from '../campaign-lands-001.js';
import {createCampaign} from '../campaign-001.js';
const map=JSON.parse(readFileSync(new URL('../mapa-fabrik.json',import.meta.url),'utf8'));
const world=createAgroWorld(map);

test('a malha cobre o mapa uma vez só, sem lotes estreitos',()=>{
 const g=createLands(world,map.starter),seen=new Set();
 for(let id=0;id<g.count;id++){
  const q=g.info(id);assert(q.width>=8&&q.depth>=8&&q.price>0&&q.useful>0,q.name);
  for(let z=q.z;z<q.z+q.depth;z++)for(let x=q.x;x<q.x+q.width;x++){const i=world.idx(x,z);assert(!seen.has(i));seen.add(i);assert.equal(g.lotAt(x,z),id);}
 }
 assert.equal(seen.size,world.W*world.H);assert.equal(g.lotAt(-1,0),-1);assert.equal(lotEdges(192,92).at(-1),192);
});
test('o campo inicial cabe no primeiro lote e só vizinhos ficam à venda',()=>{
 const g=createLands(world,map.starter);
 assert.equal(g.owned().length,1);assert(g.covers(map.starter));
 const sale=Array.from({length:g.count},(_,i)=>g.info(i)).filter(q=>q.forSale);assert.equal(sale.length,4);
 const far=g.info(0);assert(!far.forSale);assert(far.price>=sale[0].price||far.useful<sale[0].useful);
});
test('comprar desconta uma vez, libera novos vizinhos e volta do save',()=>{
 const g=createLands(world,map.starter),q=Array.from({length:g.count},(_,i)=>g.info(i)).find(q=>q.forSale),bank=createCampaign({cash:q.price+5});
 assert.equal(g.buy(0,bank).ok,false);assert.equal(createLands(world,map.starter).buy(q.id,createCampaign()).ok,false);
 assert(g.buy(q.id,bank).ok);assert.equal(bank.state().cash,5);assert.equal(g.buy(q.id,bank).ok,false);assert.equal(bank.state().cash,5);
 assert(Array.from({length:g.count},(_,i)=>g.info(i)).filter(q=>q.forSale).length>4);
 assert.deepEqual(createLands(world,map.starter,g.snapshot()).snapshot(),g.snapshot());
 assert.equal(createLands(world,map.starter,[-1,1e9,'x',null]).owned().length,1);
});
