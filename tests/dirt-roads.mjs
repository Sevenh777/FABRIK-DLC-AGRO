import {test} from 'node:test';
import assert from 'node:assert/strict';
import * as T from 'three';
import {buildRoadSurface,roadGrain} from '../base-3d/road-surface-001.js';
import {createVillageScenery} from '../base-3d/village-scenery-001.js';
import {createSandboxSurfaces} from '../sandbox-surfaces-001.js';

function fixture(){
 const W=48,H=32,idx=(x,z)=>x+z*W,coords=i=>({x:i%W,z:Math.floor(i/W)});
 const mask=new Uint8Array(W*H),spine=[];
 const add=(x,z)=>{
  spine.push(idx(x,z));
  for(let a=x-1;a<=x+1;a++)for(let b=z-1;b<=z+1;b++)mask[idx(a,b)]=1;
 };
 for(let x=3;x<45;x++)add(x,8);
 for(let z=9;z<25;z++)add(22,z);
 return {W,H,idx,coords,waterAt:()=>false,publicRoads:{spine,mask}};
}

test('Terra seca tem duas trilhas finas mais escuras e centro claro',()=>{
 const {width,height,data}=roadGrain();
 function red(u){
  let sum=0;
  for(let j=0;j<height;j++)sum+=data[(j*width+Math.floor(u*width))*4];
  return sum/height;
 }
 for(const x of [.295,.705])assert(red(x)<red(.5)-10);
 assert(red(.06)<red(.5)-8);
});

test('Estrada varia dentro da faixa, com relevo baixo e sem mudar a rota',()=>{
 const w=fixture(),before=structuredClone(w.publicRoads);
 const chunks=buildRoadSurface(w);
 assert.deepEqual(buildRoadSurface(w),chunks);
 assert.deepEqual(w.publicRoads,before);
 const centers=[];
 for(const c of chunks){
  const count=c.points.length/3;
  assert.equal(c.colors.length,count*(c.detail?4:3));
  assert.equal(c.cells.length,count*2);
  assert(c.tri.every(i=>i>=0&&i<count));assert(c.points.every(Number.isFinite));
  if(c.detail)continue;
  for(let i=0;i<count;i++){
   const [x,y,z]=c.points.slice(i*3,i*3+3);
   assert(y>=0&&y<.043);
   if(c.uv[i*2]===.5&&x<20)centers.push(z);
  }
 }
 assert(Math.max(...centers)-Math.min(...centers)>.45);
 assert(centers.every(z=>Math.abs(z-8)<.5));
});

test('Trecho contínuo entre setores e na junção, com recorte e escavação persistentes',()=>{
 const w=fixture(),scene=new T.Scene(),village=createVillageScenery(scene);
 const edits=createSandboxSurfaces(w),height=()=>0;
 const apron=new Set([w.idx(3,8),w.idx(4,8)]);
 village.rebuildRoads(w,apron,null,edits,height);
 const ground=scene.getObjectByName('village_roads').children.filter(m=>!m.material.transparent);
 const ray=new T.Raycaster(new T.Vector3(),new T.Vector3(0,-1,0));
 function hits(x,z){ray.ray.origin.set(x,1,z);return ray.intersectObjects(ground,false);}
 assert.equal(hits(4,8).length,0);
 for(let x=5;x<=44;x+=.125)assert(hits(x,8).length);
 for(let z=8;z<=24;z+=.125)assert(hits(22,z).length);
 const i=w.idx(14,8),mesh=hits(14,8)[0].object;
 assert.equal(mesh.material.alphaMap.channel,1);
 assert.equal(mesh.material.alphaMap.image.data[w.idx(14,10)*2+1],0,'não invade lavoura vizinha');
 assert.equal(mesh.material.alphaMap.image.data[i*2+1],255);
 edits.erase(i);village.refreshMask();
 assert.equal(mesh.material.alphaMap.image.data[i*2+1],0);
 assert.equal(mesh.material.alphaMap.image.data[(i+1)*2+1],255);
 const area={x:14,z:8,width:1,depth:1};
 for(let j=0;j<2;j++)village.fitTerrain(area,()=>-.4);
 assert(Math.abs(hits(14,8)[0].point.y+.38)<.02);
 const restored=createSandboxSurfaces(w,edits.snapshot());
 w.publicRoads.mask[i]=1;restored.restore();
 village.rebuildRoads(w,apron,null,restored,height);
 assert.equal(scene.getObjectByName('Estrada de chão').material.alphaMap.image.data[i*2+1],0);
});
