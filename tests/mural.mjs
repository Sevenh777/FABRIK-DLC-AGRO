import test from 'node:test';
import assert from 'node:assert/strict';
import {createOrderBoard,orderCard,BOARD,levelOf,CLIENTS} from '../order-board-001.js';
import {createMarketPrices,PRICES,PRICE_ITEMS} from '../market-prices-001.js';
import {createCampaign,SEED_PRICES,SEED_PACK} from '../campaign-001.js';
import {createBasket,FISH} from '../pesca-001.js';
const BASE={flour:8,cornmeal:13,oil:11},price=k=>BASE[k];
const setup=old=>{const t={now:100},b=createOrderBoard({clock:()=>t.now,price},old);return {t,b};};
const copy=o=>JSON.parse(JSON.stringify(o));

test('o mural é sempre o mesmo para o mesmo save',()=>{
 const {t,b}=setup(),first=b.cards();assert.equal(first.length,BOARD.slots);assert(first.every(Boolean));
 assert.deepEqual(setup(copy(b.snapshot())).b.cards(),first);
 assert(b.accept(first[1].n));t.now+=10;
 const again=createOrderBoard({clock:()=>t.now,price},copy(b.snapshot()));
 assert.deepEqual(again.cards(),b.cards());assert.deepEqual(again.active(),b.active());
});
test('pedidos possíveis em todos os níveis',()=>{
 for(let level=0;level<5;level++){
  const seen=new Set();let rush=0;
  for(let n=0;n<400;n++){
   const c=orderCard(n,level,price);seen.add(c.kind==='fish'?'fish':c.item);assert(c.who&&c.why&&c.bonus>0&&c.ticks>0);
   if(c.kind==='fish'){assert(FISH[c.item].kg[1]>c.kg,'existe peixe desse tamanho');continue;}
   const [lo,hi]=BOARD.sizes[level];assert(c.quantity%8===0&&c.quantity>0&&c.quantity<=hi);if(c.rush)rush++;else assert(c.quantity>=lo);
   assert(c.bonus>c.quantity*c.unit*.2&&c.bonus<c.quantity*c.unit*.75);
   // Prazo comum: dá para plantar (milho, 9 min) e ainda entregar.
   if(!c.rush)assert(c.ticks*.4>=960);
  }
  assert.equal(seen.size,4);assert.equal(rush>0,level>0);
 }
 assert(CLIENTS.fish.length);
});
test('aceitar, entregar aos poucos e receber o bônus só no fim',()=>{
 const {t,b}=setup(),c=b.cards().find(q=>q.kind==='crop');
 assert(b.accept(c.n));assert(!b.accept(c.n));assert.equal(b.cards().filter(Boolean).length,BOARD.slots-1);
 const a=b.deliver(c.n,10);assert.deepEqual([a.taken,a.paid,a.done],[10,10*c.unit,false]);
 assert.equal(b.wants(c.item),c.quantity-10);assert.equal(b.deliver(c.n,0),null);
 const z=b.deliver(c.n,1e6);assert.deepEqual([z.taken,z.paid,z.done],[c.quantity-10,(c.quantity-10)*c.unit+c.bonus,true]);
 assert.equal(b.trust,1);assert.equal(b.active().length,0);assert.equal(b.deliver(c.n,5),null);
 t.now+=BOARD.refill;b.tick();assert(b.cards().every(Boolean),'chega outro no lugar');
});
test('no máximo três ao mesmo tempo; prazo perdido e desistência tiram confiança',()=>{
 const {t,b}=setup(),list=b.cards();
 for(let i=0;i<BOARD.active;i++)assert(b.accept(list[i].n));assert(!b.accept(list[3].n));
 b.deliver(list[0].n,1e6);assert.equal(b.trust,1);assert(b.drop(list[1].n));assert.equal(b.trust,0);assert(!b.drop(list[1].n));
 t.now+=99999;assert.equal(b.deliver(list[2].n,1),null,'vencido não recebe');
 const {late}=b.tick();assert.equal(late.length,1);assert.equal(b.trust,0,'nunca fica negativa');assert.equal(b.active().length,0);
});
test('confiança sobe de nível e traz pedidos maiores',()=>{
 assert.deepEqual([0,2,3,8,16,28,500].map(levelOf),[0,0,1,2,3,4,4]);
 const t={now:0},b=createOrderBoard({clock:()=>t.now,price});let up=0;
 for(let i=0;i<60;i++){const c=b.cards().find(Boolean);b.accept(c.n);if(b.deliver(c.n,1e6).up)up++;t.now+=BOARD.refill;b.tick();}
 assert.equal(up,4);assert.equal(b.level,4);assert.equal(b.toNext,0);assert(b.cards().some(c=>c?.quantity>=144));
});
test('a carga do caminhão atende primeiro quem vence antes',()=>{
 const t={now:0},b=createOrderBoard({clock:()=>t.now,price},{version:1,next:20,trust:0,done:0,slots:[],active:[{n:0,level:0,delivered:0,due:2000},{n:4,level:0,delivered:0,due:900}]});
 const [p,q]=b.active();assert.equal(p.item,'flour');assert.equal(q.item,'flour');
 const r=b.unload('flour',q.quantity+5);assert.equal(r.left,0);assert.deepEqual(r.out.map(o=>[o.card.n,o.done]),[[4,true],[0,false]]);
 assert.equal(b.unload('oil',9).left,9);assert.equal(b.unload('flour',500).left,500-(p.quantity-5));
});
test('save estragado do mural não quebra nem dá vantagem',()=>{
 for(const old of [null,{},{version:1},{version:2,trust:900},{version:1,next:-1,trust:'x',slots:'a',active:{}},{version:1,next:5,trust:1e99,slots:[{n:9,level:0,from:0},null,{n:1,level:77,from:0}],active:[{n:2,level:0,delivered:1e9,due:5},{n:3,level:0,delivered:0,due:1e15},{n:3,level:0,delivered:0,due:1},null]}]){
  const {b,t}=setup(old);assert.equal(b.cards().length,BOARD.slots);assert(b.active().every(c=>c.left<=c.ticks));
  assert(new Set([...b.cards().filter(Boolean),...b.active()].map(c=>c.n)).size>=4);t.now+=5000;b.tick();assert(JSON.stringify(b.snapshot()).length<600);
 }
});
test('o mural nunca fica vazio',()=>{
 const {t,b}=setup();for(let i=0;i<400;i++){t.now+=50;b.tick();assert(b.cards().filter(Boolean).length>=2);}
});
test('preço cai com venda, recupera com o tempo e fica entre o piso e o teto',()=>{
 const t={now:750},m=createMarketPrices({clock:()=>t.now,base:price}),start=m.price('cornmeal'),other=m.price('oil');
 m.sold('cornmeal',400);assert(m.price('cornmeal')<start*.72);assert(m.price('oil')>other);assert.equal(m.trend('cornmeal'),-1);
 for(let i=0;i<20;i++)m.sold('cornmeal',5000);
 for(let i=0;i<400;i++){t.now+=37;for(const k of PRICE_ITEMS){const f=m.factor(k);assert(f>=PRICES.floor-1e-9&&f<=PRICES.ceil+1e-9);}}
 t.now=750+PRICES.half*20;assert(Math.abs(m.price('cornmeal')-BASE.cornmeal)<=BASE.cornmeal*PRICES.sway+.1);
});
test('vender tudo junto ou em partes dá o mesmo dinheiro',()=>{
 for(const n of [40,400,1500]){
  const one=createMarketPrices({clock:()=>50,base:price}),many=createMarketPrices({clock:()=>50,base:price}),all=one.quote('flour',n);let sum=0;
  for(let i=0;i<n/20;i++){sum+=many.quote('flour',20);many.sold('flour',20);}
  assert(Math.abs(sum-all)<=n/20*.5+1,`${n}: ${sum} e ${all}`);
 }
 const m=createMarketPrices({clock:()=>50,base:price});for(const n of [0,-1,1.5,NaN])assert.equal(m.quote('flour',n),0);assert.equal(m.quote('pedra',5),0);
 let last=0;for(let n=1;n<900;n++){const q=m.quote('oil',n);assert(q>=last);last=q;}
});
test('preço: save vai e volta; estragado vira preço normal',()=>{
 const m=createMarketPrices({clock:()=>90,base:price});m.sold('oil',300);
 const again=createMarketPrices({clock:()=>90,base:price},copy(m.snapshot()));for(const k of PRICE_ITEMS)assert(Math.abs(again.factor(k)-m.factor(k))<1e-4);
 for(const old of [{},{glut:{oil:'a',flour:99,cornmeal:-9}},{at:-4,glut:null}]){const a=createMarketPrices({clock:()=>90,base:price},old),b=createMarketPrices({clock:()=>90,base:price});for(const k of PRICE_ITEMS)assert.equal(a.factor(k),b.factor(k));}
});
test('campanha: preço de tabela até o trator e mercado depois; recomeçar sempre é possível',()=>{
 const prices=createMarketPrices({clock:()=>750,base:price}),c=createCampaign({flour:0},{prices});
 prices.sold('flour',9000);c.receiveProduct('flour',24);assert.equal(c.worth('flour',24),192);assert.equal(c.sell(),192);
 c.receiveBonus(400);assert(c.buy(()=>true));
 const cash=c.state().cash;c.receiveProduct('flour',24);assert.equal(c.worth('flour',24),Math.round(24*8*PRICES.floor));assert.equal(c.sell(),c.state().cash-cash);
 // No pior preço, um saco de sementes se paga várias vezes.
 for(const [crop,item] of [['wheat','flour'],['corn','cornmeal'],['canola','oil']])assert(SEED_PACK*BASE[item]*PRICES.floor>SEED_PRICES[crop]*5);
 const before=prices.price('cornmeal');assert(c.receiveTruckGoods('cornmeal',32)>0);assert(prices.price('cornmeal')<before);
});
test('cesto guarda o peso de cada peixe e aceita o cesto antigo',()=>{
 const b=createBasket();b.add({id:'pintado',value:300,kg:12});b.add({id:'pintado',value:170,kg:7});
 assert.equal(b.take('pintado',20),0);assert.equal(b.take('pintado',6),170,'entrega o menor que serve');assert.deepEqual([b.count(),b.value()],[1,300]);
 const again=createBasket(copy(b.snapshot()));assert.deepEqual(again.snapshot(),b.snapshot());assert.equal(again.take('pintado',6),300);assert.equal(again.count(),0);
 const old=createBasket({tilapia:[3,90]});assert.deepEqual(old.snapshot(),{tilapia:[3,90]});assert.equal(old.fits('tilapia',.1),null);assert.equal(old.value(),90);
 assert.deepEqual(createBasket({tilapia:[1,20,[[2,999]]]}).snapshot(),{tilapia:[1,20]},'lista falsa é descartada');
});
