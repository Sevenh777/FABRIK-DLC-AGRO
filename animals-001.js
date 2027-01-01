// Animais do mapa: rotina, alerta e fuga. Sem Three.js e fora do save.
// Distâncias em células (1 = 1,86 m) e tempos em segundos.
export const ANIMALS=Object.freeze({
 rabbit:Object.freeze({name:'Coelho',groups:4,size:[1,2],spread:1.6,gap:.42,radius:.10,walk:1.5,run:5.6,turn:9,runTurn:11,
  // Distância em que ele percebe e em que foge: [a pé, veículo andando]
  notice:[4.8,10],flee:[2.3,6.5],calm:[8,14],
  rest:[2.5,6],look:[1.2,2.8],roam:[1,4]}),
 deer:Object.freeze({name:'Cervo',groups:2,size:[3,3],spread:3.4,gap:1.15,radius:.24,walk:.72,run:7.2,turn:2.2,runTurn:4.2,
  notice:[9,16],flee:[4.7,9.5],calm:[15,23],
  rest:[5,11],look:[1.5,3.5],roam:[2.5,7]}),
 // Rara e sozinha. Encara, rosna, faz uma investida de ameaça que para antes da pessoa e vai embora. Nunca fere.
 jaguar:Object.freeze({name:'Onça-pintada',groups:1,rare:{chance:.018,rest:150},size:[1,1],spread:2,gap:1.5,radius:.24,walk:.62,run:6.4,turn:2,runTurn:4.5,
  notice:[15,18],flee:[0,9.5],calm:[20,28],threat:6.8,stop:2.6,charge:4.8,stalk:.55,hunt:5.1,smell:11,
  rest:[8,16],look:[2,4],roam:[4,10]})
});
// Anel em volta do jogador onde os bichos vivem. Fora da vista, eles podem surgir mais perto.
export const RANGE=Object.freeze({near:10,hidden:20,far:36,keep:44,drop:60});
const TAU=Math.PI*2,turn=a=>Math.atan2(Math.sin(a),Math.cos(a)),PROBES=[0,.45,-.45,.9,-.9,1.4,-1.4,2,-2,2.7,-2.7];

