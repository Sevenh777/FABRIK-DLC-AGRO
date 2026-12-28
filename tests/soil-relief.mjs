import test from 'node:test';import assert from 'node:assert/strict';
import {makeSoilRelief} from '../agriculture-visual-001.js';
test('soil worked in 3D has uneven ridges, real normals and periodic edges',()=>{
 for(const kind of ['tilled','sown']){
  const g=makeSoilRelief(kind),p=g.attributes.position,n=g.attributes.normal;
  assert(g.boundingBox.max.y-g.boundingBox.min.y>(kind==='tilled'?.05:.02));
  assert(g.boundingBox.max.y<.09);
  assert(Array.from(n.array).some((v,i)=>i%3===0&&Math.abs(v)>.1));
  for(let y=0;y<=8;y++)assert(Math.abs(p.getY(y*25)-p.getY(y*25+24))<1e-6);
  for(let x=0;x<=24;x++)assert(Math.abs(p.getY(x)-p.getY(x+8*25))<1e-6);
  g.dispose();
 }
});
import * as T from 'three';
import {createAgricultureVisual} from '../agriculture-visual-001.js';
const plot={id:1,stock:0,x:4,z:5,width:2,depth:2,area:4,cover:'1111',axis:'z',plantedAt:null};
test('mixed plots taper at boundaries and holes without a crate on empty ground',()=>{
 const visual=createAgricultureVisual(new T.Scene());
 visual.sync([plot]);
 const group=visual.root.children[0],bin=group.children.find(c=>c.isGroup);
 const layer=group.getObjectByName('agro-soil-tilled'),a=layer.geometry.attributes;
 assert.deepEqual([...a.rim.array.slice(0,4)],[0,0,1,1]);
 assert.equal(a.corners.getW(0),1);assert.equal(bin.visible,false);
 visual.sync([{...plot,cover:'1122',stock:2}]);
 assert.equal(layer.count,2);assert.equal(a.rim.getW(0),2);assert.equal(a.corners.getW(0),2);
 assert.equal(bin.visible,true);visual.setDriving(1);assert.equal(bin.visible,false);
 visual.dispose();
});
test('free soil follows terrain edits only near the plot, including rotated rows',()=>{
 let slope=.2;
 const visual=createAgricultureVisual(new T.Scene(),{height:(x,z)=>slope*x+.1*z});
 visual.sync([{...plot,free:true,axis:'x'}]);
 const bed=visual.root.getObjectByName('agro-soil-tilled').geometry.attributes.bed0;
 assert(Math.abs(bed.getX(0)+.15)<1e-6);
 slope=.4;
 visual.terrainChanged([{x:20,z:30,width:2,depth:2}]);
 assert(Math.abs(bed.getX(0)+.15)<1e-6);
 visual.terrainChanged([{x:4,z:5,width:1,depth:1}]);
 assert(Math.abs(bed.getX(0)+.25)<1e-6);
 visual.dispose();
});
test('fixed fields have no underlying plate and only fade towards grass',()=>{
 const visual=createAgricultureVisual(new T.Scene());
 visual.sync([{...plot,cover:'1100'}]);
 const field=visual.root.children[0],raw=field.getObjectByName('agro-soil-raw');
 assert(field.isGroup);assert.equal(raw.count,2);
 const soil=field.getObjectByName('agro-soil-tilled');
 assert.equal(soil.material.transparent,true);
 assert.deepEqual([...soil.geometry.attributes.rim.array.slice(0,4)],[0,0,1,2]);
 visual.sync([plot]);
 assert(!raw.visible);assert.equal(raw.count,0);
 visual.dispose();
});
test('watering updates soil without rebuilding the field, and clears after harvesting',()=>{
 const v=createAgricultureVisual(new T.Scene());
 const p={...plot,cover:'2222',plantedAt:0,crop:'wheat'};
 v.sync([p]);
 const layer=v.root.getObjectByName('agro-soil-sown'),c=layer.instanceColor,version=layer.instanceMatrix.version;
 assert.equal(c.getZ(0),0);
 const watered={...p,watered:'1100'};
 v.sync([watered]);
 assert.deepEqual([0,1,2,3].map(i=>c.getZ(i)),[1,1,0,0]);
 assert.deepEqual([c.getY(0),c.getY(1)],[4,1]);
 assert.equal(layer.instanceMatrix.version,version);
 v.sync([watered],100000);
 assert.equal(layer.material.name,'soil-planted');assert.equal(c.getZ(0),1);
 v.sync([{...plot,cover:'0000'}]);v.sync([p]);
 assert.equal(c.getZ(0),0);assert.equal(c.getY(1),0);
 v.dispose();
});
test('map water reaches worked cells, drains away and suppresses puddles on slopes',()=>{
 let wet=false,slope=0;
 const v=createAgricultureVisual(new T.Scene(),{height:x=>slope*x,moisture:x=>wet&&x===4?1:0});
 v.sync([{...plot,free:true,cover:'11.1'}]);
 const c=v.root.getObjectByName('agro-soil-tilled').instanceColor;
 assert.equal(c.getZ(0),0);
 wet=true;v.waterChanged();
 assert.deepEqual([0,1,2].map(i=>c.getZ(i)),[1,0,0]);
 assert.equal(c.getY(0),0);
 slope=.25;v.terrainChanged([{x:4,z:5,width:1,depth:1}]);
 assert.equal(c.getZ(0),.5);
 wet=false;v.waterChanged();assert.equal(c.getZ(0),0);
 v.dispose();
});
test('one loam texture survives the crop cycle, including compact soil and the return after harvest',()=>{
 const v=createAgricultureVisual(new T.Scene()),soil=k=>v.root.getObjectByName('agro-soil-'+k);
 v.sync([{...plot,cover:'0122'}]);
 const map=soil('tilled').material.map;
 assert.equal(map.image.width,512);
 assert.equal(soil('raw').material.map,map);assert.equal(soil('sown').material.map,map);
 const range=k=>{const b=soil(k).geometry.boundingBox;return b.max.y-b.min.y;};
 assert(range('raw')>0&&range('raw')<range('sown')&&range('sown')<range('tilled'));
 const planted={...plot,cover:'2222',plantedAt:0,crop:'wheat',watered:'1001'};
 for(const t of [0,120,300,900]){
  v.sync([planted],t);
  assert.equal(soil('sown').material.map,map);
  assert.equal(soil('sown').material.name,t?'soil-planted':'soil-sown');
  assert.equal(soil('sown').instanceColor.getZ(0),1);
 }
 v.sync([{...plot,cover:'0000'}]);assert.equal(soil('raw').material.map,map);
 let disposed=0;map.addEventListener('dispose',()=>disposed++);v.dispose();assert.equal(disposed,1);
});
test('sprouts follow the two seeded ridges on either axis and sample height at their roots',()=>{
 const height=(x,z)=>.1*x+.04*z,v=createAgricultureVisual(new T.Scene(),{height});
 for(const axis of ['x','z']){
  v.sync([{...plot,axis,free:true,cover:'2222',plantedAt:0,crop:'wheat'}],120);
  const shoots=v.root.getObjectByName('agro-wheat'),m=new T.Matrix4();
  for(let i=0;i<shoots.count;i++){
   shoots.getMatrixAt(i,m);
   const x=m.elements[12]+4.5,z=m.elements[14]+5.5,u=axis==='x'?z:x;
   assert(Math.abs(Math.abs(u-Math.round(u))-.25)<.02);
   assert(Math.abs(m.elements[13]-height(x,z)-.028)<1e-5);
  }
 }
 v.dispose();
});
