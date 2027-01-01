import {SET7_NAMES} from './set7-identity-001.js?v=003';
// The campaign owns its ledger, not a copy of the open lab's inventory or fleet.
import {createBasket} from './pesca-001.js?v=002';
export const FIRST_TRACTOR_PRICE=320, FIRST_COMBINE_PRICE=540, FLOUR_UNIT_PRICE=8;
export const FIRST_ORDER_FLOUR=12, FIRST_ORDER_BONUS=48;
export const CAMP_FLEET=Object.freeze({
 utv:{name:SET7_NAMES.utv,price:2400,help:'Quatro lugares · suspensão independente de longo curso e tração integral.'},
 bike:{name:SET7_NAMES.bike,price:420,help:'Leve e ágil para andar pela fazenda e trilhas.'},
 medium:{name:SET7_NAMES.medium,price:620,help:'Trator médio para arado, semeadeira e adubadora líquida. Levante o engate e dê ré alinhado ao implemento.',width:1.15,power:3.8,scale:1.03,paint:0x367d38},
 truck:{name:SET7_NAMES.truck,price:780,help:'Leva até 32 unidades da colheita ao mercado. Carrega no ponto de carga do campo ou no depósito.'},
 tractor:{name:SET7_NAMES.tractor,price:900,help:'Vem com arado e semeadeira compactos e a pá de terraplanagem.'},
 tracked:{name:SET7_NAMES.tracked,price:1250,help:'Esteiras de alta tração. Usa os mesmos arado, semeadeira e adubadora dos outros tratores.',width:1.92,power:4.2,scale:1.03,paint:0xefb631},
 plane:{name:SET7_NAMES.plane,price:1500,help:'Decola da pista da fazenda e aplica adubo comprado no mercado.'},
 raptor:{name:SET7_NAMES.raptor,price:4800,help:'Picape premium com tração 4×4, suspensão e faróis.'},
 boreal:{name:'Trator SET7 Boreal',price:5400,help:'Duas esteiras largas, alta tração no barro e giro curto. Levante o engate e dê ré para acoplar arado, semeadeira ou adubadora líquida.',width:1.15,power:4.9,scale:1.03,paint:0xffb12b},
 q4:{name:'Trator SET7 MTZ Q4',price:6200,help:'Quatro esteiras de alta tração. Levante o engate e dê ré para acoplar o arado, a semeadeira ou a adubadora líquida.',width:1.15,power:5.2,scale:1.03,paint:0xcc2829},
 // Topo da linha: o dobro do segundo veículo mais caro.
 brasa:{name:'Trator SET7 BRASA X6',price:12400,help:'Topo de linha 6×6 com neon vermelho, o mais forte e veloz da lavoura. Levante o engate e dê ré para acoplar o arado, a semeadeira ou a adubadora líquida.',width:1.15,power:6,scale:1.03,paint:0x383e46},
});
export const CAMP_CHAINS=Object.freeze({
 wheat:{crop:'Trigo',item:'flour',name:'Farinha de trigo',price:FLOUR_UNIT_PRICE,seconds:1.05},
 corn:{crop:'Milho',item:'cornmeal',name:'Fubá',price:13,seconds:1.25},
 canola:{crop:'Canola',item:'oil',name:'Óleo de canola',price:11,seconds:1.55},
});
// Um saco semeia 24 células: o campo inicial inteiro. Preços provisórios.
export const SEED_PACK=24,SEED_PRICES=Object.freeze({wheat:12,corn:24,canola:20}),STARTER_SEEDS=48;
// Um tambor aduba 24 células. Preço provisório.
export const FERTILIZER_PACK=24,FERTILIZER_PRICE=10,STARTER_FERTILIZER=48;
// Um regador cheio molha 24 células: o campo inicial inteiro.
export const WATER_CAN=24;
// Metade do campo adubado já acelera a safra; é o que vale a pena comprar.
export const fertilizerNeed=p=>p&&p.plantedAt!==null?Math.max(0,Math.ceil((p.seasonArea??p.area)*.5)-(p.fertilized??0)):0;
export const seedNeed=p=>p?.plantedAt===null?p.cover.replace(/[2.]/g,'').length:0;
export const CAREER_ORDERS=Object.freeze([
 {id:'flour2',item:'flour',name:'Trigo para a vila',quantity:24,bonus:96},
 {id:'corn1',item:'cornmeal',name:'Milho para o mercado',quantity:24,bonus:120},
 {id:'oil1',item:'oil',name:'Canola para a cooperativa',quantity:24,bonus:110}
]);
export const campSellable=(bags,state)=>state.flour+(state.goods?.cornmeal??0)+(state.goods?.oil??0)+Object.keys(CAMP_CHAINS).reduce((n,k)=>n+(k==='wheat'||state.tractor?bags[k]??0:0),0);
const count=(n,max)=>Number.isSafeInteger(n)&&n>=0&&n<=max?n:0;
// prices: mercado que varia (market-prices-001.js). Sem ele, ou antes do primeiro trator, vale o preço de tabela.
export function createCampaign(old,{prices=null}={}){
 let cash=count(old?.cash,1e12),flour=count(old?.flour,1e9),sold=count(old?.sold,1e9),owned=old?.tractor===true;
 let cornmeal=count(old?.goods?.cornmeal,1e9),oil=count(old?.goods?.oil,1e9);
 const seeds=Object.fromEntries(Object.keys(SEED_PRICES).map(k=>[k,count(old?.seeds?.[k],1e9)]));
 const fleet=Object.fromEntries(Object.keys(CAMP_FLEET).filter(id=>owned&&old?.fleet?.[id]===true).map(id=>[id,true]));
 let sprayer=owned&&old?.sprayer===true;
 const spreads=()=>!!(sprayer||fleet.medium||fleet.tracked||fleet.q4||fleet.boreal||fleet.brasa||fleet.plane);
 // Partida que já adubava de graça recebe dois tambores para seguir de onde parou.
 let fertilizer=old?.fertilizer===undefined&&spreads()?STARTER_FERTILIZER:count(old?.fertilizer,1e9);
 let water=old?.water===undefined?WATER_CAN:count(old.water,WATER_CAN);
 let combine=owned&&old?.combine===true;
 const basket=createBasket(old?.fish);
 const base=item=>Object.values(CAMP_CHAINS).find(r=>r.item===item)?.price??0;
 const worth=(item,n)=>!Number.isSafeInteger(n)||n<=0?0:owned&&prices?prices.quote(item,n):n*base(item);
 const contracts=Object.fromEntries(CAREER_ORDERS.filter(o=>['active','complete'].includes(old?.contracts?.[o.id])).map(o=>[o.id,old.contracts[o.id]]));
 let order=sold>0&&old?.order==='complete'?'complete':sold>0&&old?.order==='active'?'active':'available';
 return {
  state:()=>({cash,flour,sold,tractor:owned,order,combine,goods:{cornmeal,oil},seeds:{...seeds},...(spreads()||fertilizer?{fertilizer}:{}),fleet:{...fleet},...(sprayer?{sprayer}:{}),...(water<WATER_CAN?{water}:{}),...(basket.count()?{fish:basket.snapshot()}:{}),...Object.keys(contracts).length?{contracts:{...contracts}}:{}}),
  // Quanto o balcão paga agora por n unidades.
  worth,
  acceptOrder(){
   if(!sold||owned||order!=='available')return false;
   order='active';return true;
  },
  deliverOrder(){
   const proceeds=FIRST_ORDER_FLOUR*FLOUR_UNIT_PRICE+FIRST_ORDER_BONUS;
   if(order!=='active'||flour<FIRST_ORDER_FLOUR||cash+proceeds>1e12||sold+FIRST_ORDER_FLOUR>1e9)return 0;
   flour-=FIRST_ORDER_FLOUR;sold+=FIRST_ORDER_FLOUR;cash+=proceeds;order='complete';
   return proceeds;
  },
  // O balcão recebe o grão direto do campo e paga o mesmo que pelo produto já beneficiado:
  // grão e produto são somados, e o grão só sai do saco na hora da venda ou da entrega.
  process(farm,crop,limit=Infinity){
   if(!Object.hasOwn(CAMP_CHAINS,crop)||(crop!=='wheat'&&!owned))return 0;
   const n=Math.min(limit,farm.baggedCrops()[crop]??0),stock={wheat:flour,corn:cornmeal,canola:oil}[crop];
   if(!n||stock+n>1e9||!farm.takeBags(crop,n))return 0;
   if(crop==='wheat')flour+=n;else if(crop==='corn')cornmeal+=n;else oil+=n;
   return n;
  },
  available(farm,item){
   const crop=Object.keys(CAMP_CHAINS).find(k=>CAMP_CHAINS[k].item===item);
   return crop?this.productStock(item)+(crop==='wheat'||owned?farm.baggedCrops()[crop]??0:0):0;
  },
  // Completa com grão do saco o que falta para n unidades do produto.
  gather(farm,item,n=this.available(farm,item)){
   if(!Number.isSafeInteger(n)||n<=0||this.available(farm,item)<n)return false;
   const need=n-this.productStock(item);
   return need<=0||this.process(farm,Object.keys(CAMP_CHAINS).find(k=>CAMP_CHAINS[k].item===item),need)===need;
  },
  sellProduct(item){
   if(!base(item))return 0;
   const n={flour,cornmeal,oil}[item],proceeds=worth(item,n);
   if(!n||cash+proceeds>1e12||item==='flour'&&sold+n>1e9)return 0;
   if(item==='flour'){sold+=n;flour=0;}else if(item==='cornmeal')cornmeal=0;else oil=0;
   cash+=proceeds;prices?.sold(item,n);
   return proceeds;
  },
  sell(){return this.sellProduct('flour');},
  acceptContract(id){
   if(!owned||contracts[id]||!CAREER_ORDERS.some(o=>o.id===id))return false;
   contracts[id]='active';return true;
  },
  deliverContract(id){
   const o=CAREER_ORDERS.find(o=>o.id===id);
   if(!o||contracts[id]!=='active')return 0;
   const n={flour,cornmeal,oil}[o.item],paid=o.quantity*Object.values(CAMP_CHAINS).find(r=>r.item===o.item).price+o.bonus;
   if(n<o.quantity||cash+paid>1e12||o.item==='flour'&&sold+o.quantity>1e9)return 0;
   if(o.item==='flour'){flour-=o.quantity;sold+=o.quantity;}
   else if(o.item==='cornmeal')cornmeal-=o.quantity;else oil-=o.quantity;
   contracts[id]='complete';cash+=paid;return paid;
  },
  seedStock:k=>seeds[k]??0,
  takeSeeds(k,n){
   if(!Object.hasOwn(seeds,k)||!Number.isSafeInteger(n)||n<=0||seeds[k]<n)return false;
   seeds[k]-=n;return true;
  },
  receiveSeeds(k,n){
   if(!Object.hasOwn(seeds,k)||!Number.isSafeInteger(n)||n<=0||seeds[k]+n>1e9)return false;
   seeds[k]+=n;return true;
  },
  buySeeds(k,packs=1){
   if(!Object.hasOwn(SEED_PRICES,k)||k!=='wheat'&&!owned||!Number.isSafeInteger(packs)||packs<1||packs>100)return 0;
   const price=packs*SEED_PRICES[k];
   if(cash<price||!this.receiveSeeds(k,packs*SEED_PACK))return 0;
   cash-=price;return price;
  },
  spreads,
  fertilizerStock:()=>fertilizer,
  takeFertilizer(n){
   if(!Number.isSafeInteger(n)||n<=0||fertilizer<n)return false;
   fertilizer-=n;return true;
  },
  buyFertilizer(packs=1){
   if(!spreads()||!Number.isSafeInteger(packs)||packs<1||packs>100)return 0;
   const price=packs*FERTILIZER_PRICE,n=packs*FERTILIZER_PACK;
   if(cash<price||fertilizer+n>1e9)return 0;
   cash-=price;fertilizer+=n;return price;
  },
  // Cesto de peixes: o valor é o do dia da pesca e o mercado paga tudo de uma vez.
  basket:()=>({count:basket.count(),value:basket.value(),rows:basket.rows()}),
  keepFish:fish=>basket.add(fish),
  sellFish(){
   const n=basket.value();if(!n||cash+n>1e12)return 0;
   cash+=n;basket.clear();return n;
  },
  fishFor:(id,kg)=>basket.fits(id,kg),
  takeFish:(id,kg)=>basket.take(id,kg),
  waterStock:()=>water,
  takeWater(n){
   if(!Number.isSafeInteger(n)||n<=0||water<n)return false;
   water-=n;return true;
  },
  fillWater(){const need=WATER_CAN-water;water=WATER_CAN;return need;},
  // Ajuda da cooperativa: só para quem ficou sem nada a vender, colher ou semear.
  seedAid(farm,p,give=false){
   const crop=p?.crop??'wheat',need=p?seedNeed(p):SEED_PACK,bags=farm.baggedCrops();
   if(!need||seeds[crop]>=need||cash>=SEED_PRICES[crop]||flour+cornmeal+oil>0||Object.values(bags).some(n=>n>0)||
    farm.list().some(q=>q.plantedAt!==null||q.stock||q.tank))return null;
   if(give)this.receiveSeeds(crop,SEED_PACK);
   return crop;
  },
  owns:id=>fleet[id]===true,
  // Implemento avulso ou mais uma unidade de um veículo que já é do jogador.
  buyMore(price,park){
   if(!owned||!Number.isSafeInteger(price)||price<=0||cash<price||!park())return false;
   cash-=price;return true;
  },
  // Venda de uma unidade: remove() tira a máquina do mundo; id só quando era a última daquele modelo.
  sellUsed(price,remove,id=null){
   if(!owned||!Number.isSafeInteger(price)||price<=0||cash+price>1e12||id&&!(id==='combine'?combine:fleet[id])||!remove())return 0;
   if(id==='combine')combine=false;else if(id)delete fleet[id];
   cash+=price;return price;
  },
  gotSprayer(){sprayer=true;},
  buyVehicle(id,park){
   if(!Object.hasOwn(CAMP_FLEET,id)||!owned||fleet[id]||cash<CAMP_FLEET[id].price||!park())return false;
   cash-=CAMP_FLEET[id].price;fleet[id]=true;return true;
  },
  productStock:k=>({flour,cornmeal,oil})[k]??0,
  takeProduct(k,n){
   if(!Number.isSafeInteger(n)||n<=0||n>({flour,cornmeal,oil})[k]||!['flour','cornmeal','oil'].includes(k))return false;
   if(k==='flour')flour-=n;else if(k==='cornmeal')cornmeal-=n;else oil-=n;return true;
  },
  receiveProduct(k,n){
   if(!Number.isSafeInteger(n)||n<=0||!['flour','cornmeal','oil'].includes(k)||({flour,cornmeal,oil})[k]+n>1e9)return false;
   if(k==='flour')flour+=n;else if(k==='cornmeal')cornmeal+=n;else oil+=n;return true;
  },
  flourStock:()=>flour,
  loadFlour(n){
   if(!Number.isSafeInteger(n)||n<=0||n>flour)return false;
   flour-=n;return true;
  },
  receiveTruckFlour(n){
   const paid=worth('flour',n);
   if(!paid||cash+paid>1e12||sold+n>1e9)return 0;
   sold+=n;cash+=paid;prices?.sold('flour',n);return paid;
  },
  spendCash(n){
   if(!Number.isSafeInteger(n)||n<=0||cash<n)return false;
   cash-=n;return true;
  },
  receiveBonus(n){
   if(!Number.isSafeInteger(n)||n<=0||cash+n>1e12)return 0;
   cash+=n;return n;
  },
  receiveTruckGoods(k,n){
   if(k==='flour')return this.receiveTruckFlour(n);
   const paid=base(k)?worth(k,n):0;
   if(!paid||cash+paid>1e12)return 0;
   cash+=paid;prices?.sold(k,n);return paid;
  },
  buyCombine(park){
   if(!owned||combine||cash<FIRST_COMBINE_PRICE||!park())return false;
   cash-=FIRST_COMBINE_PRICE;combine=true;return true;
  },
  buy(park){
   if(owned||cash<FIRST_TRACTOR_PRICE||!park())return false;
   cash-=FIRST_TRACTOR_PRICE;owned=true;return true;
  }
 };
}
export function handJob(farm,p){
 if(!p)return null;
 if(p.plantedAt!==null)return farm.stage(p)==='ripe'?'harvest':null;
 return p.cover.includes('0')?'plow':'seed';
}
// Read the next real action from the save, not from a counter the player can skip.
// byHand: a ferramenta manual está em uso; a colheita começada vai até o fim.
export function campaignLesson(farm,p,state,{byHand=false,offerSeen=false}={}){
 const bags=farm.baggedCrops(),wheat=bags.wheat??0,work=handJob(farm,p);
 if(state.order==='active'&&state.flour+wheat>=FIRST_ORDER_FLOUR)return 'deliver';
 if(!state.tractor&&state.cash>=FIRST_TRACTOR_PRICE)return 'buy';
 if(!state.tractor&&state.sold&&state.order==='available'&&!offerSeen)return 'offer';
 if(p&&state.tractor&&!state.combine&&state.cash>=FIRST_COMBINE_PRICE)return 'buyCombine';
 if(state.combine&&p?.stock)return 'collect';
 if(state.combine&&p?.tank)return 'driveCombine';
 if(work==='harvest'&&(byHand||!state.combine||!state.sold||state.order==='active'&&state.flour+wheat<FIRST_ORDER_FLOUR))return 'harvest';
 if(campSellable(bags,state)-(state.order==='active'?state.flour+wheat:0)>0)return 'sell';
 if(state.seeds&&(work==='seed'||work==='plow'&&!byHand&&!p.cover.includes('1'))){
  const have=state.seeds[p.crop]??0;
  // Antes de arar, já manda buscar o que falta; no meio do serviço, só quando acaba.
  if(!have||work==='plow'&&have<seedNeed(p)&&state.cash>=SEED_PRICES[p.crop])return 'seeds';
 }
 if(work)return work==='harvest'&&state.combine?'driveCombine':work;
 // Regar é opcional e cabe no tempo de crescimento; a chuva também resolve.
 // O que o aspersor alcança não pede regador.
 if(p&&farm.dryByHand?.(p))return state.water===0?'well':'water';
 return p?'grow':'createField';
}
// Locate a mill and cooperative desk off the field, on the same walkable patch.
export function campaignSites(spawn,field,walkable,clear){
 const key=(x,z)=>x+','+z,visit=new Set([key(spawn.x,spawn.z)]),queue=[spawn];
 for(let i=0;i<queue.length;i++){
  const q=queue[i];
  for(const [dx,dz] of [[1,0],[-1,0],[0,1],[0,-1]]){
   const x=q.x+dx,z=q.z+dz,k=key(x,z);
   if(Math.hypot(x-spawn.x,z-spawn.z)>24||visit.has(k)||!walkable(x,z))continue;
   visit.add(k);queue.push({x,z});
  }
 }
 const points=queue.filter(({x,z})=>clear(x,z)&&[
  [x-1,z],[x+1,z],[x,z-1],[x,z+1]
 ].every(([a,b])=>visit.has(key(a,b))));
 const south={x:field.x+(field.width-1)*.5,z:field.z+field.depth+1};
 const distance=(a,b)=>Math.hypot(a.x-b.x,a.z-b.z);
 const mill=points.filter(p=>distance(p,south)>1.6).sort((a,b)=>distance(a,south)-distance(b,south))[0];
 const shop=mill&&points.filter(p=>distance(p,spawn)>7&&distance(p,mill)>7)
  .sort((a,b)=>Math.abs(distance(a,spawn)-10)-Math.abs(distance(b,spawn)-10))[0];
 const market=shop&&points.filter(p=>distance(p,spawn)>4&&distance(p,mill)>4.5&&distance(p,shop)>5)
  .sort((a,b)=>Math.abs(distance(a,spawn)-7)-Math.abs(distance(b,spawn)-7))[0];
 return mill&&shop&&market?{mill,shop,market}:null;
}
