// Pesca: peixes, lugar do arremesso e as fases até o peixe sair da água. Sem desenho e sem interface.
// kg: menor e maior. meters: comprimento do menor e do maior. fight: força, de 0 a 1. river e lake: chance em cada água.
// Preços por quilo provisórios.
export const FISH=Object.freeze({
 lambari:{name:'Lambari',kg:[.05,.15],meters:[.14,.20],perKg:20,fight:.05,river:34,lake:26},
 tilapia:{name:'Tilápia',kg:[.5,2],meters:[.24,.40],perKg:4,fight:.30,river:0,lake:36},
 traira:{name:'Traíra',kg:[.6,2.5],meters:[.30,.50],perKg:4,fight:.45,river:34,lake:20},
 tucunare:{name:'Tucunaré',kg:[1,4.5],meters:[.36,.62],perKg:5,fight:.65,river:0,lake:18},
 dourado:{name:'Dourado',kg:[2,8],meters:[.45,.80],perKg:4,fight:.80,river:22,lake:0},
 pintado:{name:'Pintado',kg:[4,16],meters:[.70,1.15],perKg:3,fight:1,river:10,lake:0}
});
export const FISHING=Object.freeze({
 near:2.5,reach:4.4,depth:.18, // água a até 2,5 células; boia a até 4,4; fundura mínima
 release:.66,land:1.2,cast:1.5, // a linha sai da vara, a boia cai e o arremesso termina, em segundos
 wait:[3.5,8.5],bite:1.5,hook:.35,lost:1.5,show:3.2
});
export const fishValue=(id,kg)=>Math.max(1,Math.round(FISH[id].perKg*kg));

// Onde a boia cai: de preferência para onde a pessoa olha. depth(x,z) é a fundura; solid(x,z), o que barra a linha.
export function castSpot({x,z,yaw},depth,solid=()=>false){
 const wet=(a,b)=>depth(a,b)>=FISHING.depth,open=(a,b)=>wet(a,b)&&wet(a+.3,b)&&wet(a-.3,b)&&wet(a,b+.3)&&wet(a,b-.3);
 for(const o of [0,.3,-.3,.6,-.6,1,-1,1.5,-1.5,2,-2,2.6,-2.6,Math.PI]){
  const s=Math.sin(yaw+o),c=-Math.cos(yaw+o);let first=0,best=0;
  for(let d=.6;d<=FISHING.reach+.01;d+=.2){
   const a=x+s*d,b=z+c*d;if(solid(a,b))break;
   if(!first){if(d>FISHING.near)break;if(wet(a,b))first=d;}
   if(first&&d>=1.3&&open(a,b)&&(!best||d<=Math.max(3.2,first+.8)))best=d;
  }
  if(best){
   return {x:x+s*best,z:z+c*best,distance:best,turn:o};
  }
 }
 return null;
}
// Rio ou lago: segue a água a partir da boia. Se ela passa de 24 células, é rio; se fecha antes, é lago.
// Mais caro que castSpot: chamar só ao lançar.
export function waterKind({x,z},depth,{step=1,far=24}={}){
 const seen=new Set(['0,0']),list=[[0,0]];
 for(let n=0;n<list.length&&n<3000;n++){
  const [i,j]=list[n];if(Math.hypot(i,j)*step>far)return 'river';
  for(const [a,b] of [[i+1,j],[i-1,j],[i,j+1],[i,j-1],[i+1,j+1],[i-1,j-1],[i+1,j-1],[i-1,j+1]]){const k=a+','+b;if(!seen.has(k)){seen.add(k);if(depth(x+a*step,z+b*step)>.01)list.push([a,b]);}}
 }
 return 'lake';
}
export function pickFish(water,random=Math.random){
 const list=Object.entries(FISH).filter(([,f])=>f[water]>0);let r=random()*list.reduce((n,[,f])=>n+f[water],0);
 const [id,f]=list.find(([,f])=>(r-=f[water])<0)??list.at(-1);
 // Os grandes são mais raros que os pequenos.
 const size=random()**1.8,kg=+(f.kg[0]+(f.kg[1]-f.kg[0])*size).toFixed(f.kg[1]<1?2:1);
 return {id,name:f.name,kg,meters:f.meters[0]+(f.meters[1]-f.meters[0])*Math.cbrt(size),fight:f.fight*(.8+.2*size),value:fishValue(id,kg)};
}

