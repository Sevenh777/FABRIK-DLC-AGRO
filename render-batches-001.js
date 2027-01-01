// Cache exact opaque geometry of parked vehicles for rendering only.
// Originals remain the authoritative scene graph for controls, collision and damage.
import * as T from 'three';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';

export function createVehicleRenderBatches(scene){
 const records=new Map(),identity=new T.Matrix4();
 const eligible=o=>o.isMesh&&!o.isInstancedMesh&&!o.isSkinnedMesh&&!o.children.length&&
  o.geometry?.attributes.position&&!o.morphTargetInfluences&&!Array.isArray(o.material)&&
  (o.material?.isMeshStandardMaterial||o.material?.isMeshBasicMaterial||o.material?.isMeshLambertMaterial)&&
  !o.material.transparent&&!o.material.wireframe&&!o.material.displacementMap&&
  (o.material.onBeforeCompile===T.Material.prototype.onBeforeCompile||o.material.userData.batchSafe)&&
  o.onBeforeRender===T.Object3D.prototype.onBeforeRender&&o.onAfterRender===T.Object3D.prototype.onAfterRender&&
  !o.customDepthMaterial&&!o.customDistanceMaterial&&
  o.geometry.drawRange.start===0&&o.geometry.drawRange.count===Infinity&&o.matrixWorld.determinant()>0&&
  Object.keys(o.geometry.attributes).every(k=>['position','normal','uv','uv1','color','tangent'].includes(k)&&!o.geometry.attributes[k].isInterleavedBufferAttribute);
 const release=r=>{for(const m of r?.batches??[])m.mesh.geometry.dispose();};
 const flags=o=>[o.castShadow,o.receiveShadow,o.layers.mask,o.renderOrder];
 function snapshot(objects){
  return objects.map(o=>{
   const g=o.geometry,attrs=Object.entries(g.attributes).sort(([a],[b])=>a.localeCompare(b)),state=flags(o);
   const key=[o.material.id,...state,!!g.index,...attrs.map(([n,a])=>[n,a.itemSize,a.normalized,a.array?.constructor.name].join(':'))].join('|');
   return {o,g,m:o.material,key,state,matrix:o.matrixWorld.clone(),names:attrs.map(([n])=>n),
    versions:[g.index?.version,...attrs.map(([,a])=>a.version)],attributes:[g.index,...attrs.map(([,a])=>a)]};
  });
 }
 function same(list,objects){
  return list.length===objects.length&&list.every((x,i)=>{
   const o=objects[i],g=o.geometry;if(o!==x.o||g!==x.g||o.material!==x.m||o.castShadow!==x.state[0]||o.receiveShadow!==x.state[1]||o.layers.mask!==x.state[2]||o.renderOrder!==x.state[3]||!o.matrixWorld.equals(x.matrix)||
    g.index!==x.attributes[0]||g.index?.version!==x.versions[0]||Object.keys(g.attributes).length!==x.names.length)return false;
   return x.names.every((n,j)=>g.attributes[n]===x.attributes[j+1]&&g.attributes[n].version===x.versions[j+1]);
  });
 }
 function build(list){
  const bins=new Map(),batches=[];
  for(const item of list){let bin=bins.get(item.key);if(!bin)bins.set(item.key,bin=[]);bin.push(item);}
  for(const bin of bins.values()){
   if(bin.length<2)continue;
   const pieces=bin.map(x=>x.g.clone().applyMatrix4(x.matrix));
   const geo=mergeGeometries(pieces,false);for(const g of pieces)g.dispose();
   if(!geo)continue;
   geo.computeBoundingSphere();
   const source=bin[0].o,mesh=new T.Mesh(geo,source.material);
   mesh.name='agro-vehicle-render-batch';mesh.castShadow=source.castShadow;mesh.receiveShadow=source.receiveShadow;
   mesh.layers.mask=source.layers.mask;mesh.renderOrder=source.renderOrder;
   mesh.matrixAutoUpdate=false;mesh.matrix.copy(identity);
   batches.push({mesh,sources:bin.map(x=>x.o)});
  }
  return batches;
 }
 return {render(draw){
  const hidden=[],added=[],auto=scene.matrixWorldAutoUpdate;
  // The normal renderer updates this same graph; do it once before caching poses.
  if(auto)scene.updateMatrixWorld();
  scene.matrixWorldAutoUpdate=false;
  // Only independent top-level vehicle roots. Display models inside Verts,
  // skinned farmers, decals, transparent glass and instanced tires stay untouched.
  const children=scene.children.filter(o=>o.userData.vehicleName);
  const live=new Set(children);
  for(const [root,r] of records)if(!live.has(root)){release(r);records.delete(root);}
  try{
   for(const root of children){
    if(!root.visible)continue;
    const objects=[];root.traverseVisible(o=>{if(eligible(o))objects.push(o);});const old=records.get(root);
    if(objects.length<12){release(old);records.delete(root);continue;}
    if(!old||!same(old.list,objects)){
     release(old);records.set(root,{list:snapshot(objects),batches:null});continue;
    }
    // Require two equal consecutive snapshots: moving/working vehicles keep
    // their original rendering. Rebuild after any transform, damage, light or visibility change.
    old.batches??=build(old.list);
    for(const {mesh,sources} of old.batches){
     for(const source of sources){source.visible=false;hidden.push(source);}
     scene.add(mesh);mesh.updateWorldMatrix(false,false);added.push(mesh);
    }
   }
   return draw();
  }finally{
   scene.matrixWorldAutoUpdate=auto;
   for(const source of hidden)source.visible=true;
   for(const mesh of added)mesh.removeFromParent();
  }
 },dispose(){for(const r of records.values())release(r);records.clear();}};
}
