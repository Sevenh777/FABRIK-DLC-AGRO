import test from 'node:test';
import assert from 'node:assert/strict';
import * as T from 'three';
import {DAWN,createDawnVisit} from '../dawn-visit-001.js';
import {createDwellerRig,createDawnVisitView,createDawnTraces} from '../dawn-visit-view-001.js';
import {createDayClock,DAY} from '../day-cycle-001.js';
const HOME={x:0,z:-4},PEG={stand:[{x:1.2,z:-1},{x:1.3,z:-1.5}],at:{x:1.5,y:.5,z:-2,yaw:0}};
const make=(old,o={})=>createDawnVisit({clear:()=>true,...o},old);
// Uma madrugada inteira, com o relógio de verdade. Devolve os estados por que passou.
function play(v,{p={x:0,z:-3},seen=()=>true,hour=DAWN.stir,s=120,peg=PEG,stop,each}={}){
 const clock=createDayClock({hour,nights:14}),path=[];
 for(let i=0;i<s*20;i++){clock.tick(.05);const q=typeof p==='function'?p(i*.05,v.figure):p,a=v.update(.05,clock.hour,q,seen,{sun:1,peg});each?.(a,clock.hour);if(!a)break;if(path.at(-1)!==a.state)path.push(a.state);if(a.state===stop)break;}
 return path;
}
const rise=(v,o={})=>v.appear({x:0,z:-3},[{x:0,z:0}],14,HOME,true,o);
test('só quando tudo está pronto, e uma vez só',()=>{
 const v=make();assert(!v.due(14,false));assert(v.due(14,true));assert(rise(v));
 assert.deepEqual(play(v),['wait','turn','hands','meet','hat','carry','place','rest','farewell','leave']);
 assert.equal(v.figure,null);assert.equal(v.done,15);assert(!v.due(40,true));assert.equal(rise(v),null);
});
test('a virada espera o sol e só acontece diante do jogador',()=>{
 const v=make();rise(v);play(v,{each:(a,h)=>a?.state==='turn'&&assert(h>=DAWN.light)});
 const blind=make();rise(blind);assert.deepEqual(play(blind,{seen:()=>false,s:200}),['wait']);
 assert.equal(blind.done,0);assert.equal(blind.figure,null);assert(!blind.due(14,true),'na mesma madrugada não volta');assert(blind.due(15,true));
 const gone=make();rise(gone);play(gone,{p:t=>({x:t<3?0:60,z:-3})});assert.equal(gone.done,0);
});
test('ir embora no meio, ou voltar a dormir, não perde nada nem prende ninguém',()=>{
 const v=make();rise(v);play(v,{p:(t,a)=>({x:a?.state==='meet'?80:0,z:-3})});assert.equal(v.done,15);assert.equal(v.figure,null);
 const w=make();rise(w);play(w,{stop:'turn'});w.cancel();assert.equal(w.figure,null);assert.equal(w.done,0);assert(w.due(15,true));
});
test('o jogador é acordado poucas vezes, e quem está de pé também pode ver',()=>{
 const v=make();for(let n=10;n<10+DAWN.wakes;n++){assert(v.wakes);v.appear({x:0,z:-3},[{x:0,z:0}],n,HOME,true);v.cancel();}
 assert(!v.wakes);assert(v.appear({x:0,z:8},[{x:0,z:0}],30,HOME));assert.equal(make().appear({x:0,z:1},[],3,HOME),null);
});
test('o chapéu sai da cabeça, fica no lugar, e sem caminho livre a cena segue',()=>{
 const v=make();rise(v);let hat=0,down=0;play(v,{each:a=>{if(!a)return;assert(a.hat>=hat-1e-9&&a.down>=down-1e-9);hat=a.hat;down=a.down;if(a.state==='place')assert(Math.hypot(a.x-PEG.stand[1].x,a.z-PEG.stand[1].z)<.06);}});
 assert.equal(hat,1);assert.equal(down,1);
 const w=make();rise(w);assert.deepEqual(play(w,{peg:null}),['wait','turn','hands','meet','hat','farewell','leave']);assert.equal(w.done,15);
 const shut=make(null,{clear:(x,z)=>Math.hypot(x,z)<.5});rise(shut);play(shut,{peg:null});assert.equal(shut.done,15);assert.equal(shut.figure,null);
});
test('sai andando para longe da casa e do jogador, no passo de quem não tem pressa',()=>{
 for(const p of [{x:0,z:-3},{x:3,z:1},{x:-4,z:3}]){const v=make();rise(v);let a0=null,last=null,prev=null;play(v,{p,each:a=>{if(!a)return;if(prev)assert(Math.hypot(a.x-prev.x,a.z-prev.z)<=DAWN.walk*.05+1e-6);prev={x:a.x,z:a.z};if(a.state==='leave'){a0??=prev;last=prev;}}});
  assert(Math.hypot(last.x-HOME.x,last.z-HOME.z)>Math.hypot(a0.x-HOME.x,a0.z-HOME.z)+1.5);assert(Math.hypot(last.x-a0.x,last.z-a0.z)>=DAWN.leave);}
});
test('save: guarda que já foi; estragado ou antigo começa do zero',()=>{
 const v=make();assert.equal(v.snapshot(),null);rise(v);play(v);const s=JSON.parse(JSON.stringify(v.snapshot()));assert.deepEqual(s,{done:15,tries:1,last:15});assert.equal(make(s).done,15);
 for(const bad of [undefined,null,{},[],'x',7,{done:-1,tries:'a',last:NaN},{done:1.5}])assert.equal(make(bad).done,0);
});
test('acordar de madrugada não conta uma noite a mais',()=>{
 const c=createDayClock({hour:22,nights:14});assert(c.stir(DAWN.stir));assert.equal(c.nights,14);assert(DAWN.stir<DAY.dawn);for(let i=0;i<60;i++)c.tick(1);assert.equal(c.nights,15);
});
const rig=()=>createDwellerRig(new T.MeshStandardMaterial()),act=(s,o={})=>({state:s,time:0,speed:0,gaze:0,hat:0,down:0,gone:0,light:1,seed:3.7,...o}),at=b=>b.getWorldPosition(new T.Vector3());
test('gestos: mãos à frente, chapéu da cabeça ao peito e ao barril, sem trancos',()=>{
 const r=rig(),B=r.B,peg={x:.15,y:.55,z:.45,yaw:0};let t=0;const run=(s,n,f=()=>({}))=>{let prev=null,jump=0;for(let i=0;i<n;i++){r.pose(act(s,{time:i/30,...f(i/30)}),1/30,t+=1/30,peg);r.root.updateMatrixWorld(true);const h=at(B.maoD);if(prev&&i>1)jump=Math.max(jump,h.distanceTo(prev));prev=h;}return jump;};
 assert(run('turn',60)<.03);assert(run('hands',75)<.045);for(const s of ['E','D']){const h=at(B['mao'+s]);assert(h.z>.10&&h.y>.5&&h.y<.8,`${h.toArray()}`);}
 run('meet',40);const head=at(B.chapeu);assert(head.y>.85);
 const k=x=>{const q=Math.min(1,x/1.7);return q*q*(3-2*q);};assert(run('hat',138,x=>({hat:k(x)}))<.075);const chest=at(B.chapeu);assert(chest.z>.10&&chest.y<.72,`${chest.toArray()}`);
 assert(at(B.maoD).distanceTo(chest)<.16,'a mão segura a aba');
 run('place',62,x=>({hat:1,down:Math.min(1,x/3*1.45)}));assert(at(B.chapeu).distanceTo(new T.Vector3(peg.x,peg.y,peg.z))<.01);
});
test('andando, os pés ficam no chão e cada perna vai com o braço contrário',()=>{
 const r=rig(),B=r.B;let low=9,same=0,n=0;for(let i=0;i<240;i++){r.pose(act('leave',{speed:DAWN.walk,hat:1,down:1}),1/60,i/60,null);r.root.updateMatrixWorld(true);if(i<90)continue;low=Math.min(low,at(B.peE).y,at(B.peD).y);const leg=at(B.peE).z-at(B.peD).z,arm=at(B.maoE).z-at(B.maoD).z;if(Math.abs(leg)>.12){n++;if(leg*arm>0)same++;}}
 assert(low>.02,low);assert(n>20&&same<n*.1,`${same}/${n}`);
});
test('visão: um corpo de cada vez antes e depois; no fim nada sobra, e as marcas têm luz e chapéu',()=>{
 const scene=new T.Scene(),v=createDawnVisitView(scene,{ground:()=>0}),show=()=>['Vulto ao amanhecer','Homem de chapéu'].map(n=>scene.getObjectByName(n).visible);
 v.update(.1,null);assert.equal(scene.children.length,0,'nada é montado antes da hora');
 const a={x:0,z:0,yaw:0,...act('wait',{light:0})};v.update(.1,a);assert.deepEqual(show(),[true,false]);
 v.update(.1,{...a,state:'turn',time:3,light:.5});assert.deepEqual(show(),[true,true]);v.update(.1,{...a,state:'hands',light:1});assert.deepEqual(show(),[false,true]);
 v.update(.1,null);assert.deepEqual(show(),[false,false]);
 const q=createDawnTraces(scene,{hat:{x:1,y:.5,z:1,yaw:0},grave:{x:5,y:0,z:5}});q.update(.1,1);assert(q.cap.geometry.attributes.position.count>200);assert(q.root.getObjectByName('Chama'));assert(q.root.getObjectByName('Flores frescas'));
 let lights=0;scene.traverse(o=>{if(o.isLight)lights++;});assert.equal(lights,0);createDawnTraces(new T.Scene(),{hat:{x:0,y:0,z:0,yaw:0},grave:null}).update(.1,1);
});
