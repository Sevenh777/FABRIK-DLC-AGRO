// Um vulto que algumas noites aparece de longe. Regras puras, sem Three.js.
// Sem aviso, registro nem marcador. Não ataca, não persegue e não mexe em plantação, dinheiro ou máquina.
// Distâncias em células (1 = 1,86 m), tempos em segundos.
export const FIGURE=Object.freeze({
 first:7,daily:12,every:3,   // noites 7 a 12; depois, uma a cada três
 from:19.3,to:5,             // horas em que pode surgir
 dist:[8.5,13.5],radius:.3,   // a que distância do jogador ele surge
 glance:3.4,                 // tempo sendo visto até ir embora
 near:6.2,vehicle:11,        // chegar mais perto que isso o afasta
 walk:.95,run:5.4,lost:27,
 patience:75,retry:[14,30],  // se ninguém olhar, troca de lugar
 linger:25,                  // visto de relance, não fica mais que isso
 stir:2.7,                   // hora em que o jogador acorda uma única vez
 guard:{from:[6,10],stop:3.1,aside:.85,stand:4.2,look:2.2}   // de onde ele vem, a que distância do outro para, quanto fica e quando olha para o jogador
});
const TAU=Math.PI*2,turn=a=>Math.atan2(Math.sin(a),Math.cos(a)),PROBES=[0,.4,-.4,.8,-.8,1.25,-1.25,1.8,-1.8,2.5,-2.5];
// Número da noite em curso; 0 fora do horário.
export const figureNight=(hour,nights)=>hour>=FIGURE.from||hour<FIGURE.to?nights+1:0;
export const figureDue=(hour,nights)=>{const n=figureNight(hour,nights);return n>=FIGURE.first&&(n<=FIGURE.daily||(n-FIGURE.daily)%FIGURE.every===0);};
// Onde ele se põe: entre os dois, um passo para o lado, para o jogador ver quem está atrás.
export function guardSpot(p,foe,side=1){const dx=p.x-foe.x,dz=p.z-foe.z,d=Math.hypot(dx,dz)||1,G=FIGURE.guard,k=Math.min(G.stop,d*.5)/d;return {x:foe.x+dx*k-dz/d*G.aside*side,z:foe.z+dz*k+dx/d*G.aside*side};}
// clear(x,z,r): o corpo cabe. wild(x,z): fora de lavoura, estrada e pátio. open(a,b): nada sólido no caminho. view(a,b): dá para ver o corpo. cover(x,z): folga até a mata.
export function createNightFigure({clear,wild=()=>true,open=()=>true,view=()=>true,cover=()=>0,random=Math.random},old){
 let me=null,wait=4,last=old?.last>0&&Number.isSafeInteger(old.last)?old.last:0,woke=old?.woke===true,met=Number.isSafeInteger(old?.met)&&old.met>0?Math.min(old.met,1e6):0;
 const between=([a,b])=>a+(b-a)*random();
 const put=(x,z,p)=>{me={x,z,yaw:Math.atan2(p.x-x,p.z-z),speed:0,state:'watch',time:0,seen:0,gaze:0,steer:0,probe:0,known:false,seed:random()*100};return me;};
 function appear(p,seen){
  const found=[];
  for(let i=0;i<26;i++){
   const a=random()*TAU,d=between(FIGURE.dist),x=p.x+Math.sin(a)*d,z=p.z+Math.cos(a)*d;
   if(seen(x,z)||!wild(x,z)||!clear(x,z,FIGURE.radius)||!open(p,{x,z}))continue;
   found.push({x,z,score:cover(x,z)+random()*2});
  }
  // Conferir a vista custa caro: do melhor lugar para o pior, até achar um.
  const best=found.sort((a,b)=>a.score-b.score).find(q=>view(p,q));
  return best?put(best.x,best.z,p):null;
 }
 function leave(hurry){if(me.state!=='leave'){me.state='leave';me.time=0;me.hurry=!!hurry;}else if(hurry)me.hurry=true;}
 function move(dt,p){
  const away=Math.atan2(me.x-p.x,me.z-p.z);me.probe-=dt;
  if(me.probe<=0){me.probe=.14;me.steer=Math.PI;for(const o of PROBES){const s=Math.sin(away+o),c=Math.cos(away+o);if([.5,1.2,2].every(d=>clear(me.x+s*d,me.z+c*d,FIGURE.radius))){me.steer=o;break;}}}
  const want=away+me.steer,d=turn(want-me.yaw);me.yaw=turn(me.yaw+Math.max(-3.4*dt,Math.min(3.4*dt,d)));
  const run=me.hurry||me.time>2.6,goal=Math.abs(d)>1.3?0:run?FIGURE.run:FIGURE.walk;me.speed+=(goal-me.speed)*(1-Math.exp(-dt*(run?2.4:4)));
  const x=me.x+Math.sin(me.yaw)*me.speed*dt,z=me.z+Math.cos(me.yaw)*me.speed*dt;if(clear(x,z,FIGURE.radius*.6)){me.x=x;me.z=z;}else me.speed*=.5;
 }
 return {
  get figure(){return me;},get met(){return met;},get woke(){return woke;},
  // Única vez em que o jogador acorda de madrugada: só se ainda não o viu.
  wakes(nights){return !woke&&!met&&nights+1>=FIGURE.first;},
  // Surge em um dos lugares dados, do mais indicado ao último, mesmo à vista (a tela está escura).
  stir(p,places,nights){
   woke=true;for(const q of places)if(clear(q.x,q.z,FIGURE.radius)){put(q.x,q.z,p);me.patient=true;last=nights+1;return me;}
   return null;
  },
  // Corre e se põe entre o jogador e alguém. Só se houver caminho livre; devolve true se vier.
  guard(p,foe,nights,to=guardSpot(p,foe)){
   const dx=p.x-foe.x,dz=p.z-foe.z,d=Math.hypot(dx,dz)||1,ux=dx/d,uz=dz/d,G=FIGURE.guard;
   if(!clear(to.x,to.z,FIGURE.radius))return false;
   for(const r of [G.from[1],8.5,7,G.from[0]])for(const a of [1.35,-1.35,1.75,-1.75,1,-1,2.2,-2.2]){
    const c=Math.cos(a),s=Math.sin(a),x=to.x+(ux*c-uz*s)*r,z=to.z+(ux*s+uz*c)*r;
    if(Math.hypot(x-p.x,z-p.z)<4.5)continue;let ok=clear(x,z,FIGURE.radius);
    for(let i=1;ok&&i<r/.35;i++)ok=clear(x+(to.x-x)*i*.35/r,z+(to.z-z)*i*.35/r,FIGURE.radius*.6);
    if(!ok)continue;
    put(x,z,to);Object.assign(me,{state:'charge',to,foe:{x:foe.x,z:foe.z},night:nights+1,known:true,bare:true});met++;last=nights+1;return true;
   }
   return false;
  },
  // p: {x,z,vehicle,inside}. seen(x,z): o ponto está na tela.
  // mode.hold: esta noite não é dele. mode.calm: fica mais tempo e deixa chegar mais perto.
  update(dt,hour,nights,p,seen,mode={}){
   if(!p)return me=null;
   if(!me){
    if(mode.hold)return null;
    const n=figureNight(hour,nights);if(!figureDue(hour,nights)||last===n||p.inside)return null;
    wait-=dt;if(wait>0)return null;
    wait=2;if(appear(p,seen)){me.night=n;me.patient=!!mode.calm;}return me;
   }
   me.time+=dt;
   const d=Math.hypot(me.x-p.x,me.z-p.z),shown=d<24&&seen(me.x,me.z)&&open(p,me);
   if(me.state==='charge'){
    const dx=me.to.x-me.x,dz=me.to.z-me.z,r=Math.hypot(dx,dz),s=Math.min(r,me.speed*dt);me.speed+=(Math.min(FIGURE.run,1.2+r*2.6)-me.speed)*(1-Math.exp(-dt*5));me.yaw=Math.atan2(dx,dz);
    if(r>1e-6){me.x+=dx/r*s;me.z+=dz/r*s;}
    if(r<.16||me.time>5){me.state='guard';me.time=0;me.speed=0;}
   }else if(me.state==='guard'){
    const G=FIGURE.guard,a=turn(Math.atan2(me.foe.x-me.x,me.foe.z-me.z)-me.yaw);me.speed=0;me.yaw=turn(me.yaw+Math.max(-7*dt,Math.min(7*dt,a)));me.bare=me.time<G.stand;
    // Passado o perigo, olha por cima do ombro para quem ele protegeu.
    if(me.time>G.stand){const q=turn(Math.atan2(p.x-me.x,p.z-me.z)-me.yaw);me.gaze+=(Math.max(-1.5,Math.min(1.5,q))-me.gaze)*(1-Math.exp(-dt*3));me.state='guard';}
    if(me.time>G.stand+G.look||d<1.8)leave(d<1.8);
   }else if(me.state==='watch'){
    const to=Math.atan2(p.x-me.x,p.z-me.z);me.gaze=turn(to-me.yaw);if(Math.abs(me.gaze)>.7)me.yaw=turn(me.yaw+Math.sign(me.gaze)*dt*.9);
    me.speed=0;me.bare=me.seen>(me.patient?4.4:2);if(shown){me.seen+=dt;if(!me.known&&me.seen>.5){me.known=true;met++;last=me.night??last;}}
    if(d<(p.vehicle?FIGURE.vehicle:FIGURE.near)*(me.patient?.55:1))leave(d<FIGURE.near*.6);
    else if(me.seen>(me.patient?6.5:FIGURE.glance)||me.known&&me.time>FIGURE.linger)leave(false);
    else if(!me.known&&me.time>(me.patient?160:FIGURE.patience)||d>FIGURE.lost){me=null;wait=between(FIGURE.retry);return null;}
    if(figureNight(hour,nights)===0)leave(true);
   }else{
    me.gaze*=Math.exp(-dt*3);move(dt,p);if(d<FIGURE.near)me.hurry=true;
    if(d>FIGURE.lost||me.time>2&&!shown&&d>9||me.time>14){me=null;wait=between(FIGURE.retry);}
   }
   return me;
  },
  snapshot:()=>met||woke||last?{met,woke,last}:null
 };
}
