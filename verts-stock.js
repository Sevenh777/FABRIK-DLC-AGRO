import * as T from 'three';
import {createCompactRig} from './compact-tractor-model-001.js?v=012';
import {createMedium,UNIT} from './medium-fabse7-001.js?v=002';
import {createBoreal} from './boreal-001.js?v=003';
import {createQ4} from './mtz-q4-001.js?v=002';
import {createBrasa} from './brasa-x6-001.js?v=002';
import {createAgroTractor} from './tractor-model-001.js?v=012';
import {createUTV} from './utv-model-001.js?v=005';
import {createTrailBike} from './trail-bike-model-001.js?v=013';
import {createRangerRaptor} from './ranger-raptor-model-001.js?v=011';
import {createAgroTruck} from './agro-truck-model-001.js?v=010';
import {createAgroCombine} from './combine-model-001.js?v=011';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';
import {buildGrainHeader} from './grain-header-001.js?v=001';
import {buildPlow} from './fabse7-plow-001.js?v=005';
import {buildSeeder} from './fabse7-seeder-001.js?v=002';
import {buildFertilizer} from './fabse7-fertilizer-001.js?v=001';
import {CAMP_FLEET} from './campaign-001.js?v=035';

const tools={plow:buildPlow,seed:buildSeeder,fertilizer:buildFertilizer};
const vehicles={trailer:createCompactRig,compact:createCompactRig,medium:g=>createMedium(g,CAMP_FLEET.medium.scale),boreal:createBoreal,q4:createQ4,brasa:createBrasa,tractor:createAgroTractor,
 tracked:g=>createAgroTractor(g,{...CAMP_FLEET.tracked,accent:CAMP_FLEET.tracked.paint,tracked:true}),
 utv:createUTV,bike:createTrailBike,raptor:createRangerRaptor,truck:createAgroTruck,
 combine:g=>createAgroCombine(g,null,buildGrainHeader)};

// Independent presentation poses, never registered as player vehicles or hitch targets.
export function displayModel(id){
 const g=new T.Group();
 if(tools[id]){
  const {root}=tools[id]();
  root.scale.setScalar(UNIT*1.03);g.add(root);
 }else{
  const model=vehicles[id](g),pose={x:0,z:0,yaw:0,steer:0,speed:0};
  if(id==='trailer')model.render(pose,pose);
  else if(id==='compact')model.render(pose,null);
  else if(id==='bike')model.render(pose,0);
  else model.render(pose);
  for(const child of [...g.children])if(child!==(id==='trailer'?model.cart:model.root))g.remove(child);
 }
 g.name='VERTS · '+id;g.updateMatrixWorld(true);
 const box=new T.Box3(),tmp=new T.Box3();
 g.traverseVisible(o=>{
  if(!o.isMesh)return;
  const shape=o.isInstancedMesh?o:o.geometry;
  if(!shape.boundingBox)shape.computeBoundingBox();
  box.union(tmp.copy(shape.boundingBox).applyMatrix4(o.matrixWorld));
 });
 const center=box.getCenter(new T.Vector3());
 center.y=box.min.y;
 for(const child of g.children)child.position.sub(center);
 g.userData.size=box.getSize(new T.Vector3());
 // Onde fica a origem de direção do veículo em relação ao centro da vaga.
 g.userData.offset={x:-center.x,z:-center.z};
 return g;
}

// The showroom has no moving parts. Combine solid pieces into one indexed mesh
// per machine and leave glass, badges and screens on their original materials.
const paint=new T.MeshStandardMaterial({flatShading:true,vertexColors:true,roughness:.81,metalness:.06,side:T.DoubleSide});
const templates=new Map();
export function showroomModel(id){
 if(templates.has(id))return templates.get(id).clone();
 const src=displayModel(id),result=new T.Group(),solids=[],lights=new Map();
 src.updateMatrixWorld(true);
 let vertices=0,indices=0;
 src.traverseVisible(o=>{
  if(!o.isMesh)return;
  const m=o.material,g=o.geometry,n=o.isInstancedMesh?o.count:1;
  // O neon mantém o brilho próprio: uma malha por material, sem a luz do pátio.
  if(m.userData.neon){
   if(!lights.has(m))lights.set(m,[]);
   lights.get(m).push(g.clone().applyMatrix4(o.matrixWorld));return;
  }
  if(m.transparent||m.map||m.alphaMap||!m.color||!g.attributes.position){
   const copy=o.clone(false);o.matrixWorld.decompose(copy.position,copy.quaternion,copy.scale);
   result.add(copy);return;
  }
  vertices+=g.attributes.position.count*n;indices+=(g.index?.count??g.attributes.position.count)*n;
  solids.push(o);
 });
 const geo=new T.BufferGeometry(),xyz=new Float32Array(vertices*3),rgb=new Float32Array(vertices*3);
 const index=vertices<65536?new Uint16Array(indices):new Uint32Array(indices);
 const v=new T.Vector3(),c=new T.Color(),base=new T.Color(),mat=new T.Matrix4();
 let off=0,k=0;
 for(const o of solids){
  const g=o.geometry,{position,color}=g.attributes;
  for(let j=0;j<(o.isInstancedMesh?o.count:1);j++){
   if(o.isInstancedMesh){o.getMatrixAt(j,mat);mat.premultiply(o.matrixWorld);}else mat.copy(o.matrixWorld);
   base.copy(o.material.color);
   if(o.instanceColor){o.getColorAt(j,c);base.multiply(c);}
   for(let i=0;i<position.count;i++){
    v.fromBufferAttribute(position,i).applyMatrix4(mat).toArray(xyz,(off+i)*3);
    if(color&&o.material.vertexColors)c.fromBufferAttribute(color,i).multiply(base);else c.copy(base);
    c.toArray(rgb,(off+i)*3);
   }
   for(let i=0;i<(g.index?.count??position.count);i++)index[k++]=off+(g.index?g.index.getX(i):i);
   off+=position.count;
  }
 }
 for(const [m,list] of lights)result.add(new T.Mesh(mergeGeometries(list),m));
 geo.setAttribute('position',new T.BufferAttribute(xyz,3));geo.setAttribute('color',new T.BufferAttribute(rgb,3));
 geo.setIndex(new T.BufferAttribute(index,1));
 result.add(new T.Mesh(geo,paint));result.name=src.name;result.userData.offset=src.userData.offset;
 templates.set(id,result);return result.clone();
}
