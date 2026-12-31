import test from 'node:test';
import assert from 'node:assert/strict';
import * as T from 'three';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {glbBytes} from '../tools/glb-node.mjs';
import {loadFarmer,createFarmer,TOOLS,FARMER_SCALE} from '../fazendeiro-animado-001.js';

globalThis.self??=globalThis;
const model=name=>new GLTFLoader().parseAsync(glbBytes(name),'');
const make=async()=>createFarmer({farmer:await model('fazendeiro'),tools:await model('ferramentas')});
const V=()=>new T.Vector3(),DT=1/60;
// Anda para +Z como o jogo: posição primeiro, animação depois.
function walk(f,speed,frames,each,{air=false}={}){
 for(let i=0;i<frames;i++){f.root.position.z+=speed*DT;f.update(DT,speed*DT,0,air,false);f.root.updateMatrixWorld(true);each?.(i);}
}
// Um golpe inteiro parado, com o tempo contado de fora, como faz o jogo.
function swing(f,tool,each){
 for(let t=0;t<TOOLS[tool].time;t+=DT){f.setTool(tool,t);f.update(DT,0,0,false,false);f.root.updateMatrixWorld(true);each?.(t);}
 f.setTool(tool);
}
function lowest(o){
 let y=Infinity;const p=o.geometry.attributes.position,v=V();
 for(let i=0;i<p.count;i++)y=Math.min(y,v.fromBufferAttribute(p,i).applyMatrix4(o.matrixWorld).y);
 return y;
}

test('modelo novo tem a altura do antigo e uma única ferramenta por vez',async()=>{
 const f=await make();
 assert.equal(f.root.scale.x,FARMER_SCALE);
 f.update(DT,0,0,false,false);f.root.updateMatrixWorld(true);
 const size=new T.Box3().setFromObject(f.root.getObjectByName('fazendeiro'));
 assert(Math.abs(size.max.y-size.min.y-.967)<.03,'altura '+(size.max.y-size.min.y));
 const names=['enxada','foice','feixe_trigo','regador','saco_sementes'],shown=()=>names.filter(n=>f.root.getObjectByName(n).visible);
 assert.deepEqual(shown(),[]);
 for(const [tool,want] of [['plow',['enxada']],['seed',['saco_sementes']],['harvest',['foice','feixe_trigo']],['water',['regador']]]){f.setTool(tool);assert.deepEqual(shown(),want);}
 f.setTool(null);assert.deepEqual(shown(),[],'guardar esconde na hora, antes de qualquer quadro');
});

test('o pé apoiado acompanha o chão ao andar, no meio-termo e correndo',async()=>{
 for(const speed of [.42,1,2,3.1]){
  const f=await make();walk(f,speed,90);
  const feet=['ponta_pe_D','ponta_pe_E'].map(n=>f.root.getObjectByName(n)),last=[V(),V()],slips=[];
  feet.forEach((o,i)=>o.getWorldPosition(last[i]));
  walk(f,speed,120,()=>{
   const now=feet.map(o=>o.getWorldPosition(V())),k=now[0].y<now[1].y?0:1;
   if(now[k].y<.022&&last[k].y<.022)slips.push(Math.abs(now[k].z-last[k].z)/DT/speed);
   now.forEach((p,i)=>last[i].copy(p));
  });
  slips.sort((a,b)=>a-b);const middle=slips[slips.length>>1];
  assert(slips.length>10,'apoio detectado a '+speed);
  assert(middle<.30,`deslize ${middle.toFixed(2)} da velocidade a ${speed}`);
 }
});

test('correr parece corrida: passada longa, fase no ar, joelho alto e tronco à frente',async()=>{
 const look=async speed=>{
  const f=await make();walk(f,speed,90);const bone=n=>f.root.getObjectByName(n),at=n=>bone(n).getWorldPosition(V()),toes=['ponta_pe_D','ponta_pe_E'];
  let air=0,steps=0,knee=0,lean=0,low=Infinity,was=[true,true];const N=180;
  walk(f,speed,N,()=>{
   const y=toes.map(n=>at(n).y),down=y.map(h=>h<.030);if(!down[0]&&!down[1])air++;
   down.forEach((d,i)=>{if(d&&!was[i])steps++;});was=down;low=Math.min(low,...y);
   knee=Math.max(knee,at('canela_D').y/at('quadril').y);lean+=Math.atan2(at('pescoco').z-at('quadril').z,at('pescoco').y-at('quadril').y)/N;
  });
  return {air:air/N,cadence:steps/(N*DT),knee,lean,low};
 };
 const slow=await look(1.5),fast=await look(3.1);
 assert(fast.cadence>2.6&&fast.cadence<4,'passos por segundo: '+fast.cadence.toFixed(1));assert(fast.air>.25&&fast.air<.7,'no ar: '+fast.air.toFixed(2));
 assert(fast.knee>.70,'joelho: '+fast.knee.toFixed(2));assert(fast.lean>.10&&fast.lean<.35,'tronco: '+fast.lean.toFixed(2));assert(slow.lean<fast.lean);
 for(const r of [slow,fast])assert(r.low>.004,'pé acima do chão: '+r.low.toFixed(3));
});

