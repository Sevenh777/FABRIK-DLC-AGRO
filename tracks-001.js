import {BOREAL} from './boreal-size.js?v=001';
import * as T from 'three';

// Rastros no chão: pneus, esteiras e pegadas. Uma malha só, com número fixo de marcas; quando acaba,
// a mais antiga é reaproveitada, e as últimas antes dela vão sumindo. Não entra no save nem na física.
const KINDS={tyre:0,knob:1,belt:2,boot:3};
// Fim visível do rastro: esta fração das marcas está sempre se apagando.
const FADE=.35;

// Onde cada veículo toca o chão, medido nos modelos: x é a distância ao centro, z a do eixo de trás
// (negativo) ou da frente, w a largura. Só entra mais de um eixo quando eles deixam trilhas diferentes.
const both=(x,z,w,kind='tyre',k=1)=>[{x:-x,z,w,kind,k},{x,z,w,kind,k}];
export const CONTACTS=Object.freeze({
 tractor:[...both(.52,-.57,.33),...both(.455,.6,.24)],
 compact:[...both(.340,-.319,.18),...both(.307,.370,.13)],
 old:[...both(.383,-.506,.19),...both(.327,.714,.09)],
 medium:[...both(.535,-.59,.46),...both(.60,.59,.38)],
 boreal:both(BOREAL.track,BOREAL.rear,BOREAL.width,'belt'),
 q4:both(.738,-.94,.45,'belt'),
 brasa:[...both(.78,-.60,.39),...both(.78,2.46,.39)],
 tracked:both(.58,-.46,.27,'belt'),
 grader:both(.785,-2.0,.35),
 excavator:both(.84,-.95,.54,'belt'),
 backhoe:[...both(.70,-.88,.44),...both(.66,.91,.32)],
 combine:[...both(.76,.53,.51),...both(.63,-.98,.31)],
 truck:both(.58,-.90,.18,'knob',.85),
 raptor:both(.518,-.93,.17,'knob',.65),
 utv:both(.56,-.784,.15,'knob',.6),
 bike:[{x:0,z:-.385,w:.09,kind:'knob',k:.6}],
 bicycle:[{x:0,z:-.314,w:.026,kind:'knob',k:.45}],
 plane:both(.63,.56,.14,'knob',.5),
 mineHauler:both(2.48,-2.85,1.5),
 bucketwheel:both(2.8,-2.55,1.72,'belt'),
 trailer:both(.45,0,.14,'knob',.7)
});

// A terra lavrada é transparente e usa a ordem -1: o rastro vem sempre logo depois dela. Com a mesma ordem,
// o ângulo da câmera decidiria quem fica por cima e a marca sumiria.
// Desenho das marcas, em quatro colunas: garras em V, cravos, travessas de esteira e sola.
function patterns(){
 const W=32,H=64,data=new Uint8Array(W*4*H*4),soft=(d,r)=>Math.max(0,Math.min(1,(r-d)*9+.5));
 for(let y=0;y<H;y++)for(let c=0;c<4;c++)for(let x=0;x<W;x++){
  const u=(x+.5)/W*2-1,v=(y+.5)/H,edge=soft(Math.abs(u),.86);let a=0;
  if(c===0){const t=((v*4+Math.abs(u)*.9)%1+1)%1;a=edge*(.42+.58*soft(Math.abs(t-.5),.26));}
  else if(c===1){const row=Math.floor(v*8),col=(u*2.5+(row%2)*.5+8)%1,t=(v*8)%1;a=edge*(.46+.54*soft(Math.max(Math.abs(col-.5),Math.abs(t-.5)),.34));}
  else if(c===2){const t=(v*6)%1;a=edge*(.40+.60*soft(Math.abs(t-.5),.24));}
  else{
   // Bico em cima, salto embaixo, com o vão do arco entre eles.
   const side=(u+.10)/(v>.42?.78:.62),toe=Math.hypot(side,(v-.66)/.31),heel=Math.hypot(side,(v-.20)/.17);
   const sole=Math.max(soft(toe,1),soft(heel,1));a=sole*(.62+.38*soft(Math.abs((v*9)%1-.5),.28));
  }
  const i=(y*W*4+c*W+x)*4;data[i]=data[i+1]=data[i+2]=255;data[i+3]=Math.round(a*255);
 }
 const map=new T.DataTexture(data,W*4,H,T.RGBAFormat);
 map.wrapT=T.RepeatWrapping;map.magFilter=T.LinearFilter;map.minFilter=T.LinearMipmapLinearFilter;map.generateMipmaps=true;map.anisotropy=4;map.needsUpdate=true;
 return map;
}
let sharedMap=null;

