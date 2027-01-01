// Contas da fazenda na Carreira: uma cobrança leve de tempos em tempos, pelo que o jogador tem.
// Parâmetros de balanceamento juntos aqui.
export const UPKEEP=Object.freeze({
 period:3000,   // tiques de jogo ativo entre contas (20 min)
 house:10,      // luz e água da cabana
 machine:.03,   // parte do preço de cada máquina e implemento
 cell:.25,      // por célula de campo demarcado
 sprinkler:1,   // por aspersor
 reserve:100,   // a cobrança nunca deixa o jogador com menos que isto: sobra para semear de novo
 debt:2         // atraso máximo, em contas: parar de jogar bem não vira bola de neve
});
const natural=n=>Number.isSafeInteger(n)&&n>=0;
export const machineUpkeep=price=>Math.max(1,Math.round(price*UPKEEP.machine));
// machines: [{name,price,count}] → linhas da conta e total.
export function farmBill({machines=[],cells=0,sprinklers=0}={}){
 const rows=[{name:'Luz e água da cabana',cost:UPKEEP.house}];
 if(cells>0)rows.push({name:'Cuidado dos campos · '+cells+' células',cost:Math.max(1,Math.round(cells*UPKEEP.cell))});
 if(sprinklers>0)rows.push({name:'Água dos aspersores · '+sprinklers,cost:sprinklers*UPKEEP.sprinkler});
 for(const m of machines)if(m.count>0)rows.push({name:m.name+(m.count>1?' · '+m.count:''),cost:machineUpkeep(m.price)*m.count});
 return {rows,total:rows.reduce((n,r)=>n+r.cost,0)};
}
// wallet: {cash(),spend(n)}; bill(): conta de agora.
export function createUpkeep({wallet,bill},old){
 let left=natural(old?.left)&&old.left>0&&old.left<=UPKEEP.period?old.left:UPKEEP.period,debt=natural(old?.debt)?Math.min(old.debt,1e7):0,paid=natural(old?.paid)?old.paid:0;
 // Paga o atraso só com o que passa da reserva.
 function settle(){
  const n=Math.min(debt,Math.max(0,Math.floor(wallet.cash()-UPKEEP.reserve)));
  if(!n||!wallet.spend(n))return 0;
  debt-=n;return n;
 }
 return {
  get left(){return left;},get debt(){return debt;},get bills(){return paid;},
  seconds:()=>Math.ceil(left*.4),settle,
  tick(){
   if(--left>0)return null;
   left=UPKEEP.period;paid++;
   const {total}=bill(),before=debt;debt=Math.max(before,Math.min(before+total,total*UPKEEP.debt));
   const due=debt,got=settle();return {total,before,due,paid:got,debt};
  },
  snapshot:()=>({version:1,left,debt,paid})
 };
}
