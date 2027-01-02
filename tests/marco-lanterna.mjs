import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import * as T from 'three';
import {POSTS,POST,POST_STEPS,createPosts} from '../lantern-post-001.js';
import {createPostView} from '../lantern-post-view-001.js';
const open={free:()=>true,kept:()=>true};
test('três postes afastados entre si, cada um no lugar livre mais perto',()=>{
 const p=createPosts(null,open);assert.equal(p.list.length,3);for(const [i,q] of p.list.entries()){assert.equal(q.x,POSTS[i].x);assert.equal(q.z,POSTS[i].z);assert.equal(q.step,0);}
 for(const a of POSTS)for(const b of POSTS)if(a!==b)assert(Math.hypot(a.x-b.x,a.z-b.z)>40);
 const q=createPosts(null,{free:(x,z)=>!(Math.abs(x-POSTS[0].x)<3),kept:()=>true}).list[0];assert(Math.abs(q.x-POSTS[0].x)===3&&q.z===POSTS[0].z);
});
test('quatro partes na ordem, e aceso não pede mais nada',()=>{
 const p=createPosts(null,open),q=p.list[1];assert.equal(p.near(q.x+1,q.z+1),q);assert.equal(p.near(q.x+POST.reach,q.z+.5),null);
 for(const name of POST_STEPS){assert.equal(p.label(q),name);assert(p.work(q));}
 assert(!p.work(q));assert.equal(p.label(q),null);assert.equal(p.near(q.x,q.z+1),null);assert.equal(p.lit,1);
});
test('o save guarda lugar e conserto, aguenta campo estragado e terreno ocupado',()=>{
 const p=createPosts(null,open);p.work(p.list[0]);p.work(p.list[2]);p.work(p.list[2]);const old=JSON.parse(JSON.stringify(p.snapshot()));
 const b=createPosts(old,{free:()=>false,kept:()=>true});assert.deepEqual(b.snapshot(),p.snapshot(),'não muda de lugar por causa de algo parado perto');
 for(const bad of [undefined,{},{at:5},{at:[null,[1],['a','b',9]]}])assert.deepEqual(createPosts(bad,open).list.map(q=>[q.x,q.z,q.step]),POSTS.map(q=>[q.x,q.z,0]));
 assert.equal(createPosts({at:[[5,5,99]]},open).list[0].step,4);
 const none=createPosts(old,{free:()=>false,kept:()=>false});assert.equal(none.list.length,0);assert.deepEqual(none.snapshot(),p.snapshot(),'sem lugar hoje, o feito continua guardado');
});
test('tamanho real, pivôs próprios e a lanterna vai do chão ao braço',()=>{
 const scene=new T.Scene(),p=createPosts(null,open),v=createPostView(scene,()=>.1),q=p.list[0],s=v.add(q),camera=new T.PerspectiveCamera();camera.position.set(q.x,1,q.z+3);
 const run=(sec,night=1)=>{for(let i=0;i<sec*30;i++)v.update(1/30,night,camera);scene.updateMatrixWorld(true);},size=n=>new T.Box3().setFromObject(s.root.getObjectByName(n),true);
 run(.1);for(const n of ['Base de pedras','Poste','Travessa','Lanterna','Corda partida','Remendo'])assert(s.root.getObjectByName(n),n);
 let b=size('Corpo da lanterna');assert(b.min.y>.10&&b.min.y<.12,'caída no chão '+b.min.y);assert(s.top.rotation.z<-.1&&!s.flame.visible);
 const height=()=>{const a=new T.Box3().setFromObject(s.root.getObjectByName('Travessa'),true);return (a.max.y-.1)*1.86;};const low=height();
 for(let i=0;i<4;i++){assert(!v.busy(q));p.work(q);assert(v.busy(q));run(2);assert(!v.busy(q));}
 assert(height()>low&&Math.abs(height()-1.60)<.03,String(height()));assert(Math.abs(s.top.rotation.z)<1e-6&&s.flame.visible&&s.pool.visible);
 b=size('Corpo da lanterna');assert((b.min.y-.1)*1.86>.7&&(b.max.y-.1)*1.86<1.4,JSON.stringify(b));
 run(.1,0);assert(!s.pool.visible,'de dia não há luz no chão');
 let lights=0;scene.traverse(o=>{if(o.isLight)lights++;});assert.equal(lights,0,'nenhuma luz nova na cena');
 assert(fs.statSync(new URL('../modelos/marco-lanterna.js',import.meta.url)).size<520e3);
});
test('partida já consertada abre com a lanterna no alto',()=>{
 const scene=new T.Scene(),p=createPosts({at:[[20,20,4]]},open),v=createPostView(scene,()=>0),s=v.add(p.list[0]);scene.updateMatrixWorld(true);assert(!v.busy(p.list[0]));assert(s.lantern.position.y>.5&&s.flame.visible);
});
