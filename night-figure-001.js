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
 stir:2.7                    // hora em que o jogador acorda uma única vez
});
const TAU=Math.PI*2,turn=a=>Math.atan2(Math.sin(a),Math.cos(a)),PROBES=[0,.4,-.4,.8,-.8,1.25,-1.25,1.8,-1.8,2.5,-2.5];
// Número da noite em curso; 0 fora do horário.
export const figureNight=(hour,nights)=>hour>=FIGURE.from||hour<FIGURE.to?nights+1:0;
export const figureDue=(hour,nights)=>{const n=figureNight(hour,nights);return n>=FIGURE.first&&(n<=FIGURE.daily||(n-FIGURE.daily)%FIGURE.every===0);};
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
  // p: {x,z,vehicle,inside}. seen(x,z): o ponto está na tela.
  update(dt,hour,nights,p,seen){
   if(!p)return me=null;
   if(!me){
    const n=figureNight(hour,nights);if(!figureDue(hour,nights)||last===n||p.inside)return null;
    wait-=dt;if(wait>0)return null;
    wait=2;if(appear(p,seen))me.night=n;return me;
   }
   me.time+=dt;
   const d=Math.hypot(me.x-p.x,me.z-p.z),shown=d<24&&seen(me.x,me.z)&&open(p,me);
   if(me.state==='watch'){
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
