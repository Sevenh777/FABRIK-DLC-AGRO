// Um único amanhecer diferente em frente à cabana. Regras puras, sem Three.js.
// Sem aviso, registro nem marcador: nada aqui mexe em plantação, dinheiro ou máquina.
// Distâncias em células (1 = 1,86 m), tempos em segundos.
export const DAWN=Object.freeze({
 stir:5.02,from:4.75,until:5.45, // quando o jogador acorda; horas em que ele pode surgir para quem já está de pé
 light:5.62,late:6.9,           // a luz só chega depois do sol; passada a hora, fica para outro dia
 look:1.5,seen:3,               // quanto precisa ser visto antes da virada
 turn:6.5,hands:4.4,meet:2.2,hat:4.6,place:3.0,rest:2.6,farewell:2.2,fade:3.4,
 walk:.62,leave:3.4,            // passo do velho, e quanto ele anda antes de sumir
 dist:30,wakes:3,radius:.24
});
const turn=a=>Math.atan2(Math.sin(a),Math.cos(a)),clamp=(n,a=0,b=1)=>Math.max(a,Math.min(b,n)),ease=n=>{const t=clamp(n);return t*t*(3-2*t);};
const whole=(n,max=1e6)=>Number.isSafeInteger(n)&&n>0?Math.min(n,max):0;
// open(a,b): nada sólido entre os dois. clear(x,z,r): o corpo cabe.
export function createDawnVisit({clear,open=()=>true,cover=()=>0},old){
 let me=null,done=whole(old?.done),tries=whole(old?.tries),last=whole(old?.last),probe=0;
 const due=(nights,ready)=>!!ready&&!done&&last!==nights+1;
 const put=(spot,p,nights,home)=>{last=nights+1;me={x:spot.x,z:spot.z,yaw:Math.atan2(p.x-spot.x,p.z-spot.z),state:'wait',time:0,seen:0,speed:0,gaze:0,light:0,gone:0,hat:0,down:0,home,seed:3.7};return me;};
 const go=s=>{me.state=s;me.time=0;};
 const face=(to,dt,rate=1.9)=>{const d=turn(to-me.yaw);me.yaw=turn(me.yaw+Math.max(-rate*dt,Math.min(rate*dt,d)));return Math.abs(d);};
 const toward=q=>Math.atan2(q.x-me.x,q.z-me.z);
 function step(dt,q){
  const d=Math.hypot(q.x-me.x,q.z-me.z),off=face(toward(q),dt,2.4),goal=off>.9?0:Math.min(DAWN.walk,.12+d*2.2);me.speed+=(goal-me.speed)*(1-Math.exp(-dt*5));
  const s=Math.min(d,me.speed*dt);if(d>1e-6){me.x+=(q.x-me.x)/d*s;me.z+=(q.z-me.z)/d*s;}return d-s<.03;
 }
 // Sai andando para longe da casa e do jogador, de preferência para o lado da mata.
 function way(p){
  const base=me.home?Math.atan2(me.x-me.home.x,me.z-me.home.z):toward(p)+Math.PI;let best=null;
  for(let i=0;i<24;i++){
   const a=i*Math.PI/12,at=d=>({x:me.x+Math.sin(a)*d,z:me.z+Math.cos(a)*d});let d=0;while(d<7&&clear(at(d+.5).x,at(d+.5).z,DAWN.radius))d+=.5;
   if(d<2)continue;const q=at(d),score=Math.min(d,DAWN.leave+1.5)*2-Math.abs(turn(a-base))*1.6-Math.max(0,1.1-Math.abs(turn(a-toward(p))))*3-cover(q.x,q.z)*.12;
   if(!best||score>best.score)best={...q,score};
  }
  return best;
 }
 return {
  get figure(){return me;},get done(){return done;},due,
  get wakes(){return tries<DAWN.wakes;},
  // Surge em um dos lugares dados; stirred: o jogador acabou de acordar.
  appear(p,places,nights,home=null,stirred=false){
   if(done||me)return null;const spot=places.find(q=>clear(q.x,q.z,DAWN.radius));if(!spot)return null;
   if(stirred)tries++;return put(spot,p,nights,home);
  },
  // p: jogador. seen(): o corpo está na tela. sun: direção do sol no chão. peg: {stand:[pontos],at} onde o chapéu fica.
  update(dt,hour,p,seen,{sun=0,peg=null}={}){
   if(!me)return null;
   const night=hour>12||hour<DAWN.light;me.time+=dt;
   const d=p?Math.hypot(me.x-p.x,me.z-p.z):99,near=d<DAWN.dist,to=p?toward(p):me.yaw,look=q=>clamp(turn(q-me.yaw),-1.15,1.15),gaze=(q,r=2.4)=>{me.gaze+=(q-me.gaze)*(1-Math.exp(-dt*r));};
   if(me.state==='wait'){
    probe-=dt;if(probe<=0){probe=.2;me.shown=near&&!!p&&seen(me)&&open(p,me);}
    if(me.shown)me.seen+=dt;
    // Encara quem acordou e, quando o céu clareia, vira o rosto para o nascente.
    if(Math.abs(turn(to-me.yaw))>.5)face(to,dt,.9);
    gaze(me.seen>DAWN.look&&hour>5.34?look(sun):look(to),1.3);
    if(!p||!near||hour>=DAWN.late){if(!me.shown)return me=null;}
    if(!night&&me.seen>=DAWN.seen&&me.shown)go('turn');
   }else if(me.state==='turn'){
    gaze(look(sun)*(1-ease(me.time/DAWN.turn*1.6-.6)),1.4);me.light=clamp(me.time/DAWN.turn);
    if(me.light===1){done=last;go('hands');}
   }else if(me.state==='hands'){gaze(0);if(me.time>DAWN.hands)go('meet');}
   else if(me.state==='meet'){face(to,dt,1.5);gaze(look(to));if(me.time>DAWN.meet)go('hat');}
   else if(me.state==='hat'){face(to,dt,1);gaze(look(to));me.hat=ease(me.time/1.7);if(me.time>DAWN.hat){me.path=peg?[...peg.stand]:[];me.peg=peg;go(peg?'carry':'farewell');}}
   else if(me.state==='carry'){gaze(0);if(me.path.length){if(step(dt,me.path[0]))me.path.shift();}else{me.speed*=Math.exp(-dt*9);if(face(toward(me.peg.at),dt,2.4)<.06)go('place');}if(me.time>14)go('place');}
   else if(me.state==='place'){me.speed=0;face(toward(me.peg.at),dt);gaze(0);me.down=clamp(me.time/DAWN.place*1.45);if(me.time>DAWN.place)go('rest');}
   else if(me.state==='rest'){gaze(0);if(me.time>DAWN.rest)go('farewell');}
   else if(me.state==='farewell'){if(face(to,dt,1.8)<.9)gaze(look(to));if(me.time>DAWN.farewell){me.path=[way(p??me)].filter(Boolean);me.walked=0;go('leave');}}
   else if(me.state==='leave'){
    gaze(0);const x=me.x,z=me.z;if(me.path.length&&step(dt,me.path[0]))me.path=[];if(!me.path.length)me.speed*=Math.exp(-dt*6);
    me.walked+=Math.hypot(me.x-x,me.z-z);if(me.fading||me.walked>DAWN.leave||!me.path.length){me.fading=true;me.gone=clamp(me.gone+dt/DAWN.fade);}
    if(me.gone===1)return me=null;
   }
   // Se o jogador foi embora no meio, a manhã termina sozinha.
   if(me.state!=='wait'&&!near){if(!done)done=last;return me=null;}
   return me;
  },
  // Voltou a dormir antes da hora: fica para outra madrugada.
  cancel(){me=null;},
  snapshot:()=>done||tries||last?{done,tries,last}:null
 };
}
