import * as T from 'three';
import {GRID,cellAt} from './grime-001.js?v=001';

// Barro desenhado nos próprios materiais do veículo: cada um tem uma grade de sujeira presa à lataria.
const raw=new WeakMap(),owner=new WeakMap(),copies=new WeakMap();
const VERT='uniform mat4 uGrimeM;\nvarying vec3 vGrime;\n';
const FRAG=`uniform highp sampler3D uGrimeMask;
uniform vec3 uGrimeSize;
uniform float uGrimeGlow;
uniform float uGrimeTime;
varying vec3 vGrime;
float grimeHash(vec3 p){p=fract(p*.3183099+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
float grimeNoise(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);
 return mix(mix(mix(grimeHash(i),grimeHash(i+vec3(1,0,0)),f.x),mix(grimeHash(i+vec3(0,1,0)),grimeHash(i+vec3(1,1,0)),f.x),f.y),
  mix(mix(grimeHash(i+vec3(0,0,1)),grimeHash(i+vec3(1,0,1)),f.x),mix(grimeHash(i+vec3(0,1,1)),grimeHash(i+vec3(1,1,1)),f.x),f.y),f.z);}
`;
function patch(mat,skin){
 const base=raw.get(mat)??{compile:mat.onBeforeCompile,key:mat.customProgramCacheKey()};raw.set(mat,base);owner.set(mat,skin);
 mat.onBeforeCompile=function(shader,...rest){
  base.compile.call(this,shader,...rest);Object.assign(shader.uniforms,skin.uniforms);
  shader.vertexShader=VERT+shader.vertexShader.replace('#include <project_vertex>',`#include <project_vertex>
  vec4 grimeAt=vec4(transformed,1.0);
#ifdef USE_INSTANCING
  grimeAt=instanceMatrix*grimeAt;
#endif
  vGrime=(uGrimeM*modelMatrix*grimeAt).xyz;`);
  shader.fragmentShader=FRAG+shader.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
  float grimeCover=0.0;
  vec2 grimeMap=texture(uGrimeMask,clamp(vGrime,0.0,1.0)).rg;
  float grimeHere=grimeMap.r,grimeWet=0.0;
  if(grimeHere>0.01){
   vec3 grimeP=vGrime*uGrimeSize;float grimeBig=grimeNoise(grimeP*4.3),grimeFine=grimeNoise(grimeP*21.0);
   float grimeSeen=grimeHere*1.35-clamp(vGrime.y,0.0,1.0)*.75;
   grimeCover=clamp(grimeSeen+(grimeBig-.5)*.85+(grimeFine-.5)*.45,0.0,1.0)*smoothstep(0.0,.14,grimeSeen);
   grimeCover=smoothstep(.10,.85,grimeCover)*.92;
   diffuseColor.rgb=mix(diffuseColor.rgb,mix(vec3(.095,.046,.020),vec3(.340,.190,.092),clamp(grimeBig*1.15+(grimeFine-.5)*.5-.10,0.0,1.0)),grimeCover);
  }
  // Molhado: cor mais funda, brilho e fios de água descendo.
  if(grimeMap.g>0.01){
   vec3 grimeQ=vGrime*uGrimeSize;float grimeRun=grimeNoise(vec3(grimeQ.x*34.0,grimeQ.y*5.0+uGrimeTime*3.2,grimeQ.z*34.0));
   grimeWet=clamp(grimeMap.g*1.3,0.0,1.0);diffuseColor.rgb*=1.0-.26*grimeWet;diffuseColor.rgb+=vec3(.20,.24,.27)*smoothstep(.72,.90,grimeRun)*grimeWet*(1.0-.6*grimeCover);
  }`).replace('#include <roughnessmap_fragment>','#include <roughnessmap_fragment>\n  roughnessFactor=mix(mix(roughnessFactor,1.0,grimeCover),.14,grimeWet*(1.0-.55*grimeCover));')
   .replace('#include <metalnessmap_fragment>','#include <metalnessmap_fragment>\n  metalnessFactor*=1.0-grimeCover;')
   .replace('#include <emissivemap_fragment>','#include <emissivemap_fragment>\n  totalEmissiveRadiance=mix(totalEmissiveRadiance,vec3(.9,.45,.08)*uGrimeGlow,grimeCover);');
 };
 mat.customProgramCacheKey=()=>base.key+'-sujeira';mat.userData.batchSafe=true;mat.needsUpdate=true;return mat;
}
const takes=m=>m?.isMeshStandardMaterial&&!m.transparent;
const box=new T.Box3(),one=new T.Vector3(1,1,1),pos=new T.Vector3(),turn=new T.Quaternion(),tmp=new T.Vector3(),m4=new T.Matrix4(),m5=new T.Matrix4();
// Referência do veículo sem a escala do modelo: a caixa fica em células do jogo.
const frameOf=(root,out)=>{root.updateWorldMatrix(true,false);root.matrixWorld.decompose(pos,turn,tmp);return out.compose(pos,turn,one);};
const shown=(o,root)=>{for(let q=o;q&&q!==root;q=q.parent)if(!q.visible)return false;return true;};
export function createGrimeSkin(){
 const n=GRID.x*GRID.y*GRID.z,dirt=new Float32Array(n),wet=new Float32Array(n),bytes=new Uint8Array(n*2),tex=new T.Data3DTexture(bytes,GRID.x,GRID.y,GRID.z);
 tex.format=T.RGFormat;tex.type=T.UnsignedByteType;tex.minFilter=tex.magFilter=T.LinearFilter;tex.unpackAlignment=1;tex.needsUpdate=true;
 const size=new T.Vector3(1,1,1),min=new T.Vector3(),uniforms={uGrimeMask:{value:tex},uGrimeM:{value:new T.Matrix4()},uGrimeSize:{value:size},uGrimeGlow:{value:0},uGrimeTime:{value:0}};
 let root=null,level=0;
 const skin={uniforms,dirt,wet,size,min,frame:null,get root(){return root;},
  // own: false quando o material também é usado fora deste veículo (unidade parada, pátio da loja).
  attach(next,own=true){
   if(next!==root){
    root=next;box.makeEmpty();next.updateMatrixWorld(true);const inv=frameOf(next,m4).clone().invert();
    next.traverse(o=>{if(!o.isMesh||o.isSkinnedMesh||!shown(o,next)||!takes([o.material].flat()[0]))return;o.geometry.boundingBox??o.geometry.computeBoundingBox();box.union(new T.Box3().copy(o.geometry.boundingBox).applyMatrix4(m5.multiplyMatrices(inv,o.matrixWorld)));});
    if(box.isEmpty())return;box.min.y=Math.max(box.min.y,-.04);min.copy(box.min);box.getSize(size);
   }
   next.traverse(o=>{
    if(!o.isMesh||o.isSkinnedMesh)return;
    const fix=m=>{
     if(!takes(m)||owner.get(m)===skin)return m;
     if(own&&!owner.has(m))return patch(m,skin);
     let bag=copies.get(m);if(!bag)copies.set(m,bag=new Map());
     if(!bag.has(skin)){const c=m.clone(),b=raw.get(m);if(b)raw.set(c,b);bag.set(skin,patch(c,skin));}
     return bag.get(skin);
    };
    o.material=Array.isArray(o.material)?o.material.map(fix):fix(o.material);
   });
  },
  // Sujar soma igual em tudo; assim o que foi lavado pela metade continua mais limpo.
  set(v){if(Math.abs(v-level)<.004&&v)return;const d=v-level;level=v;if(!v)dirt.fill(0);else for(let i=0;i<n;i++)dirt[i]=Math.max(0,Math.min(1,dirt[i]+d));skin.upload();},
  reset(v){level=v;dirt.fill(v);skin.upload();},adopt(v){level=v;},
  upload(){for(let i=0;i<n;i++){bytes[i*2]=Math.round(dirt[i]*255);bytes[i*2+1]=Math.round(wet[i]*255);}tex.needsUpdate=true;},
  // Antes de desenhar: a grade acompanha o veículo (ou a cópia que está no lavador).
  follow(){const from=skin.frame??root;if(!from)return;frameOf(from,m4).invert();uniforms.uGrimeM.value.makeScale(1/size.x,1/size.y,1/size.z).multiply(m5.makeTranslation(-min.x,-min.y,-min.z)).multiply(m4);},
  // Células com lataria, pelos triângulos do modelo.
  occupancy(){
   const occ=new Uint8Array(n),a=new T.Vector3(),b=new T.Vector3(),c=new T.Vector3(),p=new T.Vector3(),inst=new T.Matrix4(),inv=frameOf(root,new T.Matrix4()).invert();root.updateMatrixWorld(true);
   const mark=()=>{const i=Math.floor((p.x-min.x)/size.x*GRID.x),j=Math.floor((p.y-min.y)/size.y*GRID.y),k=Math.floor((p.z-min.z)/size.z*GRID.z);if(i>=0&&j>=0&&k>=0&&i<GRID.x&&j<GRID.y&&k<GRID.z)occ[cellAt(i,j,k)]=1;};
   const cell=Math.min(size.x/GRID.x,size.y/GRID.y,size.z/GRID.z);
   root.traverse(o=>{
    if(!o.isMesh||o.isSkinnedMesh||!shown(o,root)||!takes([o.material].flat()[0]))return;
    const P=o.geometry.attributes.position,I=o.geometry.index,count=(I?.count??P.count)/3;
    for(let q=0;q<(o.isInstancedMesh?o.count:1);q++){
     const M=m5.multiplyMatrices(inv,o.matrixWorld);if(o.isInstancedMesh){o.getMatrixAt(q,inst);M.multiply(inst);}
     for(let t=0;t<count;t++){
      const at=(v,w)=>v.fromBufferAttribute(P,I?I.getX(t*3+w):t*3+w).applyMatrix4(M);at(a,0);at(b,1);at(c,2);
      const s=Math.min(16,Math.ceil(Math.max(a.distanceTo(b),b.distanceTo(c),c.distanceTo(a))/cell)+1);
      for(let u=0;u<=s;u++)for(let w=0;w<=s-u;w++){p.copy(a).multiplyScalar(1-(u+w)/s).addScaledVector(b,u/s).addScaledVector(c,w/s);mark();}
     }
    }
   });
   return occ;
  },
  // Cópia parada, com as mesmas malhas e materiais, para o lavador.
  copy(){
   const out=new T.Group(),inv=frameOf(root,new T.Matrix4()).invert();root.updateMatrixWorld(true);
   root.traverse(o=>{
    if(!o.isMesh||o.isSkinnedMesh||!shown(o,root))return;
    const m=o.isInstancedMesh?new T.InstancedMesh(o.geometry,o.material,o.count):new T.Mesh(o.geometry,o.material);
    if(o.isInstancedMesh){m.instanceMatrix=o.instanceMatrix;m.instanceColor=o.instanceColor;m.frustumCulled=false;}
    m.castShadow=o.castShadow;m.receiveShadow=o.receiveShadow;m.renderOrder=o.renderOrder;m.matrixAutoUpdate=false;m.matrix.multiplyMatrices(inv,o.matrixWorld);out.add(m);
   });
   return out;
  },
  dispose(){tex.dispose();}
 };
 return skin;
}