// clear(x,z,r): o corpo cabe ali. wild(x,z): lugar bom para viver (fora de lavoura, estrada e pátio).
// deep(x,z): mata longe das casas, para a onça. guests: espécies raras já presentes no começo.
// seen(x,z): o ponto está na tela. wood(x,z): distância até o mato, para escolher o lugar.
export function createAnimals({clear,wild=()=>true,seen=()=>false,deep=()=>true,guests=[],wood=()=>0,random=Math.random,kinds=ANIMALS}){
 const list=[],groups=[];let serial=0,wait=0,first=true;const absent={};
 const pick=([a,b])=>a+(b-a)*random();
 // Um não entra no outro. Se já estiverem colados, só vale o passo que afasta.
 const apart=(a,x,z)=>{
  const gap=kinds[a.kind].gap*(a.state==='run'?.6:1);
  return !list.some(b=>{if(b===a||b.kind!==a.kind)return false;const d=Math.hypot(b.x-x,b.z-z);return d<gap&&d<=Math.hypot(b.x-a.x,b.z-a.z);});
 };
 function spotNear(x,z,r,radius,min=0,gap=0){
  for(let n=0;n<14;n++){const a=random()*TAU,d=min+(r-min)*Math.sqrt(random()),q={x:x+Math.sin(a)*d,z:z+Math.cos(a)*d};if(wild(q.x,q.z)&&clear(q.x,q.z,radius)&&!list.some(b=>Math.hypot(b.x-q.x,b.z-q.z)<gap))return q;}
  return null;
 }
 function spawn(kind,focus,initial){
  const K=kinds[kind];let best=null;
  for(let n=0;n<(initial?40:12);n++){
   const a=random()*TAU,d=RANGE.near+(RANGE.far-RANGE.near)*random(),x=focus.x+Math.sin(a)*d,z=focus.z+Math.cos(a)*d;
   if(!initial&&d<RANGE.far-4&&(d<RANGE.hidden||seen(x,z)))continue;
   if(!wild(x,z)||K.rare&&!deep(x,z)||!clear(x,z,K.radius)||groups.some(g=>Math.hypot(g.x-x,g.z-z)<(g.kind===kind?16:6)))continue;
   // Lugar com espaço em volta: ele aparece melhor e tem por onde fugir.
   let open=0;for(let i=0;i<8;i++){const q=i*Math.PI/4;if(clear(x+Math.sin(q)*1.8,z+Math.cos(q)*1.8,K.radius))open++;}
   const score=wood(x,z)+random()*5-open*1.2+(initial?d*.25:0);if(!best||score<best.score)best={x,z,score};
  }
  if(!best)return false;
  const g={id:++serial,kind,x:best.x,z:best.z,next:0},count=Math.round(pick(K.size));
  for(let i=0;i<count;i++){
   const q=i?spotNear(best.x,best.z,K.spread,K.radius,K.gap,K.gap):best;if(!q)continue;
   list.push({id:++serial,kind,group:g,x:q.x,z:q.z,yaw:random()*TAU,speed:0,state:'rest',time:pick(K.rest)*random(),
    male:kind==='deer'&&i===0,scale:kind==='deer'?(i?.86+random()*.05:1):.9+random()*.18,seed:random()*100,
    target:null,watch:null,hunger:12+random()*25,bias:0,probe:0,steer:0,stuck:0});
  }
  groups.push(g);return true;
 }
 function remove(g){for(let i=list.length;i--;)if(list[i].group===g)list.splice(i,1);groups.splice(groups.indexOf(g),1);absent[g.kind]=kinds[g.kind].rare?.rest??0;}
 function populate(focus,limit){
  for(const g of [...groups]){
   const m=list.filter(a=>a.group===g);if(!m.length){remove(g);continue;}
   const d=Math.min(...m.map(a=>Math.hypot(a.x-focus.x,a.z-focus.z)));
   if(d>RANGE.drop||d>RANGE.keep&&!m.some(a=>seen(a.x,a.z)))remove(g);
  }
  for(const kind in kinds){
   const have=groups.filter(g=>g.kind===kind).length,max=Math.min(kinds[kind].groups,limit?.[kind]??9);
   const rare=kinds[kind].rare;
   if(rare){absent[kind]=(absent[kind]??0)-.8;if(have<max&&(first?guests.includes(kind):absent[kind]<=0&&random()<rare.chance))spawn(kind,focus,first);}
   else if(first)for(let i=have;i<max;i++)spawn(kind,focus,true);else if(have<max)spawn(kind,focus,false);
  }
  first=false;
 }
 // O que mais assusta: a menor folga entre a distância e o limite de fuga.
 function danger(a,threats){
  const K=kinds[a.kind];let worst=null;
  for(const t of threats){
   const v=t.vehicle?1:0,fast=v?Math.min(1.25,.55+Math.abs(t.speed??0)*.12):.62+.38*Math.min(1,Math.abs(t.speed??0)/3); // devagar, dá para chegar mais perto
   if(v&&Math.abs(t.speed??0)<.35)continue; // máquina parada não assusta
   const d=Math.hypot(a.x-t.x,a.z-t.z),q={t,d,flee:K.flee[v]*fast,notice:K.notice[v]*fast,calm:K.calm[v]};
   if(!worst||d-q.flee<worst.d-worst.flee)worst=q;
  }
  return worst;
 }
 function run(a,from){
  const K=kinds[a.kind];a.state='run';a.target=null;a.watch=from;a.time=1.1+random()*.9;a.zig=.35+random()*.25;a.bias=(random()<.5?-1:1)*(a.kind==='rabbit'?.75:.18);
  // O bando foge junto.
  for(const b of list)if(b!==a&&b.group===a.group&&b.state!=='run'&&Math.hypot(b.x-a.x,b.z-a.z)<K.spread*3)run(b,from);
 }
 function idle(a,state){a.state=state;a.target=null;a.time=pick(kinds[a.kind][state==='look'?'look':'rest']);}
 function roam(a){
  const K=kinds[a.kind],g=a.group,home=Math.hypot(a.x-g.x,a.z-g.z)>K.spread;
  a.target=home?spotNear(g.x,g.z,K.spread,K.radius,0,K.gap*1.2):spotNear(a.x,a.z,K.roam[1],K.radius,K.roam[0],K.gap*1.2);
  if(a.target){a.state='walk';a.time=8;a.stuck=0;}else idle(a,'look');
 }
 const quick=a=>a.state==='run'||a.state==='charge'||a.state==='hunt';
 // Decisão da onça. Devolve velocidade e direção quando ela vai atrás de algo.
 function prowl(a,dt,threats){
  const K=kinds.jaguar,q=danger(a,threats),foot=q&&!q.t.vehicle,near=foot?q.d:1e9;a.hunger-=dt;
  if(a.state==='run'){if(q)a.watch=q.t;if(a.time<=0&&(!q||q.d>q.calm)){a.group.x=a.x;a.group.z=a.z;idle(a,'look');}return null;}
  if(q?.t.vehicle&&q.d<q.flee){run(a,q.t);return null;}
  if(foot&&near<q.notice)a.watch=q.t;
  if(a.state==='charge'){
   if(near<K.stop||a.time<=0||!foot){a.state='threat';a.done=true;a.time=1.5;}
  }else if(a.state==='threat'){
   if(near<K.stop*.8)run(a,a.watch); // a pessoa veio para cima: ela recua na hora
   else if(near>K.threat+2){a.state='watch';a.time=4;}
   else if(a.time<=0){if(a.done||near>K.threat-1)run(a,a.watch);else{a.state='charge';a.target=null;a.time=1.5;a.probe=0;}}
  }else if(foot&&near<K.threat){a.state='threat';a.target=a.prey=null;a.done=false;a.time=2.2;}
  else if(a.state==='watch'){
   if(near>q?.notice||!foot)idle(a,'look');
   else if(a.time<=0){ // cansou de olhar: sai andando para longe da pessoa
    a.used=14;const s=Math.atan2(a.x-a.watch.x,a.z-a.watch.z);a.target=null;
    for(const o of PROBES){const x=a.x+Math.sin(s+o)*7,z=a.z+Math.cos(s+o)*7;if(Math.abs(o)<1.5&&clear(x,z,K.radius)){a.target={x,z};break;}}
    if(a.target){a.state='walk';a.time=14;a.stuck=0;a.group.x=a.target.x;a.group.z=a.target.z;}else a.time=3;
   }
  }else if(foot&&near<q.notice&&!(a.used>0)&&a.state!=='hunt'){a.state='watch';a.target=a.prey=null;a.time=6+random()*5;}
  // Caça: aproxima-se agachada e dá uma corrida curta. A presa é mais rápida e sempre escapa.
  if(a.state==='stalk'||a.state==='hunt'){
   const p=a.prey,d=p&&list.includes(p)?Math.hypot(p.x-a.x,p.z-a.z):1e9;
   if(d>K.smell*1.5||a.time<=0||a.state==='hunt'&&d<.8){a.prey=null;a.hunger=35+random()*40;idle(a,'look');a.group.x=a.x;a.group.z=a.z;}
   else{
    if(a.state==='stalk'&&(d<2.9||p.state==='run')){a.state='hunt';a.time=2.2+random()*1.2;a.probe=0;}
    return {goal:a.state==='hunt'?K.hunt:K.stalk,to:p};
   }
  }else if(a.hunger<=0&&near>K.notice[0]&&['rest','look','walk'].includes(a.state)){
   let best=null;for(const b of list)if(b.kind!=='jaguar'){const d=Math.hypot(b.x-a.x,b.z-a.z);if(d<K.smell&&(!best||d<best.d))best={b,d};}
   if(best){a.state='stalk';a.prey=best.b;a.target=null;a.time=16;}else a.hunger=4;
  }
  return a.state==='charge'?{goal:K.charge,to:a.watch}:null;
 }
 function steer(a,want,dt,r){
  a.probe-=dt;
  if(a.probe<=0){
   a.probe=quick(a)?.09:.2;const reach=quick(a)?[.45,1.1,1.9]:[.35,.7];a.steer=Math.PI;
   for(const o of PROBES){const y=want+o,s=Math.sin(y),c=Math.cos(y);if(reach.every(d=>clear(a.x+s*d,a.z+c*d,r)&&apart(a,a.x+s*d,a.z+c*d))){a.steer=o;break;}}
  }
  return want+a.steer;
 }
 function step(a,dt,threats){
  const K=kinds[a.kind],cat=a.kind==='jaguar',q=cat?null:danger(a,threats);a.time-=dt;
  const chase=cat?prowl(a,dt,threats):null;
  if(cat);
  else if(a.state==='run'){
   if(q)a.watch=q.t;
   const d=a.watch?Math.hypot(a.x-a.watch.x,a.z-a.watch.z):1e9,calm=q?q.calm:K.calm[0];
   if(a.time<=0&&d>calm){a.group.x=a.x;a.group.z=a.z;idle(a,'look');}
  }else if(q&&q.d<q.flee)run(a,q.t);
  else if(q&&q.d<q.notice){
   // Congela e encara. Se a pessoa fica parada, aos poucos ele volta a comer.
   if(a.state!=='alert'&&!(a.used>0)){a.state='alert';a.target=null;a.time=3+random()*3;}
   a.watch=q.t;if(a.state==='alert'&&a.time<=0){a.used=4+random()*4;idle(a,'rest');}
  }else if(a.state==='alert')idle(a,'look');
  if(a.used>0)a.used-=dt;
  if(a.state==='rest'&&a.time<=0)random()<.45?idle(a,'look'):roam(a);
  else if(a.state==='look'&&a.time<=0)random()<.5?idle(a,'rest'):roam(a);
  else if(a.state==='walk'&&(a.time<=0||!a.target||Math.hypot(a.target.x-a.x,a.target.z-a.z)<.3))idle(a,'rest');
  let goal=0,want=a.yaw,rate=K.turn;
  if(a.state==='run'){
   goal=K.run*(a.male?1:.97);rate=K.runTurn;
   a.zig-=dt;if(a.zig<=0){a.zig=a.kind==='rabbit'?.3+random()*.35:.8+random();a.bias=a.kind==='rabbit'?-Math.sign(a.bias)*(.45+random()*.5):(random()-.5)*.4;}
   want=(a.watch?Math.atan2(a.x-a.watch.x,a.z-a.watch.z):a.yaw)+a.bias;want=steer(a,want,dt,K.radius);
  }else if(a.state==='walk'){goal=K.walk;want=steer(a,Math.atan2(a.target.x-a.x,a.target.z-a.z),dt,K.radius);}
  else if(chase){goal=chase.goal;rate=quick(a)?K.runTurn:K.turn;want=steer(a,Math.atan2(chase.to.x-a.x,chase.to.z-a.z),dt,K.radius);}
  else if(cat&&(a.state==='watch'||a.state==='threat')&&a.watch){const face=turn(Math.atan2(a.watch.x-a.x,a.watch.z-a.z)-a.yaw);if(Math.abs(face)>(a.state==='threat'?.25:.8))want=a.yaw+face;rate=a.state==='threat'?2.6:1.2;}
  else if(a.state==='alert'&&a.watch&&a.kind==='deer'){const face=turn(Math.atan2(a.watch.x-a.x,a.watch.z-a.z)-a.yaw);if(Math.abs(face)>1.1)want=a.yaw+face;rate=1.3;}
  const off=turn(want-a.yaw);if(a.state==='run'&&Math.abs(off)>.9)rate*=2; // gira quase no lugar antes de disparar
  a.yaw=turn(a.yaw+Math.max(-rate*dt,Math.min(rate*dt,off)));
  // Curva fechada pede menos velocidade.
  goal*=Math.max(.12,1-Math.abs(off)*.55);
  a.speed+=(goal-a.speed)*(1-Math.exp(-dt*(goal>a.speed?quick(a)?6:4:quick(a)?5:9)));if(!goal&&a.speed<.03)a.speed=0;
  a.moved=0;
  if(a.speed){
   const s=Math.sin(a.yaw)*a.speed*dt,c=Math.cos(a.yaw)*a.speed*dt,x=a.x,z=a.z,free=!clear(a.x,a.z,K.radius);
   if((free||clear(a.x+s,a.z+c,K.radius))&&apart(a,a.x+s,a.z+c)){a.x+=s;a.z+=c;}
   else if(clear(a.x+s,a.z,K.radius)&&apart(a,a.x+s,a.z))a.x+=s;else if(clear(a.x,a.z+c,K.radius)&&apart(a,a.x,a.z+c))a.z+=c;
   a.moved=Math.hypot(a.x-x,a.z-z);
   if(a.moved<a.speed*dt*.25){a.probe=0;a.stuck+=dt;if(a.stuck>.5&&a.state==='walk')idle(a,'look');}else a.stuck=0;
  }
  // Para onde a cabeça olha, em relação ao corpo.
  const eyes=a.state==='stalk'||a.state==='hunt'?a.prey:['alert','watch','threat','charge'].includes(a.state)?a.watch:null;
  a.gaze=eyes?Math.max(-1.25,Math.min(1.25,turn(Math.atan2(eyes.x-a.x,eyes.z-a.z)-a.yaw))):0;
 }
 return {list,groups,
  get count(){return list.length;},
  // focus: jogador. threats: [{x,z,speed,vehicle}]. limit: máximo de bandos por espécie.
  update(dt,focus,threats=[],limit){
   const t=Math.min(.06,Math.max(0,dt));
   if(focus&&(wait-=t)<=0){wait=.8;populate(focus,limit);}
   // Coelho e cervo também têm medo da onça.
   const cats=list.filter(a=>a.kind==='jaguar').map(a=>({x:a.x,z:a.z,speed:a.speed,vehicle:false})),all=cats.length?threats.concat(cats):threats;
   for(const a of list)step(a,t,a.kind==='jaguar'?threats:all);
  }
 };
}
