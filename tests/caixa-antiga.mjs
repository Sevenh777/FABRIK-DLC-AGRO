import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import * as T from 'three';
import {KEEP,KEEP_ITEMS,LETTER,createKeepsake,keepDue} from '../keepsake-001.js';
import {keepsake as model} from '../modelos/caixa-antiga.js';
import {CABIN,houseBlocks} from '../campaign-arrival-001.js';
const gradient={addColorStop(){}},ink=[];
const g2=new Proxy({measureText:t=>({width:t.length*26}),createRadialGradient:()=>gradient,createLinearGradient:()=>gradient,fillText:t=>ink.push(t)},{get:(o,k)=>o[k]??(()=>{}),set:()=>true});
globalThis.document={createElement:()=>({width:0,height:0,getContext:()=>g2,style:{}}),createElementNS:()=>({addEventListener(){},removeEventListener(){},style:{}})};
const {createKeepsakeView}=await import('../keepsake-view-001.js');
const AREA={u0:.02,u1:.82,v0:.04,v1:.96};
const scene=(aspect=2.16)=>{const inside=new T.Group();inside.position.set(20,.262,-8);inside.rotation.y=.7;const v=createKeepsakeView(inside,{wood:null,photo:'x'}),camera=new T.PerspectiveCamera(47,aspect,.05,100);
 const aim=a=>{const q=v.frame(camera,a);camera.position.copy(q.position);camera.up.set(0,1,0);camera.lookAt(q.target);camera.updateMatrixWorld();};return {inside,v,camera,aim};};
const run=(s,seconds,wide,held,a=AREA)=>{for(let i=0;i<seconds*30;i++){s.aim(a);s.v.update(1/30,wide,held,s.camera,a);}s.inside.updateMatrixWorld(true);};
const rect=(s,o)=>{const b={x0:9,x1:-9,y0:9,y1:-9},p=new T.Vector3();o.traverse(m=>{if(!m.isMesh)return;const a=m.geometry.attributes.position;for(let i=0;i<a.count;i++){p.fromBufferAttribute(a,i).applyMatrix4(m.matrixWorld).project(s.camera);b.x0=Math.min(b.x0,p.x);b.x1=Math.max(b.x1,p.x);b.y0=Math.min(b.y0,p.y);b.y1=Math.max(b.y1,p.y);}});return b;};
test('aparece só de dia, depois do encontro, e de qualquer jeito na décima terceira noite',()=>{
 assert(!keepDue(8,6,true));assert(keepDue(8,7,true));assert(!keepDue(8,9,false));assert(keepDue(8,13,false));assert(!keepDue(22,9,true));assert(!keepDue(2.7,9,true));
 const k=createKeepsake();assert(!k.update(8,7,true,false),'não surge à vista');assert(!k.here);assert(k.update(8,7,true,true));assert(!k.update(8,8,true,true),'avisa uma vez');assert(k.here);
});
test('o save guarda o que importa e aguenta campo estragado',()=>{
 const k=createKeepsake();assert.equal(k.snapshot(),null);assert(!k.open());k.update(8,7,true,true);assert(k.open());
 const b=createKeepsake(JSON.parse(JSON.stringify(k.snapshot())));assert(b.here&&b.opened);
 for(const old of [null,{},{opened:true},{here:1},{here:'sim',opened:true}]){const q=createKeepsake(old);assert(!q.here&&!q.opened);}
});
test('fica em cima da cama e se alcança do chão livre ao lado',()=>{
 const site={x:0,z:0,s:0,c:1,yaw:0};assert(houseBlocks(site,KEEP.spot.x,KEEP.spot.z));const k=createKeepsake({here:true});
 assert(k.near(-.34,-.42)&&!houseBlocks(site,-.34,-.42));assert(!k.near(.8,1));assert(KEEP.spot.z>CABIN.back);
 const s=scene();s.v.update(.1,false,null);const b=new T.Box3();s.v.root.rotation.y=Math.PI/2;s.inside.position.set(0,0,0);s.inside.rotation.y=0;s.inside.updateMatrixWorld(true);b.setFromObject(s.v.lid);
 assert(b.min.x>-1.64&&b.max.x<-.93&&b.min.z>-1.2&&b.max.z<-.20,JSON.stringify(b));
});
test('tamanho real, peças móveis nos próprios pivôs e peso de arquivo',()=>{
 const s=scene();s.v.root.rotation.y=0;s.inside.rotation.y=0;s.inside.updateMatrixWorld(true);const b=new T.Box3().setFromObject(s.v.root.getObjectByName('Corpo da caixa')),z=b.getSize(new T.Vector3()).multiplyScalar(186);
 assert(Math.abs(z.x-45)<2.5&&Math.abs(z.z-30)<2.5,JSON.stringify(z));
 for(const n of ['Tampa da caixa','Fecho','Alça','Medalha','Corda'])assert(s.v.root.getObjectByName(n),n);assert(Math.abs(model.Lid.at[1]*186-14.2)<.5);
 run(s,2,true,null);assert(s.v.lid.rotation.x<-1.7);assert.equal(s.v.openness,1);run(s,2,false,null);assert.equal(Math.abs(s.v.lid.rotation.x),0);
 assert(fs.statSync(new URL('../modelos/caixa-antiga.js',import.meta.url)).size<450e3);assert(fs.statSync(new URL('../modelos/foto-antiga.webp',import.meta.url)).size<120e3);
});
test('cada objeto sobe inteiro para a parte livre da tela e volta ao lugar',()=>{
 for(const [aspect,a] of [[2.16,AREA],[.46,{u0:.03,u1:.97,v0:.04,v1:.84}]]){
  const s=scene(aspect);run(s,2,true,null,a);const all=rect(s,s.v.root.getObjectByName('Corpo da caixa'));assert(all.x0>-1.02&&all.x1<1.02&&all.y0>-1.02,'caixa na tela '+JSON.stringify(all));
  for(const id of KEEP_ITEMS){
   const home=s.v.items[id].g.position.clone();run(s,1.5,true,id,a);const r=rect(s,s.v.items[id].g);
   assert(r.x0>a.u0*2-1.06&&r.x1<a.u1*2-.94&&r.y0>1.0-a.v1*2-.08&&r.y1<1.08-a.v0*2,id+' '+JSON.stringify(r));assert(Math.max((r.x1-r.x0)/2/(a.u1-a.u0),(r.y1-r.y0)/2/(a.v1-a.v0))>.55,id+' grande');
   run(s,1,true,null,a);assert(s.v.items[id].g.position.distanceTo(home)<1e-6,id);assert.equal(s.v.items[id].g.scale.x,1);
  }
 }
});
test('a carta traz o texto inteiro e a pagina tem um botão por objeto',()=>{
 for(const t of LETTER)assert(ink.includes(t),t);const html=fs.readFileSync(new URL('../index.html',import.meta.url),'utf8');for(const id of KEEP_ITEMS)assert(html.includes('id="keep-'+id+'"'));assert(html.includes('id="keepClose"'));
});
