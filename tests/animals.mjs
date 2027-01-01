import test from 'node:test';
import assert from 'node:assert/strict';
import * as T from 'three';
import {ANIMALS,RANGE,createAnimals} from '../animals-001.js';
import {createAnimalsView} from '../animals-model-001.js';
import {cervo,coelho} from '../modelos/animais.js';
import {onca,pele} from '../modelos/onca.js';

const seeded=(s=7)=>()=>(s=(s*16807)%2147483647)/2147483647;
const open=()=>true,focus={x:0,z:0};
const run=(A,secs,threats=[],f=focus)=>{for(let t=0;t<secs;t+=1/30)A.update(1/30,f,threats);};
const field=(o={})=>{const {jaguar,...calm}=ANIMALS,A=createAnimals({clear:open,random:seeded(),kinds:calm,...o});A.update(1/30,focus,[]);return A;};
const cat=(o={})=>{const A=createAnimals({clear:open,random:seeded(),guests:['jaguar'],kinds:{jaguar:ANIMALS.jaguar},...o});A.update(1/30,focus,[]);return [A,A.list.find(a=>a.kind==='jaguar')];};

test('bandos nascem em volta do jogador, longe o bastante e nunca em lugar proibido',()=>{
 const A=field({wild:(x,z)=>x>0,clear:(x,z)=>z<20});
 assert(A.list.some(a=>a.kind==='deer'&&a.male)&&A.list.some(a=>a.kind==='rabbit'));
 assert(A.groups.filter(g=>g.kind==='deer').length<=ANIMALS.deer.groups&&A.groups.filter(g=>g.kind==='rabbit').length<=ANIMALS.rabbit.groups);
 for(const a of A.list){assert(a.x>0&&a.z<20);assert(Math.hypot(a.x,a.z)>RANGE.near-4);}
 for(const g of A.groups.filter(g=>g.kind==='deer'))assert.equal(A.list.filter(a=>a.group===g&&a.male).length,1,'um macho por bando');
});
test('cada espécie tem a sua rotina: descansa, olha em volta e passeia',()=>{
 const A=field(),seen={deer:new Set(),rabbit:new Set()};
 for(let i=0;i<30*60;i++){A.update(1/30,focus,[]);for(const a of A.list){seen[a.kind].add(a.state);assert(a.speed<=ANIMALS[a.kind].walk*1.05,'sem susto ninguém corre');}}
 for(const k in seen)for(const s of ['rest','look','walk'])assert(seen[k].has(s),k+' '+s);
 for(const a of A.list)assert(Math.hypot(a.x-a.group.x,a.z-a.group.z)<12,'o bando não se espalha');
});
test('dois bichos não ocupam o mesmo lugar',()=>{
 const A=field();
 for(let i=0;i<30*90;i++){
  const d=A.list[0];A.update(1/30,focus,i%900>870?[{x:d.x+2,z:d.z,speed:3,vehicle:false}]:[]);
  for(const a of A.list)for(const b of A.list)if(a.id<b.id&&a.kind===b.kind)assert(Math.hypot(a.x-b.x,a.z-b.z)>ANIMALS[a.kind].gap*.58,a.kind);
 }
});
test('o cervo encara de longe, foge de perto com o bando todo e para quando está seguro',()=>{
 const A=field(),d=A.list.find(a=>a.male),me=k=>[{x:d.x+k,z:d.z,speed:2.6,vehicle:false}];
 run(A,.2,me(7));assert.equal(d.state,'alert');assert.equal(d.watch.x,me(7)[0].x);
 const at=me(3.5)[0];run(A,.1,[at]);
 const herd=A.list.filter(a=>a.group===d.group);assert(herd.every(a=>a.state==='run'),'um foge, todos fogem');
 run(A,1.5,[at]);assert(d.speed>3.1,'mais rápido que o fazendeiro');
 run(A,14,[at]);for(const a of herd){assert.notEqual(a.state,'run');assert(Math.hypot(a.x-at.x,a.z-at.z)>ANIMALS.deer.flee[0]*1.5);}
});
test('o coelho foge em zigue-zague e mais rápido que o fazendeiro',()=>{
 const A=field(),r=A.list.find(a=>a.kind==='rabbit'),from={x:r.x+1.5,z:r.z,speed:2.6,vehicle:false};let last=null,turns=0;
 for(let i=0;i<36;i++){A.update(1/30,focus,[from]);assert.equal(r.state,'run');const s=Math.sign(r.bias);if(last!==null&&s!==last)turns++;last=s;}
 assert(turns>=2,'troca de lado');assert(r.speed>3.1);assert(Math.hypot(r.x-from.x,r.z-from.z)>4);
});
test('veículo andando assusta de mais longe; parado, não assusta',()=>{
 const near=(speed,vehicle)=>{const A=field(),d=A.list.find(a=>a.male);run(A,.1,[{x:d.x+7.5,z:d.z,speed,vehicle}]);return d.state;};
 assert.equal(near(6,true),'run');assert.equal(near(3,false),'alert');assert(!['run','alert'].includes(near(0,true)));
});
test('chegar devagar deixa chegar mais perto',()=>{
 const state=speed=>{const A=field(),r=A.list.find(a=>a.kind==='rabbit');run(A,.1,[{x:r.x+1.9,z:r.z,speed,vehicle:false}]);return r.state;};
 assert.equal(state(3.1),'run');assert.equal(state(.4),'alert');
});
test('na fuga ninguém atravessa obstáculo',()=>{
 const wall=(x,z,r=0)=>!(Math.abs((x%9+9)%9-4.5)<.6+r&&Math.abs((z%7+7)%7-3.5)<1.6+r),A=field({clear:wall});
 for(let i=0;i<30*40;i++){const d=A.list[i%A.list.length];A.update(1/30,focus,i%90<45?[{x:d.x+2,z:d.z+1,speed:3,vehicle:false}]:[]);for(const a of A.list)assert(wall(a.x,a.z),'dentro do obstáculo');}
});
test('longe do jogador o bando some e outro nasce perto, fora da vista',()=>{
 const A=field({seen:(x,z)=>x>200}),far={x:200,z:0},before=new Set(A.list);run(A,1,[],far);
 assert(!A.list.some(a=>before.has(a)));run(A,30,[],far);assert(A.list.length>3);
 const B=createAnimals({clear:open,random:seeded(3),seen:()=>true});B.update(1/30,focus,[]);const ids=new Set(B.list.map(a=>a.id));run(B,8,[],{x:300,z:0});
 for(const a of B.list)if(!ids.has(a.id))assert(Math.hypot(a.x-300,a.z)>RANGE.hidden,'à vista, só nasce no fim do alcance');
});
test('o limite do modo Economia é respeitado',()=>{
 const A=createAnimals({clear:open,random:seeded()});for(let i=0;i<300;i++)A.update(1/30,focus,[],{rabbit:3,deer:1});
 assert.equal(A.groups.filter(g=>g.kind==='deer').length,1);assert(A.groups.filter(g=>g.kind==='rabbit').length<=3);
});
test('modelos em tamanho real, no chão e com peças móveis',()=>{
 for(const [M,low,high,names] of [[cervo,1.7,1.9,['pescoco','cabeca','orelhaE','cauda','bracoFE','canelaFE','cascoFE','coxaD','canelaTD','cascoTD']],[coelho,.45,.56,['peito','cabeca','orelhaE','cauda','bracoE','pataE','coxaD','peD']],[onca,.9,1,['peito','pescoco','mandibula','orelhaD','cauda3','bracoFE','antebracoE','pataFD','coxaE','canelaE','peTD','pataTE']]]){
  const data=Buffer.from(M.data,'base64');let min=9,max=-9;
  for(let i=0;i<M.vertices;i++){const y=data.readInt16LE(i*9+2)/16000;min=Math.min(min,y);max=Math.max(max,y);assert(data[i*9+6]<M.bones.length&&data[i*9+7]<M.bones.length);}
  assert(Math.abs(min)<.002);assert(max*1.86>low&&max*1.86<high,String(max*1.86));
  assert.equal((data.length-M.vertices*9)%9,0);assert(M.plain<=(data.length-M.vertices*9)/9);
  const ids=M.bones.map(b=>b[0]);for(const n of names)assert(ids.includes(n),n);M.bones.forEach((b,i)=>assert(b[1]<i));
 }
});
test('a onça é rara: não aparece no começo, só na mata fechada e uma de cada vez',()=>{
 const A=createAnimals({clear:open,random:seeded(5),deep:(x,z)=>x>5});A.update(1/30,focus,[]);assert(!A.list.some(a=>a.kind==='jaguar'));
 let met=0,last=null;for(let i=0;i<30*400;i++){A.update(1/30,focus,[]);const all=A.list.filter(a=>a.kind==='jaguar');assert(all.length<=1);if(all[0]&&all[0]!==last){last=all[0];met++;assert(last.group.x>5);}}
 assert(met>=1,'uma hora ela aparece');
 const B=createAnimals({clear:open,random:seeded(5),deep:()=>false});for(let i=0;i<30*200;i++)B.update(1/30,focus,[]);assert(!B.list.some(a=>a.kind==='jaguar'));
});
test('a onça encara de longe, rosna de perto, ameaça sem encostar e vai embora',()=>{
 const [A,o]=cat(),me=d=>[{x:o.x+d,z:o.z,speed:0,vehicle:false}];
 const from=me(7)[0];run(A,.5,[from]);assert.equal(o.state,'watch');assert(o.speed<.1);
 const at={x:o.x+4,z:o.z,speed:0,vehicle:false},seen=[];let close=9;
 for(let i=0;i<30*12;i++){A.update(1/30,focus,[at]);if(seen.at(-1)!==o.state)seen.push(o.state);close=Math.min(close,Math.hypot(o.x-at.x,o.z-at.z));}
 assert.deepEqual(seen.slice(0,4),['threat','charge','threat','run'],seen.join());
 assert(close>1.6,'para antes da pessoa: '+close);assert(Math.hypot(o.x-at.x,o.z-at.z)>12);
});
test('mesmo com a pessoa correndo atrás, a onça não fica em cima dela',()=>{
 const [A,o]=cat(),p={x:o.x+6,z:o.z,speed:3.1,vehicle:false};let stay=0;
 for(let i=0;i<30*25&&A.list.includes(o);i++){const d=Math.hypot(o.x-p.x,o.z-p.z);if(d>.3){p.x+=(o.x-p.x)/d*3.1/30;p.z+=(o.z-p.z)/d*3.1/30;}A.update(1/30,focus,[{...p}]);if(d<1.5)stay++;}
 assert(stay<30,'perto demais por '+stay+' quadros');
});
test('veículo andando espanta a onça',()=>{
 const [A,o]=cat();run(A,.1,[{x:o.x+8,z:o.z,speed:6,vehicle:true}]);assert.equal(o.state,'run');
});
test('a caça da onça assusta a presa, que sempre escapa',()=>{
 const A=createAnimals({clear:open,random:seeded(9),guests:['jaguar']});A.update(1/30,focus,[]);const o=A.list.find(a=>a.kind==='jaguar'),d=A.list.find(a=>a.kind==='deer');
 const herd=A.list.filter(a=>a.group===d.group);herd.forEach((a,i)=>{a.x=o.x+6+i*1.3;a.z=o.z;a.group.x=o.x+6;a.group.z=o.z;});o.hunger=0;const n=A.list.length,seen=new Set();let fled=false,min=9;
 for(let i=0;i<30*25;i++){A.update(1/30,focus,[]);seen.add(o.state);fled||=herd.some(a=>a.state==='run');if(o.state==='hunt')min=Math.min(min,...herd.map(a=>Math.hypot(a.x-o.x,a.z-o.z)));}
 assert(seen.has('stalk')&&seen.has('hunt'),[...seen].join());assert(fled);assert(min>.5,String(min));assert.equal(A.list.length,n,'ninguém some');assert.notEqual(o.state,'hunt');
});
test('a pele da onça acompanha cada canto de face',()=>{
 const faces=(Buffer.from(onca.data,'base64').length-onca.vertices*9)/9;assert.equal(Buffer.from(onca.uv,'base64').length,faces*12);assert(pele.startsWith('data:image/png;base64,'));
});
test('sem a pintura, a onça aparece parda e o jogo não para',()=>{
 const scene=new T.Scene(),view=createAnimalsView(scene,{ground:()=>0}),a={kind:'jaguar',id:1,x:0,z:0,yaw:0,speed:0,state:'rest',scale:1,seed:1,gaze:0};
 for(let i=0;i<5;i++)view.update(.03,[a],{position:{x:0,y:1,z:4}});
 const v=view.shown.values().next().value;assert(v.root.visible);let skin;v.root.traverse(o=>{if(o.isSkinnedMesh)skin=o.material;});assert(skin);assert.equal(skin.map,null);
});
