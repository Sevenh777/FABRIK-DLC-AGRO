import assert from 'node:assert/strict';
import test from 'node:test';
import {readFileSync} from 'node:fs';
import {createAgroWorld} from '../agro-world.js';
import {canTractorOccupy} from '../tractor-collision-001.js';
import {createOldVillage,villageSite,BUILDINGS,PROPS,FENCES,NOTES,TRAIL,RESERVE,buildingSolids,fenceSolids} from '../old-village-001.js';
import {createOldVillageModel} from '../old-village-model-001.js';
import * as T from 'three';

const map=JSON.parse(readFileSync(new URL('../mapa-fabrik.json',import.meta.url),'utf8'));
const all=[...BUILDINGS.map(b=>[b.id,buildingSolids(b)]),...PROPS.map(p=>[p.id,p.solids]),...FENCES.map((f,i)=>['cerca-'+i,fenceSolids(f)])];
test('ruínas cabem na reserva, fora de estrada e água, sem uma atravessar a outra',()=>{
 const w=createAgroWorld(map),site=villageSite(w);assert.deepEqual(site,{x:47,z:91});
 for(const [id,list] of all)for(const q of list){
  assert(q.x0>-RESERVE&&q.x1<RESERVE&&q.z0>-RESERVE&&q.z1<RESERVE,id);
  for(let z=q.z0;z<=q.z1+.01;z+=.4)for(let x=q.x0;x<=q.x1+.01;x+=.4){const i=w.idx(Math.round(site.x+x),Math.round(site.z+z));assert(i>=0&&!w.publicRoads.mask[i]&&!w.waterAt(i),id);}
 }
 for(let i=0;i<all.length;i++)for(let j=i+1;j<all.length;j++){
  if(all[i][0].startsWith('cerca')&&all[j][0].startsWith('cerca'))continue; // cantos da mesma cerca
  for(const a of all[i][1])for(const b of all[j][1])assert(a.x1<=b.x0||b.x1<=a.x0||a.z1<=b.z0||b.z1<=a.z0,all[i][0]+' × '+all[j][0]);
 }
});
test('da trilha se chega a pé a todas as construções e a cada texto',()=>{
 const v=createOldVillage({x:0,z:0}),S=.1,key=(x,z)=>Math.round(x/S)+':'+Math.round(z/S),seen=new Set(),line=[[TRAIL.at(-1)[0],TRAIL.at(-1)[1]]];
 while(line.length){const [x,z]=line.pop(),k=key(x,z);if(seen.has(k)||Math.abs(x)>13||z>13||z<-18||v.blocks(x,z,.17))continue;seen.add(k);line.push([x+S,z],[x-S,z],[x,z+S],[x,z-S]);}
 for(const b of BUILDINGS)assert(seen.has(key(b.x,b.z)),b.id+' tem entrada livre');
 for(const n of NOTES)assert([...seen].some(k=>{const [x,z]=k.split(':').map(n=>n*S);return v.note(x,z)?.id===n.id;}),n.id);
});
test('veículo não atravessa parede e passa pelo caminho',()=>{
 const w=createAgroWorld(map),site=villageSite(w),v=createOldVillage(site),free=(x,z)=>canTractorOccupy(w,site.x+x,site.z+z,0,()=>false);
 assert(free(-6.6,7));w.scenerySolid=(x,z)=>v.blocks(x,z,.08);assert(!free(-6.6,7));assert(free(.2,-3.4));
});
test('o que já existia no terreno fica; demolir libera a célula',()=>{
 const field={x0:-6,x1:-3,z0:6,z1:9},v=createOldVillage({x:0,z:0},(id,x0,x1,z0,z1)=>x0<field.x1&&x1>field.x0&&z0<field.z1&&z1>field.z0);
 assert.deepEqual(v.off,['capela']);assert(!v.has('capela')&&!v.blocks(-6.6,7));assert(v.has('poco'));
 assert(v.reserved(1.8,3.4));v.remove('poco');v.free(2,3);assert(!v.reserved(1.8,3.4)&&!v.blocks(1.8,3.4));
 assert(!v.reserved(20,0));
});
test('textos do povoado são curtos e só aparecem de perto',()=>{
 const v=createOldVillage({x:0,z:0});assert.equal(v.note(0,-2),null);
 for(const n of NOTES)assert(n.text.join(' ').length<100);
 v.remove('ruina-oeste');assert.equal(v.note(-8.75,-1.65),null,'a página some com a casa');
});
test('modelo leve, no chão e com detalhes só de perto',()=>{
 const scene=new T.Scene(),v=createOldVillage({x:0,z:0}),m=createOldVillageModel(scene,v);let tri=0,calls=0;
 const count=()=>{tri=calls=0;m.root.traverseVisible(o=>{if(o.isMesh){calls++;tri+=o.geometry.attributes.position.count/3;}});};
 const cam={position:new T.Vector3(0,1,0)};m.update(cam,1);count();console.log('povoado:',tri,'triângulos,',calls,'malhas');assert(tri<90000&&calls<48,tri+' / '+calls);const near=tri;
 cam.position.set(60,4,0);m.update(cam,1);count();assert(tri<near*.75);
 cam.position.set(200,4,0);m.update(cam,1);assert(!m.root.visible);
 for(const [id,g] of m.groups){const b=new T.Box3().setFromObject(g);assert(b.min.y>-.45&&b.min.y<.08,id+' '+b.min.y);assert([b.min.x,b.max.x,b.min.z,b.max.z].every(n=>Math.abs(n)<12.6),id);}
 m.root.traverse(o=>{if(o.isMesh)assert(o.geometry.attributes.position.array.every(Number.isFinite),o.name);});
});
test('nenhuma parede fecha a porta das casas, e cada janela é montada uma vez só',()=>{
 const scene=new T.Scene(),v=createOldVillage({x:0,z:0}),m=createOldVillageModel(scene,v);scene.updateMatrixWorld(true);
 const ray=new T.Raycaster(),walls=[];scene.traverse(o=>{if(o.isMesh&&/^povoado:(casa|capela)[^ ]*$/.test(o.name))walls.push(o);});
 assert.equal(walls.length,3);
 for(const b of [{x:-4.0,z:-5.5},{x:6.0,z:-5.7}])for(const dx of [-.3,0,.3])for(const y of [.6,1,1.4]){
  ray.set(new T.Vector3(b.x+dx,y,b.z+.35),new T.Vector3(0,0,-1));ray.far=.7;
  assert.equal(ray.intersectObjects(walls).length,0,'vão livre em '+[b.x+dx,y]);
 }
});