test('andando só carrega a ferramenta: pernas da corrida e braços sem golpe',async()=>{
 const plain=await make(),busy=await make();
 walk(plain,3.1,60);busy.setTool('plow');walk(busy,3.1,60);
 for(const n of ['coxa_D','canela_D','pe_E'])assert(plain.root.getObjectByName(n).quaternion.angleTo(busy.root.getObjectByName(n).quaternion)<.02,n);
 for(const tool of Object.keys(TOOLS)){
  const f=await make();f.setTool(tool);walk(f,0,60);
  const arm=f.root.getObjectByName('braco_D'),was=arm.quaternion.clone();let far=0;
  walk(f,0,200,()=>far=Math.max(far,arm.quaternion.angleTo(was)));assert(far<.10,tool+' parado não repete o golpe: '+far.toFixed(3));
  assert.equal(f.water.count,0);assert(!f.state().working);
  const up=V().set(0,1,0).applyQuaternion(f.root.getObjectByName('peito').getWorldQuaternion(new T.Quaternion())).y;assert(up>.7,tool+' carregado com o tronco em pé: '+up.toFixed(2));
 }
});

test('o golpe dura um ciclo da animação e a lâmina chega ao chão no instante marcado',async()=>{
 const g=await model('fazendeiro');
 for(const t of Object.values(TOOLS)){
  const pace=g.animations.find(c=>c.name===t.clip).duration/t.time;assert(pace>.99&&pace<1.8,t.clip+' a '+pace.toFixed(2)+'x');assert(t.hit>0&&t.hit<t.time);
 }
 for(const [tool,name,low,high] of [['plow','enxada',-.05,.05],['harvest','foice',.02,.24],['water','regador',.10,.30]]){
  const f=await make();f.setTool(tool);walk(f,3.1,40);
  let y=Infinity,at=Infinity;swing(f,tool,t=>{const h=lowest(f.root.getObjectByName(name));y=Math.min(y,h);if(Math.abs(t-TOOLS[tool].hit)<.12)at=Math.min(at,h);});
  assert(y>low&&y<high,`${name}: ponto mais baixo ${y.toFixed(3)}`);assert(at-y<.05,`${name}: ${at.toFixed(3)} no instante do golpe`);
 }
});

test('colher usa o corpo inteiro; semear não marcha no lugar',async()=>{
 const f=await make();f.setTool('harvest');walk(f,0,60);let y=Infinity;
 swing(f,'harvest',()=>y=Math.min(y,f.root.getObjectByName('quadril').position.y));assert(y<.80,'colher abaixa o quadril');
 const g=await make();g.setTool('seed');walk(g,0,60);
 const foot=g.root.getObjectByName('ponta_pe_D'),a=foot.getWorldPosition(V());let far=0;
 swing(g,'seed',()=>far=Math.max(far,foot.getWorldPosition(V()).distanceTo(a)));assert(far<.02);
});

test('água só durante o golpe do regador e perto do bico',async()=>{
 const f=await make();let most=0,checked=0;f.setTool('water');walk(f,0,200,()=>most=Math.max(most,f.water.count));
 assert.equal(most,0,'só carregando não solta água');
 walk(f,3.1,30);
 swing(f,'water',()=>{most=Math.max(most,f.water.count);for(let i=0;i<f.water.count;i++){const m=new T.Matrix4();f.water.getMatrixAt(i,m);const z=m.elements[14]-f.root.position.z;assert(z>-.35&&z<.9,'gota a '+z.toFixed(2));checked++;}});
 assert(most>8&&checked>50);
 walk(f,0,60);assert.equal(f.water.count,0);
 f.setTool('water',1);walk(f,0,20);assert(f.water.count>0);f.setTool(null);walk(f,0,60);assert.equal(f.water.count,0);
});

