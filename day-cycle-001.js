// Relógio do dia e cores de cada hora. Regras puras, sem Three.js.
// O dia só muda luz, céu e ambiente: crescimento, contas e pedidos continuam no tempo de jogo de sempre.
export const DAY=Object.freeze({
 dawn:6,dusk:18,     // horas em que o sol nasce e se põe
 light:15*60,        // segundos reais do nascer ao pôr do sol
 dark:7*60,          // segundos reais da noite
 start:8,            // hora de uma partida nova ou de um save antigo
 wake:6.4,           // hora em que o jogador acorda
 bedtime:18.5        // a partir daqui a cama pode ser usada
});
const mod=(n,m)=>((n%m)+m)%m,clamp=(n,a=0,b=1)=>Math.max(a,Math.min(b,n)),smooth=(a,b,n)=>{const k=clamp((n-a)/(b-a));return k*k*(3-2*k);};
export const isDaylight=h=>h>=DAY.dawn&&h<DAY.dusk;
// Horas por segundo real naquele momento do dia.
export const pace=h=>isDaylight(h)?(DAY.dusk-DAY.dawn)/DAY.light:(24-DAY.dusk+DAY.dawn)/DAY.dark;
const validHour=h=>Number.isFinite(h)&&h>=0&&h<24,natural=n=>Number.isSafeInteger(n)&&n>=0;
export function createDayClock(old){
 let hour=validHour(old?.hour)?old.hour:DAY.start,nights=natural(old?.nights)?Math.min(old.nights,1e6):0;
 const advance=(a,b)=>{if(a<DAY.dawn&&b>=DAY.dawn)nights++;};
 return {
  get hour(){return hour;},get nights(){return nights;},
  tick(dt){
   let left=Number.isFinite(dt)?clamp(dt,0,60):0;
   while(left>0){
    // Para exatamente na virada entre noite e dia, onde o passo do relógio muda.
    const rate=pace(hour),edge=isDaylight(hour)?DAY.dusk:hour<DAY.dawn?DAY.dawn:24,step=Math.min(left,(edge-hour)/rate);
    let next=left>=(edge-hour)/rate?edge:hour+step*rate;advance(hour,next);hour=next>=24?0:next;left-=Math.max(step,1e-9);
   }
   return hour;
  },
  get canSleep(){return hour>=DAY.bedtime||hour<DAY.wake-1;},
  sleep(){if(!(hour>=DAY.bedtime||hour<DAY.wake-1))return false;nights++;hour=DAY.wake;return true;},
  // Acordar no meio da noite: a mesma noite continua.
  stir(h){if(!validHour(h)||h>=DAY.dawn)return false;hour=h;return true;},
  snapshot:()=>({hour:Math.round(hour*1000)/1000%24,nights})
 };
}
export const clockText=h=>{const m=Math.floor(mod(h,24)*6)*10;return String(Math.floor(m/60)).padStart(2,'0')+':'+String(m%60).padStart(2,'0');};
export const nightness=h=>h>=12?smooth(18.1,19.3,h):1-smooth(4.7,5.9,h);
// hora, luz direta [cor, força], céu [zênite, horizonte], ambiente [céu, chão, força],
// clássico [tinta do fundo, sol, ambiente]. O meio do dia é a aparência de sempre.
const KEYS=[
 [0,   0x9db9f2,1.15, 0x0d1a38,0x294069, 0x8aa4d8,0x323c48,1.45,0x2c4068,.34,.56],
 [4.6, 0x9db9f2,1.12, 0x0e1c3a,0x2c446f, 0x8aa4d8,0x323c48,1.45,0x2f446e,.33,.56],
 [5.4, 0xc4a8c8,0,   0x2b4478,0x8a7c98, 0x9da6cc,0x4a4644,1.15,0x8288a8,0,.72],
 [6.0, 0xffa268,1.9, 0x4a74b4,0xf2b48c, 0xc9c6dc,0x6f5d49,1.25,0xdcc4b8,.62,.92],
 [7.2, 0xffcf98,3.1, 0x4f84c2,0xefd8ba, 0xd2dcee,0x71684a,1.10,0xfbeee0,.92,.97],
 [9.5, 0xffeccc,3.45,0x3678bf,0xcbdde6, 0xd6e2ee,0x6f7050,.98, 0xffffff,1,1],
 [15,  0xfff0d6,3.5, 0x2f74bf,0xc3dae8, 0xd6e2ee,0x6f7050,.95, 0xffffff,1,1],
 [16.6,0xffc98a,3.6, 0x3f70b0,0xe9cda6, 0xdad8e4,0x77654a,1.10,0xfff0dc,1,1],
 [17.8,0xff9a55,3.0, 0x4a649c,0xf6a870, 0xd6c2d0,0x755a46,1.22,0xf7c9a0,.86,.95],
 [18.5,0xc07a78,0,   0x2c3f74,0xa87080, 0xaa9fc4,0x50454a,1.3,0x94809c,0,.74],
 [19.4,0x9db9f2,1.05, 0x111f42,0x314672, 0x8ca6d8,0x343e4a,1.42,0x33497a,.32,.57],
 [24,  0x9db9f2,1.15, 0x0d1a38,0x294069, 0x8aa4d8,0x323c48,1.45,0x2c4068,.34,.56]
];
const COLORS=[1,3,4,5,6,8];
const blend=(a,b,k)=>{let c=0;for(const s of [16,8,0])c|=Math.round((a>>s&255)+((b>>s&255)-(a>>s&255))*k)<<s;return c;};
// O astro percorre o céu de um lado ao outro: sol de dia, lua à noite. A troca acontece com a luz zerada.
export function skyArc(h){
 const moon=h>=18.5||h<5.4,p=moon?mod(h-18.5,24)/10.9:(h-5.4)/13.1,azimuth=(-28+232*p)*Math.PI/180,top=moon?50:60,height=Math.max(7,Math.sin(Math.PI*p)*top)*Math.PI/180;
 return {moon,x:Math.cos(azimuth)*Math.cos(height),y:Math.sin(height),z:Math.sin(azimuth)*Math.cos(height)};
}
export function dayLook(h){
 h=mod(h,24);let i=0;while(h>=KEYS[i+1][0])i++;
 const a=KEYS[i],b=KEYS[i+1],k=(h-a[0])/(b[0]-a[0]),v=a.map((n,j)=>COLORS.includes(j)?blend(n,b[j],k):n+(b[j]-n)*k);
 const night=nightness(h);return {hour:h,night,lumen:1-.93*night,arc:skyArc(h),sun:v[1],power:v[2],zenith:v[3],horizon:v[4],sky:v[5],ground:v[6],fill:v[7],tint:v[8],sunMul:v[9],hemiMul:v[10]};
}
