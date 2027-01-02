// Alguém que às vezes fica parado longe, entre as árvores, e chama com o braço. Regras puras, sem Three.js.
// Não toca em ninguém, não persegue e não mexe em plantação, dinheiro ou máquina. Nada avisa nem registra.
// Distâncias em células (1 = 1,86 m), tempos em segundos.
import {figureNight} from './night-figure-001.js?v=003';
export const CALLER=Object.freeze({
 first:10,every:3,late:16,   // noites 10, 13, 16…; antes da 16ª só para quem já abriu o objeto da cabana
 dist:[9.5,13.5],radius:.3,
 lamp:13,                    // não chega a menos que isso de uma lanterna acesa
 refuge:8,                   // jogador a menos que isso de uma lanterna acesa está a salvo
 home:12,                    // nem perto da cabana
 place:17,                   // nem de loja, mercado ou oficina
 beckon:1.1,                 // tempo sendo visto até levantar o braço
 follow:7.6,rest:10.4,       // jogador a menos de follow: ele recua até rest
 reach:[4.6,9.4],close:6.6,   // no fim: distâncias em que a cena pode acontecer, e até onde ele espera por ela parado
 walk:3.7,lures:2,most:5,    // quantas vezes recua antes do fim; se não houver vista limpa, recua mais um pouco
 bored:16,patience:70,lost:30,fade:1.5,retry:[10,22]
});
const TAU=Math.PI*2,turn=a=>Math.atan2(Math.sin(a),Math.cos(a)),PROBES=[0,.35,-.35,.7,-.7,1.1,-1.1,1.6,-1.6];
export const callerDue=(hour,nights,opened)=>{const n=figureNight(hour,nights);return n>0&&n%CALLER.every===CALLER.first%CALLER.every&&(n>=CALLER.late||!!opened&&n>=CALLER.first);};
// As quatro funções de terreno são as mesmas do outro vulto.
export function createNightCaller({clear,wild=()=>true,open=()=>true,view=()=>true,cover=()=>0,random=Math.random},old){
 const count=v=>Number.isSafeInteger(v)&&v>0?Math.min(v,1e6):0;
 let me=null,wait=3,last=count(old?.last),met=count(old?.met),saved=count(old?.saved);
 const between=([a,b])=>a+(b-a)*random(),far=(list,x,z,r)=>list.every(q=>Math.hypot(q.x-x,q.z-z)>=r);
 const fits=(x,z,c)=>wild(x,z)&&clear(x,z,CALLER.radius)&&far(c.lamps,x,z,CALLER.lamp)&&(!c.home||Math.hypot(c.home.x-x,c.home.z-z)>=CALLER.home)&&far(c.avoid??[],x,z,CALLER.place);
 function appear(p,seen,c){
  const found=[];
  for(let i=0;i<30;i++){
   const a=random()*TAU,d=between(CALLER.dist),x=p.x+Math.sin(a)*d,z=p.z+Math.cos(a)*d;
   if(seen(x,z)||!fits(x,z,c)||!open(p,{x,z}))continue;
   found.push({x,z,score:cover(x,z)+random()*3});
  }
  const q=found.sort((a,b)=>a.score-b.score).find(q=>view(p,q));
  return q?me={x:q.x,z:q.z,yaw:Math.atan2(p.x-q.x,p.z-q.z),speed:0,state:'stand',time:0,seen:0,idle:0,call:0,fade:1,lures:0,steer:0,probe:0,known:false,seed:random()*100}:null;
 }
 const go=s=>{if(me.state!==s){me.state=s;me.time=0;}};
 function retreat(dt,p,c){
  // Para longe do jogador, da cabana e das lanternas, com folga de árvores.
  let sx=me.x-p.x,sz=me.z-p.z;const k=Math.hypot(sx,sz)||1;sx/=k;sz/=k;
  for(const q of [...c.lamps.map(l=>({...l,r:CALLER.lamp+5})),...(c.avoid??[]).map(l=>({x:l.x,z:l.z,r:CALLER.place+5})),...(c.home?[{x:c.home.x,z:c.home.z,r:CALLER.home+6}]:[])]){const d=Math.hypot(me.x-q.x,me.z-q.z)||1;if(d<q.r){sx+=(me.x-q.x)/d*.9;sz+=(me.z-q.z)/d*.9;}}
  const away=Math.atan2(sx,sz);me.probe-=dt;
  if(me.probe<=0){me.probe=.2;me.stuck=true;let best=Infinity;
   // Desvio pequeno, chão de mata e perto das árvores; continuar no mesmo rumo também conta.
   for(const o of PROBES){const s=Math.sin(away+o),q=Math.cos(away+o),x=me.x+s*4,z=me.z+q*4;if(![.5,1.2,2].every(d=>clear(me.x+s*d,me.z+q*d,CALLER.radius))||!far(c.lamps,me.x+s*2,me.z+q*2,CALLER.lamp-1))continue;
    const cost=Math.abs(o)+(wild(x,z)?0:1.2)+(clear(x,z,CALLER.radius)?0:.6)+Math.min(8,cover(x,z))*.03+Math.abs(turn(o-me.steer))*.25;if(cost<best){best=cost;me.steer=o;me.stuck=false;}}}
  const d=turn(away+me.steer-me.yaw);me.yaw=turn(me.yaw+Math.max(-4.5*dt,Math.min(4.5*dt,d)));
  me.speed+=((Math.abs(d)>1.1||me.stuck?0:CALLER.walk)-me.speed)*(1-Math.exp(-dt*5));
  const x=me.x+Math.sin(me.yaw)*me.speed*dt,z=me.z+Math.cos(me.yaw)*me.speed*dt;if(clear(x,z,CALLER.radius*.6)){me.x=x;me.z=z;}else me.speed*=.5;
 }
 // Conferir a vista custa caro: duas vezes por segundo bastam para escolher onde parar.
 const sighted=(dt,p)=>{me.peek=(me.peek??0)-dt;if(me.peek>0)return false;me.peek=.5;return view(p,me);};
 // Procura, três vezes por segundo, um ponto em que o jogador veja a cena inteira.
 const finish=(dt,d,p,guard)=>{me.look=(me.look??0)-dt;if(me.look>0||d<CALLER.reach[0]||d>CALLER.reach[1])return false;me.look=.33;if(!guard(me,p))return false;saved++;return true;};
 const end=()=>{me=null;wait=between(CALLER.retry);return null;};
 return {
  get figure(){return me;},get met(){return met;},get saved(){return saved;},
  due:(hour,nights,opened,calm)=>callerDue(hour,nights,opened)&&last!==figureNight(hour,nights)&&!calm,
  // c: {opened,lamps:[{x,z}],calm,home}. guard(me,p): alguém se põe no meio; devolve true se conseguiu.
  update(dt,hour,nights,p,seen,c,guard=()=>false){
   if(!p)return me=null;
   const safe=!far(c.lamps,p.x,p.z,CALLER.refuge);
   if(!me){
    if(p.inside||p.vehicle||safe||!this.due(hour,nights,c.opened,c.calm))return null;
    wait-=dt;if(wait>0)return null;
    wait=2;if(appear(p,seen,c))me.night=figureNight(hour,nights);return me;
   }
   me.time+=dt;
   const d=Math.hypot(me.x-p.x,me.z-p.z),shown=d<CALLER.lost&&seen(me.x,me.z)&&open(p,me);
   if(shown){me.seen+=dt;if(!me.known&&me.seen>.5){me.known=true;met++;last=me.night;}}
   if(me.state==='stand'){
    const to=turn(Math.atan2(p.x-me.x,p.z-me.z)-me.yaw);me.yaw=turn(me.yaw+Math.max(-1.6*dt,Math.min(1.6*dt,to)));me.speed*=Math.exp(-dt*6);
    me.call+=((me.seen>CALLER.beckon&&d<CALLER.lost&&me.time>.8?1:0)-me.call)*(1-Math.exp(-dt*1.8));
    if(shown)me.idle+=dt;
    const ready=me.lures>=CALLER.lures&&me.time>.8;
    if(safe||p.vehicle||p.inside||figureNight(hour,nights)===0)go('vanish');
    else if(ready&&finish(dt,d,p,guard))go('scared');
    else if(d<(ready?CALLER.close:CALLER.follow)){
     // Sem vista limpa para o fim, ele leva o jogador mais adiante e tenta de novo.
     if(me.lures<CALLER.lures||ready&&me.lures<CALLER.most){me.lures++;me.idle=0;go('retreat');}
     else if(ready)go('vanish');
    }else if(me.idle>CALLER.bored||!me.known&&me.time>CALLER.patience||d>CALLER.lost)go('vanish');
   }else if(me.state==='retreat'){
    me.call*=Math.exp(-dt*5);retreat(dt,p,c);
    if(safe||d<2.8)go('vanish');else if(me.lures>=CALLER.lures&&me.time>1.4&&finish(dt,d,p,guard))go('scared');else if(d>CALLER.rest&&me.time>1.2&&sighted(dt,p)||d>CALLER.rest+3.5||me.stuck&&me.time>1.5||me.time>6){me.stuck=false;go('stand');}
   }else if(me.state==='scared'){
    // Enfrentado, baixa o braço, recua devagar e se desfaz no escuro.
    me.call*=Math.exp(-dt*4);
    const to=turn(Math.atan2(p.x-me.x,p.z-me.z)-me.yaw);me.yaw=turn(me.yaw+Math.max(-3.4*dt,Math.min(3.4*dt,to)));if(me.time<1.7)me.speed*=Math.exp(-dt*7);
    if(me.time>1.7){me.speed+=(-1.05-me.speed)*(1-Math.exp(-dt*3));const x=me.x+Math.sin(me.yaw)*me.speed*dt,z=me.z+Math.cos(me.yaw)*me.speed*dt;if(clear(x,z,CALLER.radius*.6)){me.x=x;me.z=z;}else me.speed=0;}
    if(me.time>3.2)me.fade-=dt/CALLER.fade;
   }else{
    me.call*=Math.exp(-dt*4);me.speed*=Math.exp(-dt*5);
    if(!shown&&me.time>.4)return end();me.fade-=dt/CALLER.fade;
   }
   if(me.fade<=0)return end();
   return me;
  },
  snapshot:()=>met?{met,last,saved}:null
 };
}