// Fases: idle → cast → wait → bite → hook → reel → catch → idle; erro em qualquer uma leva a lost.
export function createFishing({random=Math.random}={}){
 const s={phase:'idle',t:0,spot:null,fish:null,tension:0,progress:0,surge:false,dip:0,why:'',hold:false};
 let bite=0,nibbles=[],turn=0,slack=0;const events=[];
 const go=(phase,why='')=>{s.phase=phase;s.t=0;s.why=why;};
 const lose=why=>{go('lost',why);s.hold=false;events.push(why);};
 return {state:s,
  get active(){return s.phase!=='idle';},
  cast(spot){
   if(s.phase!=='idle'||!spot)return false;
   s.spot=spot;s.fish=null;s.tension=s.progress=s.dip=0;s.surge=s.hold=false;go('cast');return true;
  },
  // Um toque no botão. Cedo demais espanta o peixe.
  tap(){
   if(s.phase==='bite'){s.fish=pickFish(s.spot.water,random);go('hook');events.push('hook');return true;}
   if(s.phase==='wait'){lose('early');return true;}
   return false;
  },
  hold(on){s.hold=!!on;},
  stop(){const caught=s.phase==='catch'?s.fish:null;go('idle');s.spot=null;s.hold=false;s.dip=0;return caught;},
  update(dt){
   events.length=0;if(s.phase==='idle')return events;
   const before=s.t;s.t+=dt;
   if(s.phase==='cast'){
    if(before<FISHING.land&&s.t>=FISHING.land)events.push('plop');
    if(s.t>=FISHING.cast){
     const [a,b]=FISHING.wait;bite=a+(b-a)*random();
     // Beliscadas: a boia treme de leve antes de afundar de verdade.
     nibbles=Array.from({length:Math.floor(random()*3)},()=>1+random()*(bite-2)).sort((p,q)=>p-q);go('wait');
    }
   }else if(s.phase==='wait'){
    const n=nibbles.find(n=>s.t>=n&&s.t<n+.3);s.dip=n===undefined?0:.35*Math.sin((s.t-n)/.3*Math.PI);
    if(n!==undefined&&before<n)events.push('nibble');
    if(s.t>=bite){go('bite');events.push('bite');}
   }else if(s.phase==='bite'){
    s.dip=Math.min(1,s.t/.12);if(s.t>=FISHING.bite)lose('late');
   }else if(s.phase==='hook'){
    if(s.t>=FISHING.hook){go('reel');s.tension=.25;s.progress=.12;turn=1+random();slack=0;s.surge=false;}
   }else if(s.phase==='reel'){
    const f=s.fish.fight;turn-=dt;
    if(turn<=0){s.surge=!s.surge;turn=s.surge?.6+random()*.5+.4*f:1.1+random()*1.1;if(s.surge)events.push('surge');}
    if(s.hold){
     s.tension+=dt*(s.surge?.30+.75*f:.06+.10*f);s.progress+=dt*(s.surge?.10:.36-.17*f);slack=0;
    }else{s.tension-=dt*.9;s.progress-=dt*(s.surge?.05+.10*f:.03);slack+=dt;}
    s.tension=Math.max(0,s.tension);s.progress=Math.max(0,s.progress);
    if(s.progress>=1){go('catch');s.hold=false;events.push('catch');}
    else if(s.tension>=1)lose('snap');
    else if(slack>5)lose('away');
   }else if(s.phase==='lost'){if(s.t>=FISHING.lost){go('idle');events.push('done');}}
   else if(s.phase==='catch'&&s.t>=FISHING.show)events.push('keep');
   return events;
  }};
}

// Cesto da Carreira: por peixe, quantos, quanto valem e, quando se sabe, [peso, valor] de cada um. Opcional no save.
export function createBasket(old){
 const ok=n=>Number.isSafeInteger(n)&&n>0&&n<=1e9,held={};
 for(const id of Object.keys(FISH)){const q=old?.[id];if(!Array.isArray(q)||!ok(q[0])||!ok(q[1]))continue;
  held[id]=[q[0],q[1],[]];
  // A lista só vale se couber no total: cesto antigo não tem o peso de cada peixe.
  const each=Array.isArray(q[2])?q[2].filter(f=>Array.isArray(f)&&Number.isFinite(f[0])&&f[0]>0&&ok(f[1])).map(([kg,v])=>[kg,v]):[];
  if(each.length<=q[0]&&each.reduce((n,f)=>n+f[1],0)<=q[1])held[id][2]=each;}
 const sum=i=>Object.values(held).reduce((n,q)=>n+q[i],0);
 return {
  add({id,value,kg}){if(!Object.hasOwn(FISH,id)||!ok(value))return false;const q=held[id]??=[0,0,[]];q[0]++;q[1]+=value;if(kg>0&&q[2].length<300)q[2].push([kg,value]);return true;},
  // O menor peixe que atende a um pedido; take tira do cesto e devolve quanto ele vale.
  fits(id,kg){return held[id]?.[2].filter(f=>f[0]>=kg).sort((a,b)=>a[0]-b[0])[0]??null;},
  take(id,kg){const f=this.fits(id,kg);if(!f)return 0;const q=held[id];q[2].splice(q[2].indexOf(f),1);q[0]--;q[1]-=f[1];if(!q[0])delete held[id];return f[1];},
  count:()=>sum(0),value:()=>sum(1),
  rows:()=>Object.entries(held).map(([id,[n,value]])=>({id,name:FISH[id].name,n,value})),
  clear(){for(const id of Object.keys(held))delete held[id];},
  snapshot:()=>Object.fromEntries(Object.entries(held).map(([id,[n,v,each]])=>[id,each.length?[n,v,each.map(f=>[...f])]:[n,v]]))
 };
}
