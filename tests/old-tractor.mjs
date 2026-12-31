import test from 'node:test';
import assert from 'node:assert/strict';
import {Box3,Scene,Vector3} from 'three';
import {createOldTractor,LOCK,HITCH} from '../old-tractor-model-001.js';
import {createMedium} from '../medium-fabse7-001.js';

function setup(options){
 const scene=new Scene(),m=createOldTractor(scene,1.03,options);
 const step=p=>m.render({x:0,z:0,dt:1/30,occupied:true,engine:false,...p});
 step({});
 return {scene,m,step};
}
const offset=m=>Math.hypot(m.cabin.position.x,m.cabin.position.y);
test('trator velho · quatro rodas, direção com batente e marcha a ré',()=>{
 const {m,step}=setup();
 assert.equal(m.drive.length,4);assert.equal(m.drive.filter(w=>w.front).length,2);
 step({travel:.18,steer:1});
 for(const w of m.drive){
  assert(w.wheel.rotation.x>0);
  assert(w.front?w.hub.rotation.y>0&&w.hub.rotation.y<=LOCK:w.hub.rotation.y===0);
 }
 step({travel:-.18,steer:1});
 assert(m.drive.every(w=>Math.abs(w.wheel.rotation.x)<1e-7));
 const front=m.drive.find(w=>w.front),rear=m.drive.find(w=>!w.front);
 assert(rear.r>front.r*1.6,'roda traseira bem maior que a dianteira');
 m.dispose();
});
test('trator velho · engate de três pontos no mesmo lugar do FABSE7, com travas e pino',()=>{
 const {m,step}=setup(),scene=new Scene(),f=createMedium(scene);
 const both=p=>{step(p);f.render({x:0,z:0,dt:1/30,occupied:true,...p});};
 const at=x=>x.socket.getWorldPosition(new Vector3());
 assert.deepEqual(HITCH.pivot,[0,26,-58]);
 for(const down of [false,true]){
  for(let i=0;i<40;i++)both({down});
  assert(at(m).distanceTo(at(f))<1e-6,down?'baixo':'alto');
 }
 const high=()=>at(m).y;both({});const up=high();for(let i=0;i<40;i++)both({down:true});assert(up>high()&&high()>.12);
 m.setAttached(true);for(let i=0;i<25;i++)step({});
 assert(m.lift.getObjectByName('trava do engate').rotation.x>1);
 assert(m.towPoint(new Vector3()).distanceTo(f.towPoint(new Vector3()))<1e-6);
 m.dispose();f.dispose();
});
test('trator velho · faróis halógenos amarelados, luz de trabalho, freio e ré',()=>{
 const {m,step}=setup();
 const head=m.root.getObjectByName('faróis'),rear=m.root.getObjectByName('luz de trabalho'),glow=m.root.getObjectByName('brilho do farol');
 assert(!head.visible&&!rear.visible&&!glow.visible);
 step({lights:1,warning:false});
 assert(head.visible&&glow.visible&&!rear.visible&&!m.state.flash);
 const c=head.color;assert(c.r>c.g&&c.g>c.b+.1,'luz amarelada');
 const lens=m.lamps.front.color;assert(lens.r>lens.g&&lens.g>lens.b);
 const used=new Set();m.root.traverse(o=>{if(o.isMesh)used.add(o.material);});
 for(const [k,mat] of Object.entries(m.lamps))assert(used.has(mat),'lâmpada '+k+' usa o próprio material');
 step({lights:2});assert(rear.visible);
 step({speed:1.6,braking:true});assert(m.state.brake&&!m.state.reverse);
 for(let i=0;i<10;i++)step({speed:-1});assert(m.state.reverse&&rear.visible);
 step({occupied:false,engine:false,lights:2,speed:-1});assert(!head.visible&&!rear.visible&&!m.state.reverse);
 m.dispose();
});
test('trator velho · motor ligado treme, tosse e solta fumaça; desligado para tudo',()=>{
 const {m,step}=setup();
 assert.equal(m.smoke.active(),0);assert(offset(m)<1e-9);
 step({engine:true});assert(m.smoke.active()>=4,'tosse ao dar a partida');
 let shake=0,flap=0,roof=0,coughs=0,last=0;
 for(let i=0;i<300;i++){
  step({engine:true});shake=Math.max(shake,offset(m));flap=Math.max(flap,-m.cap.rotation.x);roof=Math.max(roof,Math.abs(m.roof.rotation.z));
  if(m.state.shake>last+.25)coughs++;last=m.state.shake;
 }
 assert(shake>.8,'vibração visível: '+shake);assert(flap>.4,'tampa do escapamento abre');assert(roof>.002,'teto balança');
 assert(coughs>=1,'falha de vez em quando');assert(m.smoke.active()>=6);
 const idle=m.state.rpm;for(let i=0;i<60;i++)step({engine:true,throttle:1,speed:2,travel:.06});assert(m.state.rpm>idle+.4);
 for(let i=0;i<150;i++)step({engine:false});
 assert.equal(m.smoke.active(),0);assert(offset(m)<.05);assert(m.state.rpm<.01);
 m.dispose();
});
test('trator velho · fumaça fica no mundo, pode ser desligada, e tudo sai da cena ao descartar',()=>{
 const {scene,m,step}=setup();
 assert(scene.children.includes(m.smoke.root)&&scene.children.includes(m.root));
 let meshes=0,tris=0;m.root.traverse(o=>{if(o.isMesh){meshes++;tris+=o.geometry.attributes.position.count/3;}});
 assert(meshes<=70,'malhas: '+meshes);assert(tris<26000,'triângulos: '+tris);
 for(let i=0;i<30;i++)step({engine:true});
 const before=m.smoke.root.children.filter(s=>s.visible).map(s=>s.position.clone());
 for(let i=0;i<5;i++)step({engine:true,x:3,travel:0});
 assert(before.length&&m.smoke.root.children.some(s=>s.visible&&s.position.x<1),'baforadas não andam junto com o trator');
 m.dispose();assert(!scene.children.includes(m.root)&&!scene.children.includes(m.smoke.root));
 const quiet=setup({smoke:false});for(let i=0;i<30;i++)quiet.step({engine:true});assert.equal(quiet.m.smoke.active(),0);assert(offset(quiet.m)>0);
 quiet.m.dispose();
});
test('trator velho · tem cerca de 2,75 m de altura e o quadro do engate encosta no corpo',()=>{
 const {m}=setup();m.root.updateMatrixWorld(true);
 const box=new Box3().setFromObject(m.root);assert(box.max.y*1.86>2.6&&box.max.y*1.86<2.95,'altura '+box.max.y*1.86);
 const rear=m.root.getObjectByName('engate traseiro');assert.equal(rear.children.filter(o=>o.name==='braços inferiores').length,1);
 m.dispose();
});