// ground(x,z) devolve {y,kind,k}: altura visível, tipo de superfície e força da marca. k zero não marca.
export function createTracks(scene,{ground,capacity=1400,name='Rastros'}){
 // Por vértice: posição, uv, ordem de criação e força.
 const STRIDE=7,buffer=new T.InterleavedBuffer(new Float32Array(capacity*4*STRIDE),STRIDE).setUsage(T.DynamicDrawUsage),data=buffer.array;
 const geometry=new T.BufferGeometry(),index=new Uint16Array(capacity*6);
 for(let i=0;i<capacity;i++)index.set([0,1,2,2,1,3].map(k=>i*4+k),i*6);
 geometry.setIndex(new T.BufferAttribute(index,1));
 geometry.setAttribute('position',new T.InterleavedBufferAttribute(buffer,3,0));
 geometry.setAttribute('uv',new T.InterleavedBufferAttribute(buffer,2,3));
 geometry.setAttribute('mark',new T.InterleavedBufferAttribute(buffer,2,5));
 const head={value:0},material=new T.MeshBasicMaterial({color:0x2a1c10,map:sharedMap??=patterns(),transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-6,side:T.DoubleSide});
 material.onBeforeCompile=s=>{
  s.uniforms.trackHead=head;
  s.vertexShader='attribute vec2 mark;\nuniform float trackHead;\nvarying float vTrack;\n'+s.vertexShader.replace('#include <begin_vertex>',
   `#include <begin_vertex>
   vTrack=mark.y*clamp((${capacity.toFixed(1)}-(trackHead-mark.x))/${(capacity*FADE).toFixed(1)},0.,1.);
   if(vTrack<=0.)transformed=vec3(0.);`);
  s.fragmentShader='varying float vTrack;\n'+s.fragmentShader.replace('#include <map_fragment>','#include <map_fragment>\n diffuseColor.a*=vTrack;');
 };
 material.customProgramCacheKey=()=>'rastros-'+capacity;
 const mesh=new T.Mesh(geometry,material);mesh.name=name;mesh.frustumCulled=false;mesh.renderOrder=-.5;mesh.userData.noShadow=true;mesh.visible=false;scene.add(mesh);
 const slots=Array.from({length:capacity},()=>null),lines=new Map();
 let serial=0,sweep=0;

 function touch(slot){
  if(buffer.updateRanges.length>96)buffer.clearUpdateRanges(),buffer.addUpdateRange(0,data.length);
  else buffer.addUpdateRange(slot*4*STRIDE,4*STRIDE);
  buffer.needsUpdate=true;mesh.visible=true;
 }
 // Reserva a marca seguinte, por cima da mais antiga.
 function take(kind){const slot=serial%capacity;serial++;head.value=serial;slots[slot]={serial,kind,x:0,z:0,y:0};return slot;}
 function write(slot,corners,column,v0,v1,strength,flip=false){
  const s=slots[slot];let x=0,z=0;
  corners.forEach(([px,pz],i)=>{
   const o=(slot*4+i)*STRIDE,u=(i%2===1)!==flip?1:0;
   data[o]=px;data[o+1]=ground(px,pz).y;data[o+2]=pz;data[o+3]=(column+.02+u*.96)/4;data[o+4]=i<2?v0:v1;data[o+5]=s.serial;data[o+6]=strength;x+=px/4;z+=pz/4;
  });
  s.x=x;s.z=z;s.y=ground(x,z).y;touch(slot);
 }
 function wipe(slot){for(let i=0;i<4;i++)data[(slot*4+i)*STRIDE+6]=0;slots[slot]=null;touch(slot);}

 // Um ponto de contato que rola. A marca em andamento estica até o pneu, então o rastro nunca fica para trás.
 function line(key,x,z,{w,kind,k=1}){
  const g=ground(x,z);let s=lines.get(key);
  const far=s&&Math.hypot(x-s.x,z-s.z);
  if(!g.k||s&&(far>3||s.ground!==g.kind)){lines.delete(key);s=null;if(!g.k)return;}
  if(!s){lines.set(key,{x,z,v:0,slot:-1,edge:null,dx:0,dz:0,ground:g.kind,seen:serial});return;}
  if(far<.025)return;
  let dx=(x-s.x)/far,dz=(z-s.z)/far;
  if(s.edge&&dx*s.dx+dz*s.dz<.35){
   // Inverteu o sentido: começa outra faixa.
   lines.set(key,{x,z,v:0,slot:-1,edge:null,dx:0,dz:0,ground:g.kind,seen:serial});return;
  }
  const h=w/2,across=(px,pz)=>[[px+dz*h,pz-dx*h],[px-dz*h,pz+dx*h]];
  // A marca que ficou aberta pode já ter sido reaproveitada por outro veículo.
  if(s.slot<0||slots[s.slot]?.serial!==s.serial){s.slot=take(g.kind);s.serial=serial;}
  const start=s.edge??across(s.x,s.z),end=across(x,z),v=s.v+far/(w*(kind==='belt'?2.2:3.1));
  write(s.slot,[...start,...end],KINDS[kind],s.v,v,k*g.k);
  if(far>=Math.max(.28,w*.6)||far>.09&&s.edge&&dx*s.dx+dz*s.dz<.975)Object.assign(s,{x,z,v:v%1,slot:-1,edge:end,dx,dz});
 }
 // contacts em coordenadas do veículo; yaw zero aponta para +z.
 function roll(id,pose,contacts){
  const c=Math.cos(pose.yaw),s=Math.sin(pose.yaw);
  contacts.forEach((p,i)=>line(id+i,pose.x+p.x*c+p.z*s,pose.z-p.x*s+p.z*c,p));
 }
 function lift(id,count=8){for(let i=0;i<count;i++)lines.delete(id+i);}
 // Marca solta, como uma pegada.
 function stamp(x,z,yaw,{w,length,kind='boot',k=1,flip=false}){
  const g=ground(x,z);if(!g.k)return;
  const s=Math.sin(yaw),c=Math.cos(yaw),h=w/2,l=length/2,at=(a,b)=>[x+a*c+b*s,z-a*s+b*c];
  write(take(g.kind),[at(h,-l),at(-h,-l),at(h,l),at(-h,l)],KINDS[kind],.01,.99,k*g.k,flip);
 }
 // Aos poucos, tira as marcas de onde o chão mudou: terra escavada, campo arado, estrada nova.
 function tick(){
  for(let n=Math.min(40,capacity);n--;){
   sweep=(sweep+1)%capacity;const s=slots[sweep];if(!s)continue;
   const g=ground(s.x,s.z);if(g.kind!==s.kind||Math.abs(g.y-s.y)>.05)wipe(sweep);
  }
 }
 return {mesh,roll,lift,stamp,tick,state:()=>({serial,live:slots.filter(Boolean).length,capacity}),
  dispose(){mesh.removeFromParent();geometry.dispose();material.dispose();}};
}
