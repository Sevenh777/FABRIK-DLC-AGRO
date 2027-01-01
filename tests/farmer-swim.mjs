import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import * as T from 'three';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {glbBytes} from '../tools/glb-node.mjs';
import {createFarmer} from '../fazendeiro-animado-001.js';
import {SWIM,SWIM_CLIPS,deepEnough,wadeSpeed,createSplash} from '../fazendeiro-nado-001.js';

globalThis.self??=globalThis;
const model=name=>new GLTFLoader().parseAsync(glbBytes(name),''),DT=1/60,V=()=>new T.Vector3();
const make=async()=>createFarmer({farmer:await model('fazendeiro'),tools:await model('ferramentas')});
// Linha da água em y=0.
function swim(f,speed,frames,each,n=1){
 for(let i=0;i<frames;i++){f.root.position.z+=speed*DT;f.update(DT,speed*DT,0,false,false,n);f.root.updateMatrixWorld(true);each?.(i);}
}

test('só nada onde é fundo em volta e não alterna na borda',()=>{
 const lake=()=>.4,stream=x=>Math.abs(x)<.4?.4:0;
 assert(deepEnough(lake,0,0));assert(!deepEnough(()=>.2,0,0));
 assert(!deepEnough(stream,0,0),'córrego estreito se atravessa andando');
 const edge=()=>(SWIM.enter+SWIM.leave)/2;
 assert(!deepEnough(edge,0,0,false));assert(deepEnough(edge,0,0,true),'quem já nada continua');
});

test('em terra a velocidade não muda; a água segura aos poucos',()=>{
 assert.equal(wadeSpeed(3.1,0),3.1);assert.equal(wadeSpeed(3.1,.06),3.1);
 let last=3.1;for(let d=.06;d<.6;d+=.02){const v=wadeSpeed(3.1,d);assert(v<=last&&v>=SWIM.wade-1e-9);last=v;}
 assert(Math.abs(last-SWIM.wade)<1e-9&&SWIM.speed<SWIM.wade);
});

test('nadando: corpo deitado, cabeça fora da água, mãos alternando por cima e por baixo',async()=>{
 const f=await make();swim(f,SWIM.speed,90);
 const at=n=>f.root.getObjectByName(n).getWorldPosition(V()),hands={D:[],E:[]};let over=0,frames=0;
 const start=f.state().strokes;
 swim(f,SWIM.speed,134,()=>{
  const head=at('cabeca'),hip=at('quadril');frames++;
  assert(head.y>-.02,'cabeça a '+head.y);assert(hip.y<0&&hip.y>-.15,'quadril a '+hip.y);
  assert(Math.hypot(head.x-hip.x,head.z-hip.z)>2*Math.abs(head.y-hip.y),'corpo deitado');
  for(const s of 'DE')hands[s].push(at('mao_'+s).y);
  if(hands.D.at(-1)>.03&&hands.E.at(-1)>.03)over++;
 });
 for(const s of 'DE'){assert(Math.max(...hands[s])>.06,'mão sai da água');assert(Math.min(...hands[s])<-.12,'mão puxa por baixo');}
 assert(over/frames<.15,'as mãos se alternam');
 assert.notEqual(f.state().strokes,start);
 assert.equal(f.steps.length,0,'não há pegada na água');
});

test('a palma empurra a água para trás e o braço volta com o cotovelo acima da mão',async()=>{
 const f=await make();swim(f,SWIM.speed,90);
 const at=n=>f.root.getObjectByName(n).getWorldPosition(V()),seen={push:0,back:0};
 swim(f,SWIM.speed,134,()=>{
  for(const [s,x] of [['E',1],['D',-1]]){
   const shoulder=at('braco_'+s),elbow=at('antebraco_'+s),hand=at('mao_'+s),finger=at('dedos_'+s).sub(hand).normalize(),thumb=at('polegar_'+s).sub(hand);
   const palm=finger.clone().cross(thumb).multiplyScalar(x).normalize();
   assert(thumb.x*x<.02,'polegar do lado de dentro');
   if(hand.y<-.16){seen.push++;assert(palm.z<-.55,'palma para trás na puxada: '+palm.z);assert(elbow.y>hand.y,'cotovelo alto');}
   if(hand.y>.02&&hand.z>shoulder.z-.12&&hand.z<shoulder.z+.06){seen.back++;assert(elbow.y>hand.y-.005,'na volta a mão vem pendurada');assert(palm.y<.5,'palma não vira para cima');}
  }
 });
 assert(seen.push>20&&seen.back>4,JSON.stringify(seen));
});

test('parado na água ele boia em pé, sem dar braçada; ao sair volta a andar',async()=>{
 const f=await make();swim(f,SWIM.speed,60);swim(f,0,120);
 const at=n=>f.root.getObjectByName(n).getWorldPosition(V()),before=f.state().strokes;
 swim(f,0,60,()=>{assert(at('cabeca').y>0);assert(at('quadril').y<-.15);assert(at('mao_D').y<.05&&at('mao_E').y<.05);});
 assert(Math.abs(f.state().strokes-before)<.01);
 swim(f,1,150,null,0);assert(f.steps.length>2,'pegadas voltam em terra');
 const toe=Math.min(at('ponta_pe_D').y,at('ponta_pe_E').y);assert(toe>-.02&&toe<.12,'pé a '+toe);
});

test('respingos reaproveitam as mesmas duas malhas e acabam sozinhos',()=>{
 const s=createSplash();assert.equal(s.root.children.length,2);
 for(let i=0;i<40;i++){s.ripple(i,0,0);s.splash(i,0,0,5);}
 s.update(DT);assert(s.root.children[0].count<=14&&s.root.children[1].count<=36);
 for(let i=0;i<200;i++)s.update(DT);
 assert.equal(s.active,0);assert.equal(s.root.children.length,2);
});

test('veículos, entregas e saídas continuam só em terra firme',()=>{
 const src=fs.readFileSync(new URL('../agro.js',import.meta.url),'utf8');
 assert.deepEqual(SWIM_CLIPS,['nadar','boiar']);
 assert.match(src,/function canWalk\(x,z\)\{\n if\(footSolid\(x,z\)\)return false;[\s\S]{0,140}world\.waterAt\(i\)/);
 assert.match(src,/function pedestrianClear\(x,z\)\{return canWalk/);
 assert.equal(src.match(/roamClear\(/g).length,4,'só o andar a pé e a posição salva entram na água');
});
