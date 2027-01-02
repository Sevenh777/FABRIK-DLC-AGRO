import * as T from 'three';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';
import {rustTextures} from './old-tractor-model-001.js?v=004';

// Colheitadeira velha de arrasto, do trator da cabana. Unidades do engate FABSE7:
// pinos inferiores em x=±10, y=0, z=0; terceiro ponto em y=16. +Z aponta para o trator.
// Corta trigo e canola numa faixa estreita, ensaca o grão e às vezes embucha.
export const OLD_HARVESTER=Object.freeze({tip:30,half:42,depth:92,width:48});
const clamp=(v,a,b)=>Math.min(b,Math.max(a,v));

export function buildOldHarvester(){
 const root=new T.Group(),deck=new T.Group(),reel=new T.Group(),fan=new T.Group(),wheels=[],sacks=[],pi=Math.PI;
 root.name='Colheitadeira velha de arrasto';deck.name='Quadro';root.add(deck);
 const tex=rustTextures();tex.smoke.dispose();tex.glow.dispose();
 const paint=new T.MeshStandardMaterial({vertexColors:true,map:tex.metal,bumpMap:tex.metal,bumpScale:.7,roughness:.9,metalness:.2,flatShading:true});
 const RED=0x8e3d2a,RED_DARK=0x5e2a1f,IRON=0x5a4d43,DARK=0x3a322c,TIN=0x8a8778,TIN_DARK=0x625f55,WOOD=0x8a6a45,SACK=0xb6a174;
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
 // Torre em A e barra de tração até o corpo.
 pin(root,IRON,0,16,0,1.2,9);
 for(const s of [-1,1]){
  pin(root,IRON,10*s,0,0,1.2,10);
  rod(root,RED,[10*s,0,-2],[3*s,16,0],2.6,3);
  rod(root,RED_DARK,[10*s,0,-2],[14*s,-6,-22],2.4);
 }
 box(root,RED,0,16,0,8,5,5);rod(root,RED_DARK,[0,16,-2],[0,8,-44],2);
 // Plataforma de corte: fundo, laterais, divisores, faca com dentes e caracol.
 box(deck,RED,0,-13,-28,92,2,14);box(deck,RED_DARK,0,-7,-35,92,12,2);
 for(const s of [-1,1]){
  box(deck,RED,46*s,-8,-28,2,11,18);
  rod(deck,IRON,[46*s,-12,-20],[47*s,-14,-10],2.2);
  rod(deck,RED_DARK,[46*s,-4,-34],[46*s,4,-22],1.8);
 }
 box(deck,DARK,0,-13.6,-21,91,1.2,2);
 for(let x=-42;x<=42;x+=7)put(deck,IRON,new T.ConeGeometry(1.4,4,4),x,-13.6,-19,pi/2,0,0);
 pin(deck,TIN_DARK,0,-9,-30,2.6,88,8);
 for(let k=0;k<11;k++)put(deck,TIN,new T.TorusGeometry(4,.5,4,10),-40+k*8,-9,-30,0,pi/2+(k<5?.22:-.22),0);
 // Molinete de ripas de madeira, uma delas quebrada.
 reel.name='Molinete';reel.position.set(0,0,-22);deck.add(reel);
 pin(reel,IRON,0,0,0,1.1,94);
 for(let k=0;k<5;k++){
  const t=k*2*pi/5,y=8*Math.sin(t),z=8*Math.cos(t),len=k===2?58:86;
  box(reel,WOOD,k===2?-14:0,y,z,len,1.2,3,-t,0,0);
  for(const x of [-42,0,42])rod(reel,IRON,[x,0,0],[x,y,z],.9);
 }
 // Corpo da trilha: caixa de chapa, tampa remendada, boca de alimentação e saída de palha.
 box(root,RED,0,4,-53,44,28,30);box(root,TIN_DARK,0,19,-53,46,2,32);box(root,TIN,10,20.2,-48,14,.6,12,0,.12,0);
 box(root,RED_DARK,0,-6,-38,34,12,8,.35,0,0);
 put(root,RED_DARK,new T.CylinderGeometry(12,17,14,4,1),0,4,-74,pi/2,pi/4,0);
 box(root,DARK,0,4,-81.5,18,10,1);
 // Correia e polias na lateral, o ponto fraco da máquina.
 for(const [y,z,r] of [[10,-44,6],[-2,-64,4]])pin(root,IRON,23,y,z,r,2.4,10);
 rod(root,DARK,[24,16,-44],[24,2,-64],.8,1.6);rod(root,DARK,[24,4,-44],[24,-6,-64],.8,1.6);
 fan.name='Polia';fan.position.set(24.6,10,-44);root.add(fan);
 for(let k=0;k<3;k++){const t=k*2*pi/3;box(fan,TIN,0,3*Math.sin(t),3*Math.cos(t),.8,1.4,5,-t,0,0);}
 // Ensacadeira: bica, bancada e sacos que vão enchendo.
 rod(root,TIN_DARK,[-22,14,-56],[-32,4,-62],3.4,3.4);
 box(root,RED_DARK,-30,-7,-68,18,2,30);for(const z of [-56,-80])rod(root,RED_DARK,[-22,-4,z],[-37,-7,z],1.6);
 for(let k=0;k<3;k++){
  const s=new T.Group();s.name='Saco';s.position.set(-31,-6,-60-k*9);root.add(s);
  put(s,SACK,new T.CylinderGeometry(3.6,4.6,11,7),0,5.5,0);put(s,WOOD,new T.CylinderGeometry(1.2,2.4,3,6),0,12.4,0);
  sacks.push(s);
 }
 // Duas rodas de ferro com garras.
 for(const s of [-1,1]){
  const w=new T.Group();w.name='Roda';w.position.set(27*s,-10,-62);root.add(w);wheels.push(w);
  put(w,IRON,new T.CylinderGeometry(9,9,6,12),0,0,0,0,0,pi/2);
  put(w,DARK,new T.CylinderGeometry(2.6,2.6,9,8),0,0,0,0,0,pi/2);
  for(let k=0;k<8;k++){const t=k*pi/4;box(w,DARK,0,9*Math.sin(t),9*Math.cos(t),6.6,.8,1.8,-t,0,0);}
  rod(root,IRON,[20*s,-8,-62],[27*s,-10,-62],2.4);
 }
 const meshes=[];
 for(const [p,map] of batches)for(const [m,gs] of map){
  const mesh=new T.Mesh(mergeGeometries(gs),m);mesh.castShadow=true;p.add(mesh);meshes.push(mesh);gs.forEach(g=>g.dispose());
 }
 let filled=0;
 // Rodas acompanham o percurso; molinete e polia só giram cortando. Embuchada, só treme.
 function animate(dt,travel,down,height,unit,choked=false){
  if(down){
   const path=travel/unit;
   for(const w of wheels)w.rotation.x+=path/9;
   if(choked){fan.rotation.x+=Math.sin(filled+=dt*40)*.03;return;}
   reel.rotation.x+=path/8+dt*3;fan.rotation.x+=dt*9;
  }
 }
 // Cada corte vai enchendo o saco da vez; cheio, começa outro.
 let grain=0;
 function fill(amount){
  grain=(grain+amount)%24;
  sacks.forEach((s,i)=>{const level=clamp(grain-i*8,0,8)/8;s.scale.y=.35+.65*level;});
 }
 fill(0);
 return {root,deck,reel,sacks,animate,fill,dispose(){root.removeFromParent();meshes.forEach(m=>m.geometry.dispose());paint.dispose();tex.paint.dispose();tex.metal.dispose();}};
}
