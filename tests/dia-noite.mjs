import test from 'node:test';
import assert from 'node:assert/strict';
import * as T from 'three';
import {DAY,createDayClock,clockText,dayLook,nightness,skyArc} from '../day-cycle-001.js';
import {MARKS,marksAt,marksPath} from '../night-marks-001.js';
import {createNightLamp} from '../night-lamp-001.js';
import {unlit,dimUnlit} from '../unlit-001.js';
const run=(c,s)=>{for(let i=0;i<s*10;i++)c.tick(.1);};
test('partida nova e save antigo começam de manhã, sem noites contadas',()=>{
 for(const old of [undefined,null,{},{hour:'x',nights:-2},{hour:24},{hour:NaN}]){const c=createDayClock(old);assert.equal(c.hour,DAY.start);assert.equal(c.nights,0);}
});
test('o dia inteiro dura o combinado e cada amanhecer conta uma noite',()=>{
 const c=createDayClock({hour:6,nights:0});run(c,DAY.light);assert(Math.abs(c.hour-18)<.05,c.hour);
 run(c,DAY.dark);assert(Math.abs(c.hour-6)<.05,c.hour);run(c,2);assert.equal(c.nights,1);
 run(c,(DAY.light+DAY.dark)*3);assert.equal(c.nights,4);
});
test('um quadro longo não perde nem duplica o amanhecer',()=>{
 const c=createDayClock({hour:5.9,nights:2});c.tick(60);assert.equal(c.nights,3);assert(c.hour>6&&c.hour<7);
 const d=createDayClock({hour:23.99,nights:0});d.tick(5);assert(d.hour>=0&&d.hour<1);assert.equal(d.nights,0);d.tick(NaN);d.tick(-4);assert(d.hour<1);
});
test('dormir só à noite, conta uma noite e acorda depois do amanhecer',()=>{
 const c=createDayClock({hour:12,nights:0});assert(!c.canSleep);assert(!c.sleep());assert.equal(c.nights,0);
 for(const hour of [19,23.5,0,3]){const n=createDayClock({hour,nights:5});assert(n.canSleep);assert(n.sleep());assert.equal(n.nights,6);assert.equal(n.hour,DAY.wake);assert(!n.canSleep);}
});
test('o save guarda e devolve a hora',()=>{
 const c=createDayClock({hour:20.5,nights:7}),s=JSON.parse(JSON.stringify(c.snapshot())),d=createDayClock(s);assert.equal(d.hour,20.5);assert.equal(d.nights,7);
 assert(createDayClock({hour:23.9999,nights:1}).snapshot().hour<24);assert.equal(clockText(6.4),'06:20');assert.equal(clockText(23.99),'23:50');assert.equal(clockText(0),'00:00');
});
test('a luz muda sem saltos, e no meio do dia é a de sempre',()=>{
 const part=(a,b)=>Math.max(...[16,8,0].map(s=>Math.abs((a>>s&255)-(b>>s&255))));
 let last=dayLook(0);for(let h=.02;h<=24;h+=.02){const now=dayLook(h);
  for(const k of ['sun','zenith','horizon','sky','ground','tint'])assert(part(now[k],last[k])<14,k+' '+h);
  assert(Math.abs(now.power-last.power)<.15&&Math.abs(now.sunMul-last.sunMul)<.05);
  // Sol e lua só trocam de lugar com a luz apagada.
  if(now.arc.moon!==last.arc.moon)assert(Math.min(now.power,last.power)<.08,'troca '+h);
  assert(now.arc.y>.1);last=now;}
 for(const h of [10,12,15]){const d=dayLook(h);assert.equal(d.tint,0xffffff);assert.equal(d.sunMul,1);assert.equal(d.hemiMul,1);assert.equal(d.night,0);}
 assert.equal(nightness(23),1);assert.equal(nightness(2),1);assert.equal(nightness(12),0);assert(skyArc(0).moon&&!skyArc(12).moon);
 // À noite ainda dá para enxergar o caminho.
 assert(dayLook(0).hemiMul>.5&&dayLook(0).fill>1);
});
test('as marcas seguem só o relógio e somem durante o dia',()=>{
 assert.equal(marksAt(12,0).ground,0);assert.equal(marksAt(22,2).ground,0);assert.equal(marksAt(2,2).ground,0);
 assert.equal(marksAt(MARKS.hour,2).ground,1);assert.equal(marksAt(7,3).ground,1);assert.equal(marksAt(19,3).ground,0);assert(marksAt(16.5,3).ground<1);
 assert(!marksAt(20,3).wall);assert(marksAt(4,3).wall&&marksAt(12,9).wall);
 for(const r of [0,1,2]){const p=marksPath(r);assert(p.length>12);for(let i=1;i<p.length;i++){assert.notEqual(p[i].side,p[i-1].side);const d=Math.hypot(p[i].x-p[i-1].x,p[i].z-p[i-1].z);assert(d>.3&&d<.95,d);}}
});
test('a luz da noite fica apagada de dia e muda de papel sem recriar nada',()=>{
 const scene=new T.Scene(),n=createNightLamp(scene),walk={kind:'hand',x:1,y:1,z:1,dx:0,dz:1};
 n.update(.1,0,walk);assert(!n.light.visible);for(let i=0;i<40;i++)n.update(.1,1,walk);assert(n.light.visible&&n.light.intensity>5);
 const children=scene.children.length;n.update(.1,1,{...walk,kind:'vehicle'});assert.equal(scene.children.length,children);
 for(let i=0;i<60;i++)n.update(.1,1,null);assert(n.light.visible);assert.equal(n.light.intensity,0);n.update(.1,0,null);assert(!n.light.visible);
});
test('material sem luz própria escurece e volta à cor original',()=>{
 const m=unlit(new T.MeshBasicMaterial({color:0x8090a0}));dimUnlit(new T.Color(.2,.2,.3));assert(m.color.r<.1);
 const late=unlit(new T.MeshBasicMaterial({color:0xffffff}));assert(Math.abs(late.color.b-.3)<1e-6);
 dimUnlit(new T.Color(1,1,1));assert.equal(m.color.getHex(),0x8090a0);assert.equal(late.color.getHex(),0xffffff);
});
