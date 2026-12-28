// Acabamento rígido em cores de vértice, uma malha por articulação.
import * as T from 'three';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';
const ink=0x242829,steel=0x596268,metal=0xa7aeaa;
export function farmFinish(){
 const parts=new Map(),material=new T.MeshStandardMaterial({vertexColors:true,roughness:.74,metalness:.11,flatShading:true});
 function put(p,color,g,x,y,z,rx=0,ry=0,rz=0){
  if(g.index){const raw=g.toNonIndexed();g.dispose();g=raw;}
  g.rotateY(ry).rotateX(rx).rotateZ(rz).translate(x,y,z);
  const tint=new T.Color(color),data=new Float32Array(g.attributes.position.count*3);
  for(let i=0;i<data.length;i+=3)tint.toArray(data,i);
  g.setAttribute('color',new T.BufferAttribute(data,3));
  if(!parts.has(p))parts.set(p,[]);
  parts.get(p).push(g);
 }
 const box=(p,c,x,y,z,w,h,d,...rot)=>put(p,c,new T.BoxGeometry(w,h,d),x,y,z,...rot);
 const disc=(p,c,x,y,z,r,h,axis='x',n=12)=>put(p,c,new T.CylinderGeometry(r,r,h,n),x,y,z,axis==='z'?Math.PI/2:0,0,axis==='x'?Math.PI/2:0);
 // Seções longitudinais [z, meia largura, base, topo, chanfro].
 function shell(p,c,rows){
  const pos=[],rings=rows.map(([z,w,b,t,k])=>[[-w,b,z],[w,b,z],[w,t-k,z],[w-k,t,z],[k-w,t,z],[-w,t-k,z]]);
  for(let j=1;j<rings.length;j++)for(let i=0;i<6;i++){
   const a=rings[j-1],b=rings[j],n=(i+1)%6;
   pos.push(...a[i],...a[n],...b[n],...a[i],...b[n],...b[i]);
  }
  for(let i=1;i<5;i++){
   const a=rings[0],b=rings.at(-1);
   pos.push(...a[0],...a[i+1],...a[i],...b[0],...b[i],...b[i+1]);
  }
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));
  g.setAttribute('uv',new T.BufferAttribute(new Float32Array(pos.length/3*2),2));g.computeVertexNormals();
  put(p,c,g,0,0,0);
 }
 function tire(p,s,r,w,farm=false){
  const x=s*w/2,hub=farm?0xe9d6a4:metal;
  disc(p,0x202326,0,0,0,r*.936,w*.95,'x',20);
  const n=farm?16:22;
  for(let j=0;j<n;j++){
   const a=j*2*Math.PI/n;
   for(const side of [-1,1])box(p,0x303436,side*w*.251,r*.951*Math.cos(a),r*.951*Math.sin(a),w*.52,r*.092,r*(farm?.155:.105),a,side*(farm?.43:.23));
  }
  for(const [color,radius,depth] of [[0x2a2d30,.83,0],[hub,.59,.025],[steel,.49,.045],[hub,.423,.055],[ink,.207,.08],[steel,.152,.105]])
   disc(p,color,x+s*r*depth,0,0,r*radius,r*.045,'x',16);
  for(let j=0;j<6;j++)disc(p,steel,x+s*r*.091,r*.298*Math.cos(j*Math.PI/3),r*.298*Math.sin(j*Math.PI/3),r*.046,r*.044,'x',6);
 }
 function finish(){
  for(const [p,list] of parts){
   const mesh=new T.Mesh(mergeGeometries(list),material);mesh.name='SET7 · acabamento';p.add(mesh);
   list.forEach(g=>g.dispose());
  }
  parts.clear();
 }
 return {box,disc,shell,tire,put,finish};
}
