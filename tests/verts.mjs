import test from 'node:test';
import assert from 'node:assert/strict';
import * as T from 'three';
import {findVerts,vertsLayout,bays,exhibits} from '../verts-site.js';
import {showroomModel} from '../verts-stock.js';
import {canTractorOccupy,canCombineCross} from '../tractor-collision-001.js';
import {canHaulAt} from '../truck-haul-001.js';
import {VEHICLE_BODY} from '../vehicle-exit-001.js';
const site={x:75,z:126,end:156},layout=vertsLayout(site);
test('Verts prefere o sul, preserva partidas ocupadas e exige ligação com a estrada',()=>{
 const world={idx:(x,z)=>x+192*z,publicRoads:{mask:new Uint8Array(192*192)}};
 assert.equal(findVerts(world,()=>false),null);
 world.publicRoads.mask.fill(1,156*192,157*192);
 assert.deepEqual(findVerts(world,()=>false),site);
 const alt=findVerts(world,(_,x,z)=>x===72&&z===152);
 assert.deepEqual(alt,{x:44,z:126,end:156});
 assert.deepEqual(findVerts(world,()=>false,alt),alt);
 assert.equal(findVerts(world,()=>true),null);
});
test('Portões abertos, vitrine sólida, acesso ao balcão e passagem na ilha',()=>{
 const blocked=(x,z,vehicle)=>layout.blocks(site.x+x,site.z+z,vehicle);
 for(let z=4.8;z<31;z+=.1)assert(!blocked(-3,z),'corredor em '+z);
 assert(blocked(-4.7,7.6));assert(!blocked(-3,6));assert(blocked(-3,6,true));assert(blocked(-3,4));
 assert(blocked(4,23.13));assert(!blocked(11.8,-.2));
 assert.equal(layout.nearest(73,135),null);
 assert.equal(bays.length,13);
 for(const [id,x,z] of exhibits){
  assert(blocked(x,z));assert.equal(layout.nearest(site.x+x,site.z+z),id);
 }
});
test('Implementos reais em escala, isolados entre sessões e sem vínculos de engate',()=>{
 for(const [id,x,z,yaw,w,d] of exhibits.slice(-3)){
  const model=showroomModel(id),other=showroomModel(id);
  assert.notEqual(model,other);assert(!model.parent);
  model.position.set(x,0,z);model.rotation.y=yaw;
  const bounds=new T.Box3().setFromObject(model),size=bounds.getSize(new T.Vector3());
  assert(Math.abs(bounds.min.y)<.001);
  assert(Math.abs(size.x-w)<.08&&Math.abs(size.z-d)<.08,id);
  assert.equal(other.position.x,0);assert(model.children.length<5);
 }
});

