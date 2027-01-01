import fs from 'node:fs';
import assert from 'node:assert/strict';
import test from 'node:test';
import * as T from 'three';
import {createTracks,CONTACTS} from '../tracks-001.js';

const make=(ground=()=>({y:0,kind:1,k:1}),capacity=60)=>{const scene=new T.Scene(),t=createTracks(scene,{ground,capacity});return {t,scene};};
// Quinas de cada marca viva: [[x,y,z],...], ordem de criação.
const marks=t=>{const d=t.mesh.geometry.attributes.position.data.array,out=[];
 for(let i=0;i<d.length;i+=28)if(d[i+6]>0)out.push({serial:d[i+5],p:[0,1,2,3].map(k=>[...d.slice(i+k*7,i+k*7+3)])});
 return out.sort((a,b)=>a.serial-b.serial);};
const one=[{x:0,z:0,w:.3,kind:'tyre'}];

test('a faixa acompanha o pneu sem buracos e com a largura certa',()=>{
 const {t}=make();for(let i=0;i<=60;i++)t.roll('a',{x:0,z:i*.05,yaw:0},one);
 const m=marks(t);assert(m.length>=8);
 for(let i=1;i<m.length;i++)for(const k of [0,1])m[i].p[k].forEach((v,c)=>assert(Math.abs(v-m[i-1].p[k+2][c])<1e-5));
 assert(Math.abs(m.at(-1).p[2][2]-3)<.03);
 for(const {p} of m)assert(Math.abs(Math.hypot(p[0][0]-p[1][0],p[0][2]-p[1][2])-.3)<1e-5);
});
test('o total de marcas é fixo e a mais antiga é reaproveitada',()=>{
 const {t,scene}=make();for(let i=0;i<4000;i++)t.roll('a',{x:0,z:i*.05,yaw:0},one);
 const s=t.state();assert.equal(s.live,60);assert(s.serial>400);assert.equal(scene.children.length,1);
 assert(Math.min(...marks(t).map(m=>m.serial))===s.serial-59);
});
test('parado não gasta marcas; trocar de lugar e sair do chão não riscam o caminho',()=>{
 const {t}=make();for(let i=0;i<20;i++)t.roll('a',{x:0,z:i*.05,yaw:0},one);
 const n=t.state().serial;for(let i=0;i<200;i++)t.roll('a',{x:0,z:.95,yaw:0},one);assert.equal(t.state().serial,n);
 t.roll('a',{x:20,z:20,yaw:0},one);t.roll('a',{x:20,z:20.05,yaw:0},one);
 t.lift('a');t.roll('a',{x:20,z:22,yaw:0},one);
 for(const {p} of marks(t))assert(Math.hypot(p[0][0]-p[2][0],p[0][2]-p[2][2])<.5);
});
test('água e piso não recebem marca, e o rastro some onde o chão mudou',()=>{
 let kind=1,y=0;const {t}=make((x,z)=>z>2?{y:0,kind:0,k:0}:{y,kind,k:.5});
 for(let i=0;i<=60;i++)t.roll('a',{x:0,z:i*.05,yaw:0},one);
 assert(marks(t).every(m=>m.p.every(p=>p[2]<=2.06)));assert(t.state().live);
 for(let i=0;i<5;i++)t.tick();assert(t.state().live);
 y=-.2;for(let i=0;i<5;i++)t.tick();assert.equal(t.state().live,0);assert.equal(marks(t).length,0);
});
test('dar ré começa outra faixa em vez de torcer a anterior',()=>{
 const {t}=make();for(let i=0;i<=20;i++)t.roll('a',{x:0,z:i*.05,yaw:0},one);for(let i=20;i>=0;i--)t.roll('a',{x:0,z:i*.05,yaw:0},one);
 for(const {p} of marks(t))assert(Math.abs(Math.hypot(p[2][0]-p[3][0],p[2][2]-p[3][2])-.3)<1e-5);
});
test('a pegada usa a largura inteira do desenho e espelha o outro pé',()=>{
 const {t}=make();t.stamp(1,2,.4,{w:.1,length:.2});t.stamp(2,2,.4,{w:.1,length:.2,flip:true});
 const d=t.mesh.geometry.attributes.position.data.array,u=n=>[d[n*28+3],d[n*28+10]];
 const [a,b]=u(0),[c,e]=u(1);assert(b-a>.2);assert(Math.abs(a-e)<1e-6&&Math.abs(b-c)<1e-6);
});
test('todo veículo tem contatos válidos',()=>{
 for(const [id,list] of Object.entries(CONTACTS)){assert(list.length,id);for(const c of list)assert(c.w>0&&['tyre','knob','belt'].includes(c.kind)&&Number.isFinite(c.x+c.z),id);}
});
test('o rastro é sempre desenhado depois da terra lavrada, de qualquer ângulo da câmera',()=>{
 const {t}=make(),soil=fs.readFileSync(new URL('../agriculture-visual-001.js',import.meta.url),'utf8').match(/m\.renderOrder=(-?[\d.]+);\n\s*m\.name='agro-soil-'/);
 assert(t.mesh.renderOrder>Number(soil[1])&&t.mesh.renderOrder<0);
});
