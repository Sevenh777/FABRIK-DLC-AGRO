// Mural de pedidos da Carreira: cartões que se renovam, prazo, bônus e confiança.
// A mercadoria é paga pelo preço combinado a cada entrega; o bônus vem ao completar.
export const BOARD=Object.freeze({
 slots:4,active:3,
 stay:2250,      // tiques que um cartão fica no mural (15 min)
 spread:450,     // cada vizinho fica 3 min a mais: o mural nunca esvazia de uma vez
 refill:300,     // tiques até chegar outro no lugar (2 min)
 levels:Object.freeze([0,3,8,16,28]),
 names:Object.freeze(['Novo na região','Conhecido','De confiança','Parceiro','Braço direito']),
 sizes:Object.freeze([[16,32],[24,64],[48,128],[80,224],[144,400]]),
 rate:Object.freeze([.25,.30,.35,.40,.45]),
 rush:.20        // bônus extra do pedido urgente
});
const TICK=.4;
export const CLIENTS=Object.freeze({
 flour:[['Padaria da vila','Pão para a festa de sábado.'],['Cooperativa','Completar a carga do trem.'],['Escola rural','Merenda do mês.']],
 cornmeal:[['Granja do Nico','As galinhas não esperam.'],['Cooperativa','Silagem para a seca.'],['Festa da vila','Pamonha e curau para todo mundo.']],
 oil:[['Prensa da serra','A prensa está parada.'],['Cooperativa','Óleo para a região toda.'],['Mercearia','A prateleira ficou vazia.']],
 fish:[['Restaurante do rio','Prato do fim de semana.'],['Mercearia','Peixe fresco para a freguesia.']]
});
// Peixe pedido por espécie e peso mínimo, com o bônus sobre o valor do próprio peixe.
const CATCH=Object.freeze([
 {fish:'tilapia',kg:1,bonus:22},{fish:'traira',kg:1.2,bonus:26},{fish:'tucunare',kg:2,bonus:42},
 {fish:'dourado',kg:3.5,bonus:60},{fish:'pintado',kg:6,bonus:90}
]);
const natural=n=>Number.isSafeInteger(n)&&n>=0;
const mix=(n,k)=>{n=Math.imul(n^k*0x9e3779b1^(n>>>15),0x2c1b3c6d);n=Math.imul(n^(n>>>12),0x297a2d39);return ((n^(n>>>15))>>>0)/4294967296;};
const stayOf=q=>BOARD.stay+q.n%BOARD.slots*BOARD.spread;
export const levelOf=trust=>BOARD.levels.reduce((n,v,i)=>trust>=v?i:n,0);
// O mesmo número e nível dão sempre o mesmo pedido: recarregar não sorteia de novo.
export function orderCard(n,level,price){
 const r=k=>mix(n+1,k),pick=(list,k)=>list[Math.floor(r(k)*list.length)];
 if(n%4===3&&r(1)<.75){
  const c=CATCH[Math.min(CATCH.length-1,Math.floor(r(2)*(2+level)))],[who,why]=pick(CLIENTS.fish,3);
  return {n,level,kind:'fish',item:c.fish,kg:c.kg,quantity:1,unit:0,bonus:c.bonus,ticks:Math.round(1500/TICK),who,why,rush:false};
 }
 const item=['flour','cornmeal','oil'][(n-Math.floor(n/4))%3],[lo,hi]=BOARD.sizes[level],rush=level>0&&r(4)<.22;
 const quantity=Math.round((lo+(hi-lo)*r(5))*(rush?.6:1)/8)*8,[who,why]=pick(CLIENTS[item],3),unit=price(item);
 // Prazo comum cabe uma safra inteira; o urgente pede grão já guardado.
 const seconds=rush?300+quantity:960+quantity*3;
 return {n,level,kind:'crop',item,quantity,unit,bonus:Math.max(10,Math.round(quantity*unit*(BOARD.rate[level]+(rush?BOARD.rush:0))/5)*5),ticks:Math.round(seconds/TICK),who,why,rush};
}
export function createOrderBoard({clock,price},old){
 let next=0,trust=0,done=0,slots=[],active=[];
 const card=q=>orderCard(q.n,q.level,price);
 const good=q=>q&&natural(q.n)&&natural(q.level)&&q.level<BOARD.levels.length;
 if(old?.version===1){
  if(natural(old.next))next=old.next;if(natural(old.trust))trust=Math.min(old.trust,9999);if(natural(old.done))done=old.done;
  const seen=new Set();
  if(Array.isArray(old.active))for(const q of old.active.slice(0,BOARD.active)){
   if(!good(q)||q.n>=next||seen.has(q.n)||!natural(q.delivered)||!natural(q.due))continue;
   const c=card(q);if(q.delivered>=c.quantity)continue;
   seen.add(q.n);active.push({n:q.n,level:q.level,delivered:q.delivered,due:Math.min(q.due,clock()+c.ticks)});
  }
  if(Array.isArray(old.slots))slots=old.slots.slice(0,BOARD.slots).map(q=>good(q)&&q.n<next&&!seen.has(q.n)&&natural(q.from)&&seen.add(q.n)?{n:q.n,level:q.level,from:Math.min(q.from,clock()+BOARD.refill)}:null);
 }
 const level=()=>levelOf(trust);
 const fresh=from=>({n:next++,level:level(),from});
 for(let i=0;i<BOARD.slots;i++)slots[i]??=fresh(clock());
 const on=q=>clock()>=q.from;
 const view=a=>({...card(a),delivered:a.delivered,left:Math.max(0,a.due-clock()),seconds:Math.ceil(Math.max(0,a.due-clock())*TICK)});
 // Entrega parte do que um pedido aceito espera; devolve quanto coube e o que pagar.
 function give(a,n){
  const c=card(a),take=Math.min(n,c.quantity-a.delivered);a.delivered+=take;
  const complete=a.delivered===c.quantity;let up=false;
  if(complete){active=active.filter(q=>q!==a);done++;const was=level();trust+=1+(c.rush?1:0);up=level()>was;}
  return {card:c,taken:take,paid:take*c.unit+(complete?c.bonus:0),done:complete,up};
 }
 return {
  get trust(){return trust;},get level(){return level();},get done(){return done;},
  get levelName(){return BOARD.names[level()];},
  get toNext(){const v=BOARD.levels[level()+1];return v===undefined?0:v-trust;},
  // Cartões pregados agora, um por lugar; null enquanto o próximo não chega.
  cards:()=>slots.map(q=>on(q)?{...card(q),leaves:Math.max(0,q.from+stayOf(q)-clock())}:null),
  active:()=>active.map(view),
  wants:item=>active.map(view).filter(c=>c.kind==='crop'&&c.item===item).reduce((n,c)=>n+c.quantity-c.delivered,0),
  accept(n){
   const i=slots.findIndex(q=>q.n===n&&on(q));if(i<0||active.length>=BOARD.active)return false;
   const q=slots[i];active.push({n:q.n,level:q.level,delivered:0,due:clock()+card(q).ticks});
   slots[i]=fresh(clock()+BOARD.refill);return true;
  },
  // Desistir ou perder o prazo custa um ponto de confiança, sem multa em dinheiro.
  drop(n){const a=active.find(q=>q.n===n);if(!a)return false;active=active.filter(q=>q!==a);trust=Math.max(0,trust-1);return true;},
  deliver(n,quantity){
   const a=active.find(q=>q.n===n);if(!a||!natural(quantity)||!quantity||a.due<=clock())return null;
   return give(a,quantity);
  },
  // Carga do caminhão: atende primeiro o pedido que vence antes.
  unload(item,quantity){
   const out=[];let left=quantity;
   for(const a of active.filter(q=>card(q).kind==='crop'&&card(q).item===item&&q.due>clock()).sort((a,b)=>a.due-b.due)){if(!left)break;const r=give(a,left);left-=r.taken;out.push(r);}
   return {left,out};
  },
  // Troca cartões velhos e devolve os pedidos que venceram.
  tick(){
   const late=active.filter(a=>a.due<=clock()).map(view);
   if(late.length){active=active.filter(a=>a.due>clock());trust=Math.max(0,trust-late.length);}
   let changed=false;slots=slots.map(q=>clock()>=q.from+stayOf(q)?(changed=true,fresh(clock()+BOARD.refill)):q);
   return {late,changed};
  },
  snapshot:()=>({version:1,next,trust,done,slots:slots.map(q=>({...q})),active:active.map(q=>({...q}))})
 };
}