test('pulo toca uma vez, segura no ar e volta a andar ao pousar',async()=>{
 const f=await make();walk(f,0,10);
 for(let i=0;i<30;i++)f.update(DT,0,0,true,false);
 assert(f.state().jump>.4&&f.state().jump<.67);
 for(let i=0;i<30;i++)f.update(DT,0,0,true,false);
 assert(f.state().jump<=2/3+1e-6,'queda longa espera o chão');
 f.update(DT,0,0,false,true);walk(f,0,30);assert.equal(f.state().jump,-1);
 for(let i=0;i<20;i++)f.update(DT,3.1*DT,0,true,false);
 f.update(DT,3.1*DT,0,false,true);walk(f,3.1,4);assert.equal(f.state().jump,-1);
 // Repintar sem passar tempo não pode acumular inclinação na coluna.
 f.setTool('plow');walk(f,3.1,40);const spine=f.root.getObjectByName('coluna'),q=spine.quaternion.clone();
 for(let i=0;i<50;i++)f.update(0,0,0,false,false);
 const once=spine.quaternion.clone();for(let i=0;i<50;i++)f.update(0,0,0,false,false);
 assert(spine.quaternion.angleTo(once)<1e-6);assert(q.angleTo(once)<.6);
});

test('falha no carregamento avisa quem pediu e permite tentar de novo; sucesso baixa uma vez só',async()=>{
 let calls=0;const broken=async()=>{calls++;throw Error('sem rede');};
 await assert.rejects(loadFarmer(broken),/sem rede/);assert.equal(calls,2);
 const read=async name=>{calls++;return model(name);};
 const first=loadFarmer(read);assert.equal(loadFarmer(read),first);
 createFarmer(await first);assert.equal(calls,4);assert.equal(loadFarmer(broken),first);
 assert.deepEqual(Object.keys(TOOLS),['plow','seed','harvest','water']);
});

test('entre os golpes a enxada vai no ombro: corpo ereto, lâmina no alto e pernas livres',async()=>{
 const f=await make(),hoe=f.root.getObjectByName('enxada'),chest=f.root.getObjectByName('peito');f.setTool('plow');
 for(const speed of [0,.7,3.1]){let low=9,lean=1;walk(f,speed,40);
  walk(f,speed,90,()=>{low=Math.min(low,lowest(hoe)-f.root.position.y);lean=Math.min(lean,V().set(0,1,0).applyQuaternion(chest.getWorldQuaternion(new T.Quaternion())).y);});
  assert(low>.35,`a ${speed}: ponto mais baixo da enxada ${low.toFixed(2)}`);assert(lean>.85,`a ${speed}: tronco ${lean.toFixed(2)}`);
 }
 // Depois do golpe volta ao ombro sem salto de um quadro para o outro.
 swing(f,'plow');let last=hoe.getWorldPosition(V()),jump=0;
 walk(f,0,60,()=>{const p=hoe.getWorldPosition(V());jump=Math.max(jump,p.distanceTo(last));last=p;});
 assert(jump<.06,'maior passo da mão '+jump.toFixed(3));assert(lowest(hoe)>.35);
});

test('virar parado dá passos: um pé sempre apoiado, sem deslizar, e termina alinhado',async()=>{
 for(const [rate,total] of [[1.2,1.6],[3,3],[-2,1.5],[60,3]]){
  const f=await make();walk(f,0,30);f.steps.length=0;
  const feet=['pe_D','pe_E'].map(n=>f.root.getObjectByName(n)),rest=feet[0].getWorldPosition(V()).y+.004,last=[];let goal=0,slide=0,both=0;
  for(let i=0;i<200;i++){
   if(Math.abs(goal)<total)goal+=rate*DT;f.update(DT,0,goal,false,false);f.root.updateMatrixWorld(true);
   const now=feet.map(o=>o.getWorldPosition(V()));if(now.every(p=>p.y>rest))both++;
   now.forEach((p,k)=>{if(last[k]&&p.y<rest&&last[k].y<rest)slide+=Math.hypot(p.x-last[k].x,p.z-last[k].z);});now.forEach((p,k)=>last[k]=p);
  }
  assert.equal(both,0);assert(slide<.03,`giro ${rate}: deslizou ${slide.toFixed(3)}`);assert(f.steps.length>=3&&f.steps.length<=10,'passos '+f.steps.length);
  assert(Math.abs(Math.sin((f.root.rotation.y-goal)/2))<.01);
 }
});
test('andando, cada pé deixa uma pegada por passo',async()=>{
 const f=await make();walk(f,.7,60);f.steps.length=0;const z=f.root.position.z;const sides=[];
 for(let i=0;i<120;i++){walk(f,.7,1);sides.push(...f.steps.splice(0).map(p=>p.side));}
 assert(sides.length>=4);sides.forEach((s,i)=>{if(i)assert.notEqual(s,sides[i-1]);});
});
