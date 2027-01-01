import test from 'node:test';
import assert from 'node:assert/strict';
import * as T from 'three';
import {FISH,FISHING,castSpot,waterKind,pickFish,fishValue,createFishing,createBasket} from '../pesca-001.js';
import {createFish} from '../pesca-peixes-001.js';
import {rodPose,createFishingView} from '../pesca-visual-001.js';
import {createCampaign} from '../campaign-001.js';

const dt=1/60,seq=(...list)=>{let i=0;return ()=>list[i++%list.length];};
const until=(f,phase,act=()=>{},max=60)=>{const seen=[];for(let t=0;t<max&&f.state.phase!==phase&&f.state.phase!=='idle';t+=dt){act(f.state);seen.push(...f.update(dt));}return seen;};
// Até fisgar um peixe escolhido.
function hooked(id){
 const f=createFishing({random:seq(.3,.7,.5,.2,.9)});f.cast({x:0,z:3,distance:3,water:'lake'});until(f,'bite');assert.equal(f.state.phase,'bite');
 f.tap();Object.assign(f.state.fish,{id,fight:FISH[id].fight});until(f,'reel');assert.equal(f.state.phase,'reel');return f;
}

test('só dá para pescar perto de água funda, e a boia nunca cai no seco',()=>{
 const lake=(x,z)=>z<-2&&z>-9&&Math.abs(x)<5?.4:0;
 const spot=castSpot({x:0,z:0,yaw:0},lake);assert.ok(spot);assert.ok(lake(spot.x,spot.z)>=FISHING.depth);assert.ok(spot.distance<=FISHING.reach+.01);
 assert.ok(castSpot({x:0,z:0,yaw:Math.PI},lake),'de costas também acha a água');
 assert.equal(castSpot({x:0,z:3,yaw:0},lake),null);assert.equal(castSpot({x:0,z:0,yaw:0},()=>.1),null,'poça rasa não tem peixe');
 assert.equal(castSpot({x:0,z:0,yaw:0},lake,(x,z)=>z<-1&&z>-1.6),null,'não lança através de parede');
});
test('rio e lago são reconhecidos, mesmo em diagonal estreita',()=>{
 assert.equal(waterKind({x:0,z:0},(x,z)=>Math.hypot(x,z)<10?.4:0),'lake');
 assert.equal(waterKind({x:0,z:0},(x,z)=>Math.abs(z)<1.6?.4:0),'river');
 assert.equal(waterKind({x:0,z:0},(x,z)=>Math.abs(x-z)<1.5?.4:0),'river');
});
test('puxar antes da hora espanta, demorar perde, e nada acontece sem o jogador',()=>{
 const spot={x:0,z:3,distance:3,water:'lake'};
 let f=createFishing({random:()=>.5});f.cast(spot);until(f,'wait');f.tap();assert.equal(f.state.phase,'lost');assert.equal(f.state.why,'early');
 f=createFishing({random:()=>.5});f.cast(spot);until(f,'lost');assert.equal(f.state.why,'late');until(f,'idle');assert.equal(f.active,false);
});
test('a espera fica na faixa combinada e a mordida dá tempo de reagir',()=>{
 for(const r of [0,.5,.999]){const f=createFishing({random:()=>r});f.cast({x:0,z:3,distance:3,water:'river'});until(f,'wait');let t=0;while(f.state.phase==='wait'&&t<30){f.update(dt);t+=dt;}assert.ok(t>=FISHING.wait[0]-.1&&t<=FISHING.wait[1]+.1,'espera '+t);}
 assert.ok(FISHING.bite>=1.2);
});
test('recolher soltando nos puxões ganha todos os peixes',()=>{
 for(const id of Object.keys(FISH)){const f=hooked(id);let t=0;while(f.state.phase==='reel'&&t<60){f.hold(!f.state.surge&&f.state.tension<.75);f.update(dt);t+=dt;}assert.equal(f.state.phase,'catch',id);assert.ok(t<25,id+' demorou '+t.toFixed(1));}
});
test('segurar sem parar arrebenta a linha dos fortes e largar perde o peixe',()=>{
 for(const id of ['dourado','pintado']){const f=hooked(id);f.hold(true);until(f,'lost',()=>{},40);assert.equal(f.state.why,'snap',id);}
 const f=hooked('tucunare');f.hold(false);until(f,'lost',()=>{},60);assert.equal(f.state.why,'away');
});
test('sair no meio não entrega peixe; sair com ele na mão entrega uma vez',()=>{
 const f=hooked('tilapia');assert.equal(f.stop()??null,null);
 const g=hooked('tilapia');until(g,'catch',s=>g.hold(!s.surge&&s.tension<.75));const fish=g.stop();assert.equal(fish.id,g.state.fish?.id??fish.id);assert.equal(g.stop()??null,null);
});
test('cada água sorteia só os seus peixes, com peso e preço na tabela',()=>{
 let n=1;const random=()=>(n=n*16807%2147483647)/2147483647;
 for(const water of ['river','lake']){const got=new Set();for(let i=0;i<800;i++){const q=pickFish(water,random),F=FISH[q.id];got.add(q.id);assert.ok(F[water]>0);assert.ok(q.kg>=F.kg[0]-.01&&q.kg<=F.kg[1]+.01);assert.equal(q.value,fishValue(q.id,q.kg));assert.ok(Number.isInteger(q.value)&&q.value>0);}
  assert.deepEqual([...got].sort(),Object.keys(FISH).filter(k=>FISH[k][water]>0).sort());}
});
test('o cesto vai no save da Carreira só quando tem peixe e o mercado paga uma vez',()=>{
 const c=createCampaign(null);assert.equal('fish' in c.state(),false,'save de quem não pesca fica igual');
 const cash=c.state().cash;c.keepFish({id:'dourado',value:20});c.keepFish({id:'lambari',value:1});
 const again=createCampaign(JSON.parse(JSON.stringify(c.state())));assert.equal(again.basket().count,2);assert.equal(again.basket().value,21);
 assert.equal(again.sellFish(),21);assert.equal(again.state().cash,cash+21);assert.equal(again.sellFish(),0);assert.equal('fish' in again.state(),false);
});
test('cesto estragado no save não quebra a partida nem dá dinheiro',()=>{
 for(const old of [null,5,'x',[],{baleia:[3,900]},{dourado:[-1,50]},{dourado:['a','b']},{dourado:[NaN,Infinity]}])assert.equal(createBasket(old).value(),0,JSON.stringify(old));
});
test('peixes: tamanho um, boca na origem, sem ponto inválido e leves',()=>{
 for(const id of Object.keys(FISH)){const q=createFish(id),p=q.mesh.geometry.attributes.position;q.swim(1.3,.3);for(const v of p.array)assert.ok(Number.isFinite(v),id);
  const b=new T.Box3().setFromObject(q.root),z=b.getSize(new T.Vector3()).z;assert.ok(z>.9&&z<1.1,id+' '+z);assert.ok(b.max.z<.05);assert.ok((q.mesh.geometry.index?.count??p.count)/3<1600,id);}
});
test('a vara passa de uma fase a outra sem salto',()=>{
 const end=rodPose({phase:'cast',t:FISHING.cast,tension:0},0).pose.slice(),wait=rodPose({phase:'wait',t:0,tension:0},0).pose.slice();end.forEach((v,i)=>assert.ok(Math.abs(v-wait[i])<.03));
 let old=null;for(let t=0;t<=FISHING.cast;t+=dt){const p=rodPose({phase:'cast',t,tension:0},0).pose.slice();if(old)p.forEach((v,i)=>assert.ok(Math.abs(v-old[i])<.35,'pulo em '+t.toFixed(2)));old=p;}
});
test('molinete e manivela têm eixo próprio, a linha liga a ponta à boia e tudo some no fim',()=>{
 const scene=new T.Scene(),v=createFishingView(scene),camera=new T.PerspectiveCamera();camera.position.set(0,1,-2);const f=createFishing({random:seq(.3,.7,.5,.2,.9)}),spot={x:0,y:0,z:3,distance:3,water:'lake'};
 const q={at:{x:0,y:0,z:0},heading:0,farmer:null,eye:.9,spot,camera};f.cast(spot);let turned=0,was=v.crank.rotation.x,t=0;
 while(f.active&&t<60){if(f.state.phase==='bite')f.tap();if(f.state.phase==='reel')f.hold(!f.state.surge&&f.state.tension<.75);f.update(dt);if(!f.active)break;const end=v.update(dt,f.state,q);assert.ok([end.x,end.y,end.z].every(Number.isFinite));turned+=Math.abs(v.crank.rotation.x-was);was=v.crank.rotation.x;t+=dt;}
 assert.ok(turned>6);assert.ok(v.fish);v.hide();assert.equal(v.root.visible,false);assert.equal(v.fish,null);
});
