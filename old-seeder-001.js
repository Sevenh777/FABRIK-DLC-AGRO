import * as T from 'three';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';
import {rustTextures} from './old-tractor-model-001.js?v=002';

// Plantadora velha de duas linhas, do trator da cabana. Unidades do engate FABSE7:
// pinos inferiores em x=±10, y=0, z=0; terceiro ponto em y=16. +Z aponta para o trator.
// O solo fica em y=-19,2 com o engate baixado. Cada linha tem facão, caixa de semente,
// dosador tocado por corrente e roda compactadora; o dosador emperra de vez em quando.
export const OLD_SEEDER_ROWS=Object.freeze([-34,34]);
export const OLD_SEEDER=Object.freeze({tip:44,drop:30,half:46,depth:60,width:48});
const clamp=(v,a,b)=>Math.min(b,Math.max(a,v));

export function buildOldSeeder(){
 const root=new T.Group(),rows=[],pi=Math.PI;
 root.name='Plantadora velha de duas linhas';
 const tex=rustTextures();tex.smoke.dispose();tex.glow.dispose();
 const paint=new T.MeshStandardMaterial({vertexColors:true,map:tex.metal,bumpMap:tex.metal,bumpScale:.7,roughness:.9,metalness:.2,flatShading:true});
 const worn=new T.MeshStandardMaterial({color:0x9c958a,map:tex.metal,roughness:.55,metalness:.6,flatShading:true});
 // O mesmo vermelho desbotado do arado velho; caixas de chapa galvanizada carcomida.
 const RED=0x8e3d2a,RED_DARK=0x5e2a1f,IRON=0x5a4d43,DARK=0x3a322c,TIN=0x8a8778,TIN_DARK=0x625f55;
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
 const box=(p,col,x,y,z,w,h,d,rx=0,ry=0,rz=0,m)=>put(p,col,new T.BoxGeometry(w,h,d),x,y,z,rx,ry,rz,m);
 const pin=(p,col,x,y,z,r,l,n=8,m=paint)=>put(p,col,new T.CylinderGeometry(r,r,l,n),x,y,z,0,0,pi/2,m);
 function rod(p,col,from,to,w,d=w){
  const A=new T.Vector3(...from),B=new T.Vector3(...to),v=B.clone().sub(A),g=new T.BoxGeometry(w,v.length(),d);
  g.applyQuaternion(new T.Quaternion().setFromUnitVectors(up,v.normalize()));put(p,col,g,...A.lerp(B,.5).toArray());
 }
 // Torre em A: os pinos coincidem com os três pontos do engate.
 pin(root,IRON,0,16,0,1.2,9);
 for(const s of [-1,1]){
  const x=10*s;
  pin(root,IRON,x,0,0,1.2,10);
  for(const side of [-1,1])box(root,RED,x+side*3.6,0,-2,1.3,5,7);
  rod(root,RED,[x,0,-4],[3*s,16,0],2.6,3);
  box(root,RED,3*s,16,0,1.4,5,5);
  rod(root,RED_DARK,[3*s,16,0],[8*s,3,-10],1.8);
 }
 // Barra porta-ferramentas, empenada num canto e remendada com uma tala.
 box(root,RED,0,2,-10,96,5,5);
 box(root,RED_DARK,-30,2.2,-10,12,6.4,6.4);
 box(root,DARK,22,5.2,-10,8,1.2,6,0,0,.06);
 for(const s of [-1,1])rod(root,RED_DARK,[10*s,0,-4],[24*s,2,-10],2);
 for(const x of OLD_SEEDER_ROWS){
  // Braço articulado da linha: facão, tubo de queda e roda compactadora sobem e descem juntos.
  const arm=new T.Group();arm.name='Linha';arm.position.set(x,2,-12);root.add(arm);
  box(root,RED_DARK,x,2,-12,9,7,7);
  pin(arm,IRON,0,0,0,1.6,11);
  for(const s of [-1,1])rod(arm,RED,[4*s,0,0],[4*s,-3,-34],2.2,2.6);
  box(arm,RED,0,-2.4,-16,10,2,4);
  // Facão sulcador e o tubo de semente que desce atrás dele.
  rod(arm,IRON,[0,-1,-16],[0,-21,-20],2.4,4.6);
  box(arm,DARK,0,-22,-21.6,1.6,3,6,.4,0,0);
  rod(arm,TIN_DARK,[0,9,-22],[0,-17,-26],2.4,2.4);
  // Caixa de semente: chapa amassada, tampa torta presa por arame.
  box(arm,TIN,0,15,-24,18,13,17,0,0,0,worn);
  put(arm,TIN_DARK,new T.CylinderGeometry(9,3,8,4,1),0,5,-24,0,pi/4,0);
  box(arm,TIN_DARK,0,22.2,-23.4,19,1.4,18,x<0?.08:-.05,0,x<0?-.06:.04);
  box(arm,0xa04a2c,x<0?-5:4,15.6,-32.7,5,6,.4);
  for(const z of [-17,-31])box(arm,DARK,0,22.6,z,19.4,.5,.6);
  // Dosador na lateral e a corrente que vem da roda compactadora.
  const meter=new T.Group();meter.name='Dosador';meter.position.set(9.6,10,-24);arm.add(meter);
  put(meter,IRON,new T.CylinderGeometry(4.6,4.6,1.4,10),0,0,0,0,0,pi/2);
  for(let k=0;k<5;k++){const t=k*2*pi/5;box(meter,DARK,.4,3.6*Math.sin(t),3.6*Math.cos(t),1,1.8,1.4,t,0,0);}
  rod(arm,DARK,[10.4,13.8,-24],[10.4,-14,-36],.7,1.2);
  rod(arm,DARK,[10.4,6.2,-24],[10.4,-18,-36],.7,1.2);
  // Roda compactadora de ferro, presa num garfo atrás do facão.
  for(const s of [-1,1])rod(arm,RED_DARK,[5*s,-3,-34],[5*s,-14.5,-36],1.8);
  const wheel=new T.Group();wheel.name='Roda compactadora';wheel.position.set(0,-14.5,-36);arm.add(wheel);
  put(wheel,IRON,new T.CylinderGeometry(7,7,6,14),0,0,0,0,0,pi/2);
  put(wheel,DARK,new T.CylinderGeometry(2.2,2.2,9,8),0,0,0,0,0,pi/2);
  for(let k=0;k<4;k++){const t=k*pi/2;box(wheel,RED_DARK,3.4,4*Math.sin(t),4*Math.cos(t),.8,1.2,5,t,0,0);}
  // Correntes de cobrir arrastando atrás.
  for(const s of [-1,1])for(let k=0;k<6;k++)put(arm,DARK,new T.TorusGeometry(1.1,.38,4,6),s*2.6,-17.2-Math.min(k,3)*.9,-41.5-k*1.7,k%2?0:pi/2,0,0);
  rows.push({x,arm,meter,wheel,feed:0,jam:0,jamIn:0});
 }
 // Placa de marca apagada e um saco de semente vazio jogado sobre a barra.
 box(root,0xb8a77c,-12,7,-8.4,10,4,.4);
 put(root,0xa08c63,new T.BoxGeometry(12,3,9,2,1,2),2,6.4,-13,0,.2,.05);
 const meshes=[];
 for(const [p,map] of batches)for(const [m,gs] of map){
  const mesh=new T.Mesh(mergeGeometries(gs),m);mesh.castShadow=true;p.add(mesh);meshes.push(mesh);gs.forEach(g=>g.dispose());
 }
 const sample=new T.Vector3();
 function floorY(parent,x,z,height){
  sample.set(x,0,z);parent.localToWorld(sample);
  sample.y=height(sample.x,sample.z);
  parent.worldToLocal(sample);
  return sample.y;
 }
 // A roda compactadora acompanha o solo; o dosador só gira se a linha não estiver emperrada.
 function animate(dt,travel,down,height,unit,turn=0){
  const f=dt?1-Math.exp(-18*dt):1;
  for(const r of rows){
   let tilt=0;
   if(down&&height)tilt=clamp(Math.atan2(floorY(root,r.x,-48,height)+19.5,36),-.3,.3);
   r.arm.rotation.x+=(tilt-r.arm.rotation.x)*f;
   if(down){
    const path=travel/unit-r.x*turn;
    r.wheel.rotation.x+=path/7;
    if(r.jam>0){r.meter.rotation.x+=Math.sin((r.jamTick=(r.jamTick??0)+dt*40))*.02;r.feed=0;}
    else{const dose=Math.min(r.feed,dt*9);r.meter.rotation.x+=path/14+dose;r.feed-=dose;}
   }else r.feed=0;
  }
 }
 animate(0,0,false,null,1);
 return {root,rows,animate,dispose(){root.removeFromParent();meshes.forEach(m=>m.geometry.dispose());paint.dispose();worn.dispose();tex.paint.dispose();tex.metal.dispose();}};
}
