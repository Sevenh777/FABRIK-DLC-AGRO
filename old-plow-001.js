import * as T from 'three';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';
import {rustTextures} from './old-tractor-model-001.js?v=004';

// Arado velho de três discos, do trator da cabana. Unidades do engate FABSE7:
// pinos inferiores em x=±10, y=0, z=0; terceiro ponto em y=16. +Z aponta para o trator.
// Os discos ficam numa viga diagonal: corta uma faixa estreita e às vezes pula.
export const OLD_PLOW=Object.freeze({tip:44,half:30,depth:84,width:34});
const DISCS=[[14,-24],[-1,-44],[-16,-64]];

export function buildOldPlow(){
 const root=new T.Group(),deck=new T.Group(),rollers=[],pi=Math.PI;
 root.name='Arado velho de três discos';deck.name='Quadro basculante';root.add(deck);deck.position.z=-8;
 const tex=rustTextures();tex.smoke.dispose();tex.glow.dispose();
 const paint=new T.MeshStandardMaterial({vertexColors:true,map:tex.metal,bumpMap:tex.metal,bumpScale:.7,roughness:.9,metalness:.2,flatShading:true});
 const worn=new T.MeshStandardMaterial({color:0x9c958a,map:tex.metal,roughness:.5,metalness:.62,flatShading:true,side:T.DoubleSide});
 // Vermelho velho desbotado, ferro encardido e o fio gasto dos discos.
 const RED=0x8e3d2a,RED_DARK=0x5e2a1f,IRON=0x5a4d43,DARK=0x3a322c;
 const batches=new Map(),up=new T.Vector3(0,1,0),a=new T.Vector3(),b=new T.Vector3(),c=new T.Vector3();
 function put(p,col,g,x=0,y=0,z=0,rx=0,ry=0,rz=0,m=paint){
  if(g.index){const h=g.toNonIndexed();g.dispose();g=h;}
  g.rotateX(rx).rotateY(ry).rotateZ(rz).translate(x,y,z);
  const pos=g.attributes.position,uv=new Float32Array(pos.count*2),rgb=new T.Color(col),cols=new Float32Array(pos.count*3);
  for(let i=0;i<pos.count;i+=3){
   a.fromBufferAttribute(pos,i);b.fromBufferAttribute(pos,i+1);c.fromBufferAttribute(pos,i+2);
   const n=b.clone().sub(a).cross(c.clone().sub(a)),ax=Math.abs(n.x),ay=Math.abs(n.y),az=Math.abs(n.z);
   for(let k=0;k<3;k++){
    const v=k===0?a:k===1?b:c,[u,w]=ax>=ay&&ax>=az?[v.z,v.y]:ay>=az?[v.x,v.z]:[v.x,v.y];
    uv[(i+k)*2]=u/46;uv[(i+k)*2+1]=w/46;
   }
  }
  for(let i=0;i<cols.length;i+=3)rgb.toArray(cols,i);
  g.setAttribute('uv',new T.BufferAttribute(uv,2));g.setAttribute('color',new T.BufferAttribute(cols,3));
  if(!batches.has(p))batches.set(p,new Map());
  const batch=batches.get(p);if(!batch.has(m))batch.set(m,[]);batch.get(m).push(g);
 }
 const box=(p,col,x,y,z,w,h,d,rx=0,ry=0,rz=0)=>put(p,col,new T.BoxGeometry(w,h,d),x,y,z,rx,ry,rz);
 const pin=(p,col,x,y,z,r,l,n=8,m=paint)=>put(p,col,new T.CylinderGeometry(r,r,l,n),x,y,z,0,0,pi/2,m);
 function rod(p,col,from,to,w,d=w){
  const A=new T.Vector3(...from),B=new T.Vector3(...to),v=B.clone().sub(A),g=new T.BoxGeometry(w,v.length(),d);
  g.applyQuaternion(new T.Quaternion().setFromUnitVectors(up,v.normalize()));put(p,col,g,...A.lerp(B,.5).toArray());
 }
 // Torre em A: os pinos coincidem com os três pontos do engate.
 box(root,RED_DARK,0,0,-4,28,4,4);
 pin(root,IRON,0,16,0,1.2,9);
 for(const s of [-1,1]){
  const x=10*s;
  pin(root,IRON,x,0,0,1.2,10);
  for(const side of [-1,1])box(root,RED,x+side*3.6,0,-2,1.3,5,7);
  rod(root,RED,[x,0,-4],[3*s,16,0],2.6,3);
  box(root,RED,3*s,16,0,1.4,5,5);
  rod(root,RED_DARK,[3*s,16,0],[6*s,3,-10],1.8);
 }
 box(root,RED,0,1,-8,22,3,6);
 // Viga principal em diagonal, com uma emenda soldada e chapa de reforço torta.
 const start=[17,3,-4],end=[-22,3,-72];
 rod(deck,RED,start,end,5.4,4.4);
 rod(deck,RED_DARK,[4,6,-22],[-6,6,-40],1.2,6);
 box(deck,DARK,-4,3.4,-38,6.4,5.8,1.4,0,-.52,.08);
 rod(deck,RED,[-8,3,4],[14,3,-24],3,3);
 for(const [x,z] of DISCS){
  // Coluna, mancal, raspador e o disco côncavo, tudo inclinado contra o solo.
  box(deck,RED_DARK,x,4,z,7,4,7);
  rod(deck,RED,[x,3,z],[x+2,-8,z-3],3.4,3);
  pin(deck,IRON,x+2,-9,z-3,2.4,3.6,8);
  rod(deck,IRON,[x,1,z+1],[x-6,-12,z+6],1.2,2.4);
  const disc=new T.Group();disc.name='Disco';disc.position.set(x+3.5,-11,z-4);disc.rotation.set(0,-.38,.22,'ZYX');deck.add(disc);rollers.push({part:disc,r:13,axis:'x'});
  put(disc,0xffffff,new T.CylinderGeometry(13,10.5,2.2,18,1,true),0,0,0,0,0,pi/2,worn);
  put(disc,IRON,new T.CylinderGeometry(10.5,3.4,1.6,18),-1.6,0,0,0,0,pi/2);
  pin(disc,DARK,-2.6,0,0,2.6,2.2,8);
  for(let k=0;k<4;k++){const t=k*pi/2+.4;pin(disc,DARK,-2.8,1.6*Math.sin(t),1.6*Math.cos(t),.45,.8,5);}
 }
 // Roda-guia traseira, de ferro, com mola e um aro empenado.
 rod(deck,RED,end,[-26,-2,-80],3.2,3);
 for(let k=0;k<5;k++)put(deck,IRON,new T.TorusGeometry(1.7,.42,4,8),-24.6-k*.3,2-k*1.4,-77-k*.9,pi/2,0,0);
 const wheel=new T.Group();wheel.name='Roda-guia';wheel.position.set(-28,-10,-84);wheel.rotation.set(0,0,.18,'ZYX');deck.add(wheel);rollers.push({part:wheel,r:9});
 put(wheel,IRON,new T.TorusGeometry(8.4,1.3,6,16),0,0,0,0,pi/2,0);
 put(wheel,DARK,new T.CylinderGeometry(2.4,2.4,4,8),0,0,0,0,0,pi/2);
 for(let k=0;k<6;k++){const t=k*pi/3;rod(wheel,IRON,[0,0,0],[0,7.8*Math.sin(t),7.8*Math.cos(t)],.9);}
 rod(deck,RED_DARK,[-26,-2,-80],[-28,-10,-84],2.4,2.4);
 // Peso velho improvisado: um bloco de concreto amarrado com arame.
 box(deck,0x7d776d,8,7.6,-30,8,4,8);
 for(const z of [-27,-33])box(deck,DARK,8,7.8,z,8.6,4.4,.6);
 const meshes=[];
 for(const [p,map] of batches)for(const [m,gs] of map){
  const mesh=new T.Mesh(mergeGeometries(gs),m);mesh.castShadow=true;p.add(mesh);meshes.push(mesh);gs.forEach(g=>g.dispose());
 }
 return {root,deck,rollers,dispose(){root.removeFromParent();meshes.forEach(m=>m.geometry.dispose());paint.dispose();worn.dispose();tex.paint.dispose();tex.metal.dispose();}};
}
