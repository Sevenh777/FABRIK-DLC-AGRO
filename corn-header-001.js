// SET7 M8 • oito canais de despigamento. Mesmas unidades e engate da SET7.
import * as T from 'three';
import {headerLocal} from './grain-header-001.js?v=001';
const U=.0054,PI=Math.PI,pitch=64;
// A colheita acontece entre os rolos, atrás das pontas dos divisores.
export const cornCut=Object.freeze({offset:368*U,halfWidth:4*pitch*U});
export const cornFootprint=Array.from({length:9},(_,i)=>{
 const x=(i-4)*pitch;
 return [[x*1.095*U,253*U],[x*1.09*U,346*U],[x*U,484*U]];
}).flat();
export function cornContains(q,x,z,r=0){
 if(!q)return false;
 const {side,front}=headerLocal(q,x,z);
 return front>=-10*U-r&&front<=239*U+r&&Math.abs(side)<=Math.min(286,260+.28*(239-front/U))*U+r;
}
export function cornWork(farm,id,x,z,dx,dz){
 if(farm.get(id)?.crop!=='corn')return {changed:0};
 return farm.work(id,'harvest',x,z,dx,dz,cornCut);
}

export function buildCornHeader({box,cyl,beam,polygons,panel}){
 const frame=new T.Group(),auger=new T.Group(),chains=new T.Group();
 frame.name='corn_platform';auger.name='corn_screw';chains.name='corn_gathering_chains';
 frame.add(auger,chains);
 const B=(...a)=>box(frame,...a);
 const shaft=(p,k,x,y,z,r,w,n=8)=>cyl(p,k,x,y,z,r,w,n,0,PI/2);
 // Chassi, boca do alimentador e travessa.
 B('forest',0,11,288,544,14,86);
 B('metal',0,19,290,540,4,80);
 B('black',0,42,251,96,43,6);
 B('green',0,76,253,546,9,13);
 B('leaf',0,82,254,540,3,9);
 for(const s of [-1,1]){
  B('green',s*160,46,252,224,52,9);
  B('deep',s*162,37,243,207,11,10);
  B('forest',s*54,50,247,10,55,17);
  B('gold',s*54,81,243,10,6,10);
  for(let i=0;i<4;i++)beam(frame,'leaf',[s*(82+i*53),19,243],[s*(82+i*53),74,246],5);
  panel(frame,'green',s*274,16,[[242,12],[242,79],[267,84],[304,72],[372,34],[397,12],[341,5],[272,4]]);
  panel(frame,'leaf',s*283,4,[[250,34],[251,68],[269,73],[303,62],[351,34],[304,25]]);
  B('gold',s*286,48,284,3,4,50);
  shaft(frame,'deep',s*283,23,303,13,7);
  shaft(frame,'steel',s*288,23,303,5,4,6);
  B('red',s*259,69,245,18,7,4);
  beam(frame,'deep',[s*263,76,261],[s*263,101,261],3);
  B('green',s*263,104,261,16,11,8);
  B('rim',s*263,104,266,11,6,3);
  // Espiras de mãos opostas convergem para o alimentador.
  const point=(i,r)=>[s*(45+215*i/32),r*Math.cos(.56*i),r*Math.sin(.56*i)];
  const faces=[];
  for(let i=0;i<32;i++){
   const a=point(i,12),b=point(i,27),c=point(i+1,27),d=point(i+1,12);
   faces.push([a,b,c],[a,c,d],[a,c,b],[a,d,c]);
  }
  polygons(auger,'leaf',faces);
 }
 auger.position.set(0,49,288);
 shaft(auger,'green',0,0,0,13,536,12);
 for(let j=-3;j<=3;j++)box(auger,'steel',j*12,0,0,3,44,4,j*.35);

 // Nove capôs facetados. Secções transversais de largura e altura variáveis.
 for(let i=-4;i<=4;i++){
  const x=i*pitch,outer=Math.abs(i)===4;
  const rings=[[312,24,18,outer?64:47],[350,24,12,outer?60:50],[409,19,8,34],[468,6,5,13],[488,2,4,7]]
   .map(([z,w,b,t])=>[[x-w,b,z],[x-w*.85,b+(t-b)*.68,z],[x-w*.46,t,z],[x+w*.46,t,z],[x+w*.85,b+(t-b)*.68,z],[x+w,b,z]]);
  for(let j=0;j<rings.length-1;j++){
   const a=rings[j],b=rings[j+1];
   for(let k=0;k<6;k++){
    const h=(k+1)%6;
    const tone=j===3?'steel':k===5?'forest':k===2?'leaf':'green';
    polygons(frame,tone,[[a[k],b[k],b[h]],[a[k],b[h],a[h]]]);
   }
  }
  for(const [r,front] of [[rings[0],false],[rings.at(-1),true]]){
   const faces=[];
   for(let k=1;k<5;k++)faces.push(front?[r[0],r[k+1],r[k]]:[r[0],r[k],r[k+1]]);
   polygons(frame,'deep',faces);
  }
  B('rim',x,outer?62:51,342,12,2,9);
 }
 // Pares de correntes. As garras entram defasadas e somem sob a carenagem.
 const lugs=[];
 for(let i=0;i<8;i++){
  const center=(i-3.5)*pitch;
  for(const side of [-1,1]){
   const x=center+side*8;
   beam(frame,'dark',[x,23,314],[x,10,422],7,7);
   beam(frame,'metal',[x-side*2,26,314],[x-side*2,13,422],2,3);
   for(let j=0;j<5;j++){
    lugs.push({x,side,t:(j+(side>0 ? .5 : 0))/5});
    box(chains,'steel',0,0,0,7,4,5);
   }
  }
 }
 let phase=0,base;
 function rotate(dt,speed){
  auger.rotation.x=(auger.rotation.x+dt*12)%(2*PI);
  phase=(phase+dt*Math.max(1.05,Math.abs(speed)/(108*U)))%1;
  const mesh=chains.children[0],pos=mesh.geometry.attributes.position;
  if(!base){
   base=pos.array.slice();pos.setUsage(T.DynamicDrawUsage);
   mesh.geometry.boundingSphere=new T.Sphere(new T.Vector3(0,20,368),260);
  }
  let j=0;
  for(const {x,side,t} of lugs){
   const u=(phase+t)%1,fold=Math.max(0,1-Math.min(u,1-u)*12);
   const dx=x+side*(12*fold-3),dy=15+13*u-9*fold,dz=422-108*u;
   for(const end=j+108;j<end;j+=3){
    pos.array[j]=base[j]+dx;pos.array[j+1]=base[j+1]+dy;pos.array[j+2]=base[j+2]+dz;
   }
  }
  pos.needsUpdate=true;
 }

 return {frame,rotate,init:()=>rotate(0,0)};
}