test('vendido: a vaga deixa de ser obstáculo e some da busca por perto',()=>{
 const own=vertsLayout(site),[,x,z]=bays.find(b=>b[0]==='truck');
 assert(own.blocks(site.x+x,site.z+z,true));own.sold.add('truck');
 assert(!own.blocks(site.x+x,site.z+z,true));assert.equal(own.nearest(site.x+x,site.z+z),null);
 assert(layout.blocks(site.x+x,site.z+z,true),'a venda vale só para aquele pátio');
});
// Raio de curva de cada veículo (distância entre eixos ÷ tangente do volante), arredondado para mais.
const TURN={utv:1.7,bike:1.6,raptor:3.2,truck:2.4,medium:2.6,tracked:1.7,tractor:1.6,boreal:1.9,q4:1.9,brasa:3.8,compact:1.25,combine:1.75};
test('todo veículo comprado sai da vaga pelo portão de frente, com os outros ainda expostos',()=>{
 assert.deepEqual(Object.keys(TURN).sort(),bays.map(b=>b[0]).filter(id=>id!=='trailer').sort());
 for(const [id,R] of Object.entries(TURN)){
  const own=vertsLayout(site),[,bx,bz,yaw]=bays.find(b=>b[0]===id);own.sold.add(id);if(id==='compact')own.sold.add('trailer');
  const world={W:192,H:192,idx:(x,z)=>x+192*z,waterAt:()=>false,publicRoads:{mask:[]},agroBlockAt:i=>own.blocks(i%192,Math.floor(i/192),true)};
  const [w,nose,tail]=id==='combine'?[1.95,1.9,1.6]:VEHICLE_BODY[id];
  const free=(x,z,a)=>{
   if(id==='combine'?!canCombineCross(world,x,z,a,()=>false):id==='truck'?!canHaulAt(world,x,z,a):
    ['tractor','tracked','medium','boreal','q4','brasa'].includes(id)&&!canTractorOccupy(world,x,z,a,world.agroBlockAt,['brasa','boreal','q4'].includes(id)?id:id==='medium'))return false;
   const c=Math.cos(a),s=Math.sin(a);
   for(let v=-tail;v<=nose+.01;v+=(nose+tail)/8)for(const u of [-w,0,w])if(own.blocks(x+u*c+v*s,z-u*s+v*c,true))return false;
   return true;
  };
  const o=showroomModel(id).userData.offset,c=Math.cos(yaw),s=Math.sin(yaw);
  const start={x:site.x+bx+o.x*c+o.z*s,z:site.z+bz-o.x*s+o.z*c,yaw};
  assert(free(start.x,start.z,yaw),id+' cabe na vaga');
  const open=[start],seen=new Set();let out=false;
  const left=q=>Math.hypot(q.x-site.x+3,q.z-site.z-25.5),order=(a,b)=>left(b)-left(a);
  while(open.length&&!out){
   const q=open.pop(),key=[Math.round(q.x*4),Math.round(q.z*4),(Math.round(q.yaw/(Math.PI/12))%24+24)%24].join();
   if(seen.has(key))continue;seen.add(key);if(q.z>site.z+25.5){out=true;break;}
   for(const t of [-1,-.5,0,.5,1]){
    let p=q,ok=true;
    for(let i=0;i<4&&ok;i++){const a=p.yaw+t*.1/R;p={x:p.x+Math.sin(a)*.1,z:p.z+Math.cos(a)*.1,yaw:a};ok=free(p.x,p.z,a);}
    if(ok)open.push(p);
   }
   if(open.length>1)open.sort(order);
  }
  assert(out,id+' não consegue sair do pátio');
 }
});
test('Pisos pintados da mesma altura nunca se sobrepõem em cores diferentes',async()=>{
 const pen=new Proxy({},{get:(_,k)=>k==='measureText'?()=>({width:1}):()=>({addColorStop(){}}),set:()=>true}),old=globalThis.document;
 globalThis.document={createElement:()=>({getContext:()=>pen,style:{}}),createElementNS:()=>({style:{}})};
 try{
  const {buildVerts}=await import('../verts-model.js'),scene=new T.Scene();buildVerts(scene,site);
  const m=new T.Matrix4(),c=new T.Color(),p=new T.Vector3(),q=new T.Quaternion(),s=new T.Vector3(),plates=[];
  scene.traverse(o=>{if(o.isInstancedMesh&&o.material.polygonOffset&&!o.material.transparent)for(let i=0;i<o.count;i++){
   o.getMatrixAt(i,m);m.decompose(p,q,s);o.getColorAt(i,c);
   // As pedrinhas espalhadas têm poucos centímetros e não contam.
   if(Math.max(s.x,s.z)>.2)plates.push({m:o.material,c:c.getHex(),x:p.x,z:p.z,w:s.x/2,d:s.z/2});
  }});
  assert(plates.length>40);const clash=[];
  plates.forEach((a,i)=>plates.slice(i+1).forEach(b=>{if(a.m===b.m&&a.c!==b.c&&a.w+b.w-Math.abs(a.x-b.x)>.001&&a.d+b.d-Math.abs(a.z-b.z)>.001)clash.push([a,b].map(k=>k.c.toString(16)+' em '+k.x.toFixed(2)+','+k.z.toFixed(2)).join(' × '));}));
  assert.deepEqual(clash,[]);
 }finally{globalThis.document=old;}
});
