// Preço da Carreira: cai conforme o jogador vende muito de um grão, sobe um pouco nos outros e volta com o tempo.
// Parâmetros de balanceamento juntos aqui.
export const PRICES=Object.freeze({
 drop:.35/400,   // queda por unidade vendida: 400 de uma vez derrubam 35%
 floor:.6,ceil:1.25,
 lift:.25,       // parte da queda que vira alta nos outros grãos
 half:1800,      // tiques para o preço recuperar metade (12 min de jogo)
 sway:.10,period:3000 // oscilação lenta do mercado: ±10%, um ciclo a cada 20 min
});
export const PRICE_ITEMS=Object.freeze(['flour','cornmeal','oil']);
const MAX_GLUT=.55,MIN_GLUT=-.2;
export function createMarketPrices({clock,base},old){
 const glut={},ok=n=>Number.isFinite(n)&&n>=MIN_GLUT&&n<=MAX_GLUT;
 let at=Number.isSafeInteger(old?.at)&&old.at>=0?Math.min(old.at,clock()):clock();
 for(const k of PRICE_ITEMS)glut[k]=ok(old?.glut?.[k])?old.glut[k]:0;
 function settle(){
  const t=clock(),n=t-at;at=t;if(n<=0)return;
  const f=.5**(n/PRICES.half);for(const k of PRICE_ITEMS)glut[k]=Math.abs(glut[k])<1e-4?0:glut[k]*f;
 }
 const wave=k=>PRICES.sway*Math.sin(2*Math.PI*(clock()/PRICES.period+PRICE_ITEMS.indexOf(k)/3));
 const clamp=f=>Math.max(PRICES.floor,Math.min(PRICES.ceil,f));
 const factor=k=>{settle();return clamp(1+wave(k)-glut[k]);};
 // Cada unidade baixa um pouco o preço da seguinte: a soma é a área sob a rampa, com piso e teto.
 function quote(k,n){
  if(!PRICE_ITEMS.includes(k)||!Number.isSafeInteger(n)||n<=0)return 0;
  settle();const top=1+wave(k)-glut[k],d=PRICES.drop,{floor,ceil}=PRICES;
  const a=Math.min(n,Math.max(0,(top-ceil)/d)),b=Math.min(n,Math.max(a,(top-floor)/d));
  const sum=a*ceil+(b-a)*(top-d*(a+b)/2)+(n-b)*floor;
  return Math.max(1,Math.round(base(k)*sum));
 }
 return {factor,quote,
  price:k=>Math.round(base(k)*factor(k)*10)/10,
  // Sobe, cai ou está normal, para a seta do quadro.
  trend:k=>{const f=factor(k);return f>=1.06?1:f<=.94?-1:0;},
  sold(k,n){
   if(!PRICE_ITEMS.includes(k)||!Number.isSafeInteger(n)||n<=0)return;
   settle();const was=glut[k];glut[k]=Math.min(MAX_GLUT,was+n*PRICES.drop);
   for(const q of PRICE_ITEMS)if(q!==k)glut[q]=Math.max(MIN_GLUT,glut[q]-(glut[k]-was)*PRICES.lift);
  },
  snapshot(){settle();return {version:1,at,glut:Object.fromEntries(PRICE_ITEMS.map(k=>[k,+glut[k].toFixed(5)]))};}
 };
}
