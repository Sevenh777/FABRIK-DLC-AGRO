import test from 'node:test';
import assert from 'node:assert/strict';
import * as T from 'three';
import {FIGURE,createNightFigure,figureDue,figureNight} from '../night-figure-001.js';
import {createFigureRig} from '../night-figure-model-001.js';
import {createDayClock,DAY} from '../day-cycle-001.js';
const rng=s=>()=>(s=(s*16807)%2147483647)/2147483647;
const make=(o={},old)=>createNightFigure({clear:()=>true,random:rng(7),...o},old);
const go=(f,s,{hour=22,nights=7,p={x:0,z:0},seen=()=>false,each}={})=>{for(let i=0;i<s*20;i++){const a=f.update(.05,hour,nights,p,seen);each?.(a);}return f.figure;};
test('só aparece à noite, da sétima noite em diante, e rareia depois da décima segunda',()=>{
 assert.equal(figureNight(12,9),0);assert.equal(figureNight(22,6),7);assert.equal(figureNight(2,6),7);
 for(let n=0;n<6;n++)assert(!figureDue(23,n));for(let n=6;n<12;n++)assert(figureDue(23,n));
 assert(!figureDue(23,12)&&!figureDue(23,13)&&figureDue(23,14));assert(!figureDue(9,8));
 assert.equal(go(make(),60,{nights:3}),null);assert.equal(go(make(),60,{hour:12}),null);
});
test('surge longe, fora da tela e nunca em lugar proibido',()=>{
 for(let s=1;s<40;s++){
  const f=make({random:rng(s),wild:x=>x<2,clear:(x,z)=>z>-9,view:(a,b)=>b.x>-11});const a=go(f,8,{seen:(x,z)=>z>4});if(!a)continue;
  const d=Math.hypot(a.x,a.z);assert(d>=FIGURE.dist[0]-.01&&d<=FIGURE.dist[1]+.01);assert(a.x<2&&a.x>-11&&a.z>-9&&a.z<=4);
 }
 assert.equal(go(make({view:()=>false}),30),null);assert.equal(go(make(),30,{p:{x:0,z:0,inside:true}}),null);
});
test('visto por alguns segundos, vai embora e não volta na mesma noite',()=>{
 const f=make();go(f,6);assert(f.figure);const seen=()=>true;let gone=0,closest=99;
 go(f,40,{seen,each:a=>{if(a)closest=Math.min(closest,Math.hypot(a.x,a.z));else gone++;}});
 assert.equal(f.met,1);assert(gone>100);assert(closest>=FIGURE.dist[0]-.1,'não se aproxima');assert.equal(go(f,120,{seen:()=>false}),null);
 assert(go(f,FIGURE.retry[1]+8,{nights:8}));
});
test('quem chega perto só vê ele correr para longe',()=>{
 for(let s=1;s<30;s++){
  const f=make({random:rng(s)});const a=go(f,6);assert(a);const p={x:a.x-4,z:a.z};let min=99;
  for(let i=0;i<160;i++){const q=f.update(.05,22,7,p,()=>true);if(!q)break;min=Math.min(min,Math.hypot(q.x-p.x,q.z-p.z));}
  assert(min>3,min);const q=f.figure;assert(!q||Math.hypot(q.x-p.x,q.z-p.z)>12);
 }
});
test('na fuga não atravessa obstáculo, e ao amanhecer some',()=>{
 const clear=(x,z)=>Math.hypot(x-14,z)>2.5&&Math.hypot(x+14,z)>2.5;
 for(let s=1;s<20;s++){const f=make({random:rng(s),clear});go(f,25,{seen:()=>true,each:a=>{if(a)assert(clear(a.x,a.z));}});}
 const f=make();go(f,6);assert(f.figure);assert.equal(go(f,16,{hour:6,nights:8}),null);
});
test('sem ninguém olhar, troca de lugar e continua disponível',()=>{
 const f=make();const a=go(f,6);go(f,FIGURE.patience+2);assert.equal(f.met,0);go(f,40);assert(f.figure&&f.figure!==a);
});
test('acorda o jogador uma única vez, sem contar outra noite',()=>{
 const f=make(),c=createDayClock({hour:21,nights:6});assert(!f.wakes(5)&&f.wakes(6));
 assert.equal(make({clear:()=>false}).stir({x:0,z:0},[{x:6,z:0}],6),null);
 assert(f.stir({x:0,z:0},[{x:6,z:0}],6));assert(c.stir(FIGURE.stir));assert.equal(c.nights,6);assert(!f.wakes(6));
 assert(c.canSleep&&c.sleep());assert.equal(c.nights,7);assert.equal(c.hour,DAY.wake);assert(!c.stir(9));
 // O que o save guarda basta para não repetir.
 const g=make({},JSON.parse(JSON.stringify(f.snapshot())));assert(!g.wakes(8));assert.equal(make().snapshot(),null);
 for(const old of [{},{met:-1,woke:'x',last:1.5},null])assert.equal(make({},old).snapshot(),null);
});
test('corpo em tamanho real, no chão, com juntas que dobram para o lado certo',()=>{
 const R=createFigureRig(new T.MeshBasicMaterial()),a={x:0,z:0,yaw:0,speed:0,state:'watch',gaze:0,seed:2},box=new T.Box3(),low=()=>{R.root.updateMatrixWorld(true);R.mesh.skeleton.update();R.mesh.computeBoundingBox();return box.copy(R.mesh.boundingBox);};
 for(let i=0;i<30;i++)R.pose(a,1/30,i/30);const h=low();const tall=(h.max.y-h.min.y)*1.86;assert(tall>2.1&&tall<2.4,String(tall));assert(Math.abs(h.min.y)<.03,String(h.min.y));
 for(const [speed,bend] of [[.95,.9],[5.4,2.1]]){
  Object.assign(a,{speed,state:'leave'});for(let i=0;i<60;i++)R.pose(a,1/30,i/30);
  for(let i=0;i<50;i++){R.pose(a,1/60,2+i/60);
   for(const s of ['E','D']){const knee=R.B['canela'+s].rotation.x,elbow=R.B['antebraco'+s].rotation.x;assert(knee>-.95&&knee<bend,s+' joelho '+knee);assert(elbow<=0&&elbow>-1.3,'cotovelo '+elbow);}
   if(i%10===0)assert(Math.abs(low().min.y)<.09,'pé '+low().min.y);}
 }
});
