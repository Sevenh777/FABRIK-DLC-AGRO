import * as T from 'three';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';

// One vertex-coloured draw per rigid group, regardless of the number of fasteners.
export function implementParts(root){
 const parts=new Map();
 const mat=new T.MeshStandardMaterial({vertexColors:true,roughness:.68,metalness:.18,flatShading:true});
 const up=new T.Vector3(0,1,0),pi=Math.PI;
 function add(p,col,g,x=0,y=0,z=0){
  if(g.index){const tmp=g.toNonIndexed();g.dispose();g=tmp;}
  g.deleteAttribute('uv');g.translate(x,y,z);
  const tint=new T.Color(col),a=new Float32Array(g.attributes.position.count*3);
  for(let i=0;i<a.length;i+=3)tint.toArray(a,i);
  g.setAttribute('color',new T.BufferAttribute(a,3));
  if(!parts.has(p))parts.set(p,[]);
  parts.get(p).push(g);
 }
 function box(p,col,x,y,z,w,h,d,angle=0){
  add(p,col,new T.BoxGeometry(w,h,d).rotateX(angle),x,y,z);
 }
 function hub(p,col,x,y,z,r,l,n=10){
  add(p,col,new T.CylinderGeometry(r,r,l,n).rotateZ(pi/2),x,y,z);
 }
 function link(p,col,a,b,width,depth=width){
  const A=new T.Vector3(...a),B=new T.Vector3(...b),v=B.clone().sub(A);
  const g=new T.BoxGeometry(width,v.length(),depth);
  g.applyQuaternion(new T.Quaternion().setFromUnitVectors(up,v.normalize()));
  add(p,col,g,...A.lerp(B,.5).toArray());
 }
 function mast(paint,light,dark,amber,steel,bright){
  // Fixed A-frame. Pins are concentric with all three animated joints.
  box(root,dark,0,0,-4,29,4,4);
  hub(root,steel,0,16,0,1.2,9);
  for(const s of [-1,1]){
   const x=10*s;
   hub(root,steel,x,0,0,1.22,10);
   for(const side of [-1,1]){
    box(root,paint,x+side*3.7,0,-2,1.35,5,7);
    hub(root,bright,x+side*4.7,0,0,1.65,.72,6);
   }
   link(root,paint,[x,0,-4],[3*s,16,0],2.6,3);
   link(root,light,[3*s,16,0],[10*s,2,-14],1.8);
   box(root,paint,x,0,-10,3,4.3,13);
   box(root,paint,3*s,16,0,1.5,5,5);
   hub(root,amber,x,0,-14,2.2,5.5);
  }
 }
 function finish(){
  const meshes=[];
  for(const [p,gs] of parts){
   const mesh=new T.Mesh(mergeGeometries(gs),mat);p.add(mesh);meshes.push(mesh);
   gs.forEach(g=>g.dispose());
  }
  return function dispose(){root.removeFromParent();meshes.forEach(m=>m.geometry.dispose());mat.dispose();};
 }
 return {add,box,hub,link,mast,finish};
}

// Stacked chamfered sections keep the flat planes of the moulded reservoirs.
export function shell(sections){
 const v=[],faces=[];
 for(const [y,w,d,c] of sections){
  const a=w/2,b=d/2;
  for(const [x,z] of [[-a+c,-b],[a-c,-b],[a,-b+c],[a,b-c],[a-c,b],[-a+c,b],[-a,b-c],[-a,-b+c]])v.push(x,y,z);
 }
 const last=(sections.length-1)*8;
 for(let k=0;k<last;k+=8)for(let j=0;j<8;j++){
  const a=k+j,b=k+(j+1)%8;faces.push(a,a+8,b,b,a+8,b+8);
 }
 for(let j=1;j<7;j++)faces.push(0,j,j+1,last,last+j+1,last+j);
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(v,3));
 g.setIndex(faces);const flat=g.toNonIndexed();g.dispose();flat.computeVertexNormals();return flat;
}
