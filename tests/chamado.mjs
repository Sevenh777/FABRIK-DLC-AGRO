import test from 'node:test';
import assert from 'node:assert/strict';
import * as T from 'three';
import {CALLER,callerDue,createNightCaller} from '../night-caller-001.js';
import {createNightFigure,guardSpot,FIGURE} from '../night-figure-001.js';
import {beckon,createCallerRig} from '../night-caller-model-001.js';
const rng=s=>()=>(s=(s*16807)%2147483647)/2147483647,ctx=(o={})=>({opened:true,lamps:[],home:{x:60,z:60},...o});
const make=(o={},old)=>createNightCaller({clear:()=>true,random:rng(7),...o},old);
const go=(f,s,{hour=22,nights=9,p={x:0,z:0},seen=()=>!!f.figure,c=ctx(),guard,each}={})=>{for(let i=0;i<s*20;i++){const a=f.update(.05,hour,nights,p,seen,c,guard);each?.(a);}return f.figure;};
const rise=(f,o={})=>go(f,8,{seen:()=>false,...o});
// Anda atrás dele, na velocidade do fazendeiro.
function follow(f,{s=60,c=ctx(),guard,each}={}){const p={x:0,z:0};rise(f,{c});for(let i=0;i<s*20;i++){const a=f.update(.05,22,9,p,()=>!!f.figure,c,guard);each?.(a,p);if(!a)break;const d=Math.hypot(a.x-p.x,a.z-p.z);if(a.seen>1.5&&!['vanish','scared'].includes(a.state)){p.x+=(a.x-p.x)/d*.155;p.z+=(a.z-p.z)/d*.155;}}return p;}
test('só em algumas noites, da décima em diante para quem abriu o objeto, ou da décima sexta',()=>{
 for(let n=0;n<40;n++){const k=n+1;assert.equal(callerDue(22,n,true),k>=10&&k%3===1);assert.equal(callerDue(22,n,false),k>=16&&k%3===1);assert(!callerDue(13,n,true));}
 for(const o of [{hour:13},{nights:4},{nights:10},{c:ctx({opened:false})},{c:ctx({calm:true})},{p:{x:0,z:0,inside:true}},{p:{x:0,z:0,vehicle:true}}])assert.equal(go(make(),40,o),null);
});
test('surge longe, fora da vista, longe das lanternas acesas, da casa e das lojas',()=>{
 let n=0;for(let s=1;s<60;s++){
  const c=ctx({lamps:[{x:14,z:0}],home:{x:-14,z:0},avoid:[{x:0,z:22}]}),a=rise(make({random:rng(s)}),{c,seen:(x,z)=>z>4});if(!a)continue;n++;
  const d=Math.hypot(a.x,a.z);assert(d>=CALLER.dist[0]-.01&&d<=CALLER.dist[1]+.01);
  assert(a.z<=4&&Math.hypot(a.x-14,a.z)>=CALLER.lamp&&Math.hypot(a.x+14,a.z)>=CALLER.home&&Math.hypot(a.x,a.z-22)>=CALLER.place);
 }
 assert(n>20,n);
});
test('perto de uma lanterna acesa ninguém aparece, e quem estava some',()=>{
 const c=ctx({lamps:[{x:3,z:0}]});assert.equal(go(make(),60,{c}),null);
 const f=make();assert(rise(f));assert.equal(go(f,3,{c,each:a=>a&&assert(a.state!=='retreat')}),null);
});
test('depois de visto levanta o braço; ignorado, se desfaz e não volta na mesma noite',()=>{
 const f=make();rise(f);assert(f.figure.call<.01);go(f,4);assert(f.figure.call>.8);assert.equal(f.met,1);
 let near=99;go(f,CALLER.bored+4,{each:a=>{if(a)near=Math.min(near,Math.hypot(a.x,a.z));}});assert(near>=CALLER.dist[0]-.1,'nunca se aproxima');
 assert.equal(f.figure,null);assert.equal(go(f,80),null);assert(go(f,CALLER.retry[1]+8,{nights:12,seen:()=>false}));
});
test('recua quando seguido, nunca encosta, e no fim alguém se põe no meio',()=>{
 for(let s=1;s<40;s++){
  const f=make({random:rng(s)}),g=createNightFigure({clear:()=>true,random:rng(s+50)}),seen=new Set();let min=99,last=null,at=null,p0=null;
  const p=follow(f,{guard:(foe,p)=>{const ok=g.guard(p,foe,9);if(ok){at={x:foe.x,z:foe.z};p0={...p};}return ok;},each:(a,p)=>{if(a){seen.add(a.state);min=Math.min(min,Math.hypot(a.x-p.x,a.z-p.z));last=a;}}});
  assert.equal(f.saved,1,`semente ${s}`);assert(seen.has('retreat')&&seen.has('scared'));assert(last.lures>=CALLER.lures);assert(min>4,min);assert.equal(f.figure,null);
  for(let i=0;i<80;i++)g.update(.05,22,9,p,()=>true);
  const w=g.figure;assert.equal(w.state,'guard');const d=q=>Math.hypot(w.x-q.x,w.z-q.z),D=Math.hypot(at.x-p0.x,at.z-p0.z);
  assert(d(at)<D&&d(p0)<D,'fica entre os dois');const t=Math.atan2(at.x-w.x,at.z-w.z)-w.yaw;assert(Math.abs(Math.atan2(Math.sin(t),Math.cos(t)))<.05,'de frente para ele');
  for(let i=0;i<20*40;i++)g.update(.05,22,9,p,()=>true);assert.equal(g.figure,null);
 }
});
test('sem caminho para quem protege, ele só recua mais algumas vezes e some',()=>{
 const f=make();let lures=0;follow(f,{s:120,guard:()=>false,each:a=>{if(a)lures=a.lures;}});assert.equal(f.figure,null);assert.equal(f.saved,0);assert(lures<=CALLER.most);
 const g=createNightFigure({clear:()=>false});assert.equal(g.guard({x:0,z:0},{x:7,z:0},9),false);assert.equal(g.figure,null);
});
test('ao recuar não atravessa obstáculo nem chega às lanternas acesas',()=>{
 const clear=(x,z)=>Math.hypot(x-16,z)>2.5&&Math.hypot(x+16,z)>2.5&&Math.hypot(x,z-16)>2.5,lamps=[{x:0,z:-26}];
 for(let s=1;s<25;s++)follow(make({random:rng(s),clear}),{c:ctx({lamps}),each:a=>{if(a){assert(clear(a.x,a.z));assert(Math.hypot(a.x,a.z+26)>CALLER.lamp-1.5);}}});
});
test('o outro não surge por conta própria na noite dele, e fica mais calmo depois',()=>{
 const f=createNightFigure({clear:()=>true,random:rng(3)});for(let i=0;i<1200;i++)assert.equal(f.update(.05,22,6,{x:0,z:0},()=>false,{hold:true}),null);
 for(let i=0;i<200;i++)f.update(.05,22,6,{x:0,z:0},()=>false,{calm:true});assert.equal(f.figure.patient,true);
 const to=guardSpot({x:0,z:0},{x:8,z:0});assert(to.x>4&&to.x<8&&Math.abs(Math.abs(to.z)-FIGURE.guard.aside)<1e-9);
});
test('guarda só o que precisa e aguenta registro estragado',()=>{
 assert.equal(make().snapshot(),null);const f=make();rise(f);go(f,2);assert.deepEqual(f.snapshot(),{met:1,last:10,saved:0});
 assert.equal(go(make({},f.snapshot()),60,{seen:()=>false}),null);
 for(const old of [null,7,'x',[],{met:-1,last:NaN,saved:'a'},{last:1e99}])assert(rise(make({},old)));
});
test('o corpo tem 2 m, peças móveis próprias e juntas no sentido certo',()=>{
 const r=createCallerRig(new T.MeshStandardMaterial()),a={speed:0,call:0,seed:0},P=n=>r.B[n].getWorldPosition(new T.Vector3());
 const pose=(o,k=90)=>{for(let i=0;i<k;i++)r.pose({...a,...o},.033,i*.033);r.root.updateMatrixWorld(true);};
 pose({});const box=new T.Box3().setFromObject(r.root,true),h=(box.max.y-box.min.y)*1.86;assert(h>1.88&&h<2.08,h);assert(Math.abs(box.min.y)<.03,box.min.y);
 for(const n of ['cabeca','bracoE','bracoD','antebracoE','antebracoD','maoE','maoD','coxaE','coxaD','canelaE','canelaD','peE','peD'])assert(r.B[n],n);
 // O gesto: a mão vai longe para o lado, volta ao peito, e isso se repete; depois há uma pausa.
 const rest=P('maoD');let wide=0,near=9,turns=0,was=false,low=9;
 for(let i=0;i<300;i++){r.pose({...a,call:1},.033,i*.033);r.root.updateMatrixWorld(true);if(i<10)continue;const q=P('maoD'),s=P('bracoD'),x=Math.abs(q.x);
  wide=Math.max(wide,x);if(q.y>.72)near=Math.min(near,x);low=Math.min(low,q.y);assert(r.B.antebracoD.rotation.x<0,'cotovelo dobra para a frente');assert(q.z>s.z-.12,'nunca para trás');
  const out=x>.42;if(was&&x<.24){turns++;was=false;}else if(out)was=true;}
 assert(wide>.45&&near<.24,`${wide} ${near}`);assert(turns>=5,`${turns} puxões`);assert(low<.74&&low>rest.y,'pausa com o braço meio abaixado');
 pose({call:0});assert(P('maoD').distanceTo(rest)<.03,'volta ao lado do corpo');
 let y=9;for(let i=0;i<120;i++){r.pose({...a,speed:3.7},.033,i*.033);r.root.updateMatrixWorld(true);for(const s of ['E','D']){const q=P('coxa'+s),k=P('canela'+s),f=P('pe'+s),t=(k.y-f.y)/(q.y-f.y);assert(k.z>=f.z+(q.z-f.z)*t-.02,'joelho à frente');y=Math.min(y,P('dedos'+s).y);}}
 assert(y>-.04,y);
});
test('o gesto é contínuo, sem trancos',()=>{
 let old=beckon(0);for(let t=0;t<30;t+=1/60){const g=beckon(t);for(const k of ['pull','hand','rest']){assert(g[k]>=0&&g[k]<=1);assert(Math.abs(g[k]-old[k])<.11,`${k} em ${t}`);}old=g;}
});
