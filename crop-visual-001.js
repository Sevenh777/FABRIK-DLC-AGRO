// Trigo em touceiras, milho e canola em pés, feitos no Blender. O campo é dividido em blocos: cada bloco escolhe
// o modelo pela distância, e só o bloco que mudou é refeito ao semear ou colher.
// Só apresentação: etapa, rendimento e save continuam em crop-stages e agriculture.
import * as T from 'three';
import {wheat} from './modelos/trigo.js?v=001';
import {corn} from './modelos/milho.js?v=001';
import {canola} from './modelos/canola.js?v=002';
import {WHEAT_PHASES,WHEAT_MATURE_TICKS,cropTicks} from './crop-stages-001.js?v=005';

// Touceiras de trigo, pés de milho ou de canola: duas linhas de quatro.
export const TUFTS_PER_CELL=8;
const BLOCK=4,BIG_BLOCK=8,BIG_FIELD=1600,STEPS=16;
// Modelo de longe vale por uma linha inteira da célula; o médio, por duas touceiras.
const SHARE=[1,1,.5,.25];
const SPOTS=[-.125,.375,-.375,.125];
const EARED={sprout:'sprout',medium:'medium',full:'eared',ripening:'eared',ripe:'eared'};
// reach: distância do bloco à câmera, em células, em que cada modelo termina.
// grow: altura e largura no começo e no fim de cada etapa; a planta cresce entre uma e outra.
// size: largura base e variação. tall: altura que dobra por inteiro no vento. mid: meia altura, para o recorte da câmera.
const SPECIES={
 wheat:{model:wheat,form:EARED,reach:[2.2,6,13],size:[1.02,.24],tall:.65,mid:.33,
  grow:{sprout:[.5,1,.75,1],medium:[.48,1,.8,1],full:[.72,1,.9,1],ripening:[1,1,1,1],ripe:[.985,.985,1.03,1.03]}},
 corn:{model:corn,form:EARED,reach:[2.4,7,15],size:[.92,.20],tall:1.3,mid:.66,
  grow:{sprout:[.45,1,.6,1],medium:[.36,1,.62,1],full:[.62,1,.82,1],ripening:[1,1,1,1],ripe:[.985,.985,1,1]}},
 // Na florada, a segunda cor é a flor aberta; nas vagens, a planta seca.
 canola:{model:canola,form:{sprout:'sprout',medium:'medium',full:'bloom',ripening:'pods',ripe:'pods'},blooms:true,reach:[2.2,6.5,14],size:[1.0,.22],tall:.78,mid:.36,
  grow:{sprout:[.5,1,.6,1],medium:[.62,1,.72,1],full:[.64,1.08,.80,1.03],ripening:[1.08,1.06,1.03,1],ripe:[1.05,1.05,1,1]}}
};
const smooth=t=>{t=Math.max(0,Math.min(1,t));return t*t*(3-2*t);};
const hash=(x,z,k)=>{let n=Math.imul(x|0,374761393)^Math.imul(z|0,668265263)^Math.imul(k|0,1597334677);n=Math.imul(n^(n>>>13),1274126177);return ((n^(n>>>16))>>>0)/4294967295;};
function patch(x,z){
 const s=.28,a=x*s,b=z*s,i=Math.floor(a),j=Math.floor(b),u=smooth(a-i),v=smooth(b-j),m=(p,q,t)=>p+(q-p)*t;
 return m(m(hash(i,j,9),hash(i+1,j,9),u),m(hash(i,j+1,9),hash(i+1,j+1,9),u),v);
}
// Quanto da etapa já passou, de 0 a 1.
export function phaseProgress(p,phase,clock){
 const k=WHEAT_PHASES.findIndex(w=>w.id===phase);if(k<0||p.plantedAt===null)return 0;if(k===WHEAT_PHASES.length-1)return 1;
 const scale=cropTicks(p)/WHEAT_MATURE_TICKS,a=WHEAT_PHASES[k].tick*scale,b=WHEAT_PHASES[k+1].tick*scale;
 return Math.max(0,Math.min(1,(clock-p.plantedAt-a)/(b-a)));
}
// O dourado chega em manchas, não no campo inteiro de uma vez.
export function ripeness(phase,t,x,z,own=.5,blooms=false){
 // A canola abre as flores em manchas na primeira metade do crescimento total.
 if(blooms&&phase==='full')return smooth((t*1.7-.55*(.72*patch(x,z)+.28*own))/.34);
 if(phase==='ripe')return .93+.07*own;
 if(phase==='full')return .05*t;
 if(phase!=='ripening')return 0;
 const late=.72*patch(x,z)+.28*own;
 return .05+.88*smooth((t*1.18-late*.68)/.5);
}

// Vento: rajadas que atravessam o campo. Dobra pelo quadrado da altura, sem mexer na raiz.
const wind={time:{value:0},power:{value:1}},view={eye:{value:new T.Vector4()},focus:{value:new T.Vector3()}};
export function setCropWind(time,power=1){wind.time.value=time%3600;wind.power.value=power;}
// As plantas se afastam na largura do corpo de quem passa. O milho é alto e tapa a câmera: nele, a abertura vai do personagem até ela.
export function setCropOpening(camera=null,focus=null,radius=0){
 if(!camera||!focus){view.eye.value.w=0;return;}
 view.eye.value.set(camera.position.x,camera.position.y,camera.position.z,radius);view.focus.value.set(focus.x,focus.y,focus.z);
}
export const cropOpening=()=>view.eye.value.w;
const WIND=`
uniform float cropTime;uniform float cropWind;uniform vec4 cropEye;uniform vec3 cropFocus;
const vec2 cropDir=vec2(.86,.51);
float cropGust(vec2 p){
 float a=dot(p,cropDir),b=dot(p,vec2(-.51,.86));
 float wide=.5+.5*sin(a*.40-cropTime*1.55+1.4*sin(b*.20+cropTime*.21)),fine=.5+.5*sin(a*1.15-cropTime*2.7+b*.55);
 return wide*wide*.76+fine*.24;
}
`;
const BEND=`#include <begin_vertex>
#ifdef USE_INSTANCING
if(cropWind>0.0||cropEye.w>0.0){
 vec3 cropRoot=(modelMatrix*vec4(instanceMatrix[3].xyz,1.0)).xyz;
 float cropH=min(1.1,max(0.0,transformed.y)*length(instanceMatrix[1].xyz)/CROP_TALL);
 float cropSeed=fract(sin(dot(cropRoot.xz,vec2(12.99,78.23)))*437.58),cropG=cropGust(cropRoot.xz);
 float cropLean=(.018+.125*cropG+.020*(.35+cropG)*sin(cropTime*5.1+cropSeed*6.283+transformed.y*3.0))*cropWind*cropH*cropH;
 float cropSide=.016*sin(cropTime*3.3+cropSeed*6.283)*cropWind*cropH*cropH;
#ifdef CROP_LEAVES
 // Folhas longas batem soltas; o colmo só verga.
 float cropReach=length(transformed.xz);
 transformed.y+=cropReach*cropReach*(.10+.55*cropG)*sin(cropTime*(4.2+1.6*cropSeed)+cropSeed*6.283+atan(transformed.z,transformed.x)*2.0+transformed.y*5.0)*cropWind*min(1.0,cropH*2.0);
#endif
 vec3 cropPush=vec3(cropDir.x*cropLean-cropDir.y*cropSide,-.55*cropLean*cropLean,cropDir.y*cropLean+cropDir.x*cropSide);
 if(cropEye.w>0.0){
  vec2 cropLine=cropFocus.xz-cropEye.xz;
  float cropT=clamp(dot(cropRoot.xz-cropEye.xz,cropLine)/max(dot(cropLine,cropLine),.01),0.0,1.0),cropR=cropEye.w;
  vec2 cropOff=cropRoot.xz-cropEye.xz-cropLine*cropT;float cropD=length(cropOff);
  float cropLow=1.0-smoothstep(CROP_TALL,CROP_TALL*1.54,mix(cropEye.y,cropFocus.y,cropT)-cropRoot.y);
  // O pé continua em pé: afasta só o que falta para o corpo passar e recolhe as folhas ao lado dele.
  float cropTall=transformed.y*length(instanceMatrix[1].xyz);
  cropPush.xz+=cropOff/max(cropD,.001)*smoothstep(0.0,.012,cropD)*max(0.0,cropR-cropD)*cropLow*smoothstep(0.0,.55,cropTall);
  transformed.xz*=1.0-.62*cropLow*(1.0-smoothstep(cropR,cropR+.30,cropD));
 }
 transformed+=vec3(dot(instanceMatrix[0].xyz,cropPush)/dot(instanceMatrix[0].xyz,instanceMatrix[0].xyz),cropPush.y,dot(instanceMatrix[2].xyz,cropPush)/dot(instanceMatrix[2].xyz,instanceMatrix[2].xyz));
}
#endif`;
// As duas cores de cada cultura ficam no mesmo modelo e são misturadas por planta.
function swayMaterial(mat,species,tone){
 const tall=SPECIES[species].tall,head='#define CROP_TALL '+tall.toFixed(2)+'\n'+(species==='corn'?'#define CROP_LEAVES\n':'');
 mat.onBeforeCompile=shader=>{
  shader.uniforms.cropTime=wind.time;shader.uniforms.cropWind=wind.power;shader.uniforms.cropEye=view.eye;shader.uniforms.cropFocus=view.focus;
  shader.vertexShader=head+(tone?'attribute vec3 ripe;\n':'')+WIND+shader.vertexShader.replace('#include <begin_vertex>',BEND);
  if(tone)shader.vertexShader=shader.vertexShader.replace('#include <color_vertex>',`
  vColor=mix(color,ripe,instanceColor.x)*instanceColor.y;
  // A rajada inclina as espigas e mostra o lado claro: é a onda que se vê de longe.
  vColor*=1.0+.20*(cropGust((modelMatrix*vec4(instanceMatrix[3].xyz,1.0)).xz)-.35)*min(1.0,cropWind)*smoothstep(.18,.77,position.y/CROP_TALL);`);
 };
 mat.customProgramCacheKey=()=>'agro-crop-wind-'+species+tone;return mat;
}

const shapes={};
function shape(species,form,lod){
 const key=species+form+lod;if(shapes[key])return shapes[key];
 const raw=Uint8Array.from(atob(SPECIES[species].model[form][lod]),c=>c.charCodeAt(0)),v=new DataView(raw.buffer),n=raw.length/15,c=new T.Color();
 const pos=new Float32Array(n*3),nor=new Float32Array(n*3),green=new Float32Array(n*3),gold=new Float32Array(n*3);
 for(let i=0;i<n;i++){
  const o=i*15;for(let k=0;k<3;k++){pos[i*3+k]=v.getInt16(o+k*2,true)/20000;nor[i*3+k]=v.getInt8(o+6+k)/127;}
  c.setRGB(raw[o+9]/255,raw[o+10]/255,raw[o+11]/255,T.SRGBColorSpace).toArray(green,i*3);
  c.setRGB(raw[o+12]/255,raw[o+13]/255,raw[o+14]/255,T.SRGBColorSpace).toArray(gold,i*3);
 }
 const g=new T.BufferGeometry();
 for(const [name,a] of [['position',pos],['normal',nor],['color',green],['ripe',gold]])g.setAttribute(name,new T.BufferAttribute(a,3));
 return shapes[key]=g;
}
export const cropTriangles=(species,form,lod)=>shape(species,form,lod).attributes.position.count/3;

export function createCropVisual(height=()=>0){
 const views=new Set(),pose=new T.Object3D(),color=new T.Color(),at=new T.Vector3();
 const materials=new Map();
 function paint(species){
  if(!materials.has(species))materials.set(species,{
   body:swayMaterial(new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide}),species,true),
   depth:swayMaterial(new T.MeshDepthMaterial({depthPacking:T.RGBADepthPacking,side:T.DoubleSide}),species,false)});
  return materials.get(species);
 }
 function blocks(view){
  const p=view.p,size=p.area>BIG_FIELD?BIG_BLOCK:BLOCK,out=[];
  for(let z=0;z<p.depth;z+=size)for(let x=0;x<p.width;x+=size)out.push({x,z,w:Math.min(size,p.width-x),d:Math.min(size,p.depth-z),key:null,mesh:null,cells:[],lod:1});
  return {size,list:out};
 }
 function drop(b){if(b.mesh){b.mesh.removeFromParent();b.mesh.dispose();b.mesh=null;}b.key=null;}
 function setLod(b,lod,form,species){b.lod=lod;b.mesh.geometry=shape(species,form,lod);b.mesh.count=Math.ceil(b.cells.length*TUFTS_PER_CELL*SHARE[lod]);}
 // Primeiro as touceiras que o modelo de longe usa, depois as que completam o médio e o de perto.
 function fill(view,b){
  const {p,stand:w}=view,kind=SPECIES[w.species],[h0,h1,s0,s1]=kind.grow[w.phase],t=w.step/STEPS,grown=h0+(h1-h0)*t,spread=s0+(s1-s0)*t,m=b.mesh;
  let k=0,low=Infinity,high=-Infinity;
  for(const spot of SPOTS)for(const i of b.cells)for(const line of [-.25,.25]){
   const cx=i%p.width,cz=Math.floor(i/p.width),X=p.x+cx,Z=p.z+cz,id=k>>1,r=hash(X*8+(spot*8|0),Z*8+(line>0?3:0),1),q=hash(X*8+(spot*8|0),Z*8+(line>0?3:0),2);
   const along=spot+(r-.5)*.075,across=line+(q-.5)*.034,x=cx+(p.axis==='x'?along:across),z=cz+(p.axis==='x'?across:along);
   const y=(p.free?height(p.x+x,p.z+z):0)+.028;low=Math.min(low,y);high=Math.max(high,y);
   pose.position.set(x-(p.width-1)/2,y,z-(p.depth-1)/2);
   // As do modelo de longe acompanham a linha; as outras giram à vontade.
   pose.rotation.set(0,(p.axis==='x'?Math.PI/2:0)+(spot===SPOTS[0]?(r<.5?0:Math.PI)+(q-.5)*.5:r*Math.PI*2),0);
   const s=spread*(kind.size[0]+kind.size[1]*q);pose.scale.set(s,grown*(.90+.20*r),s);pose.updateMatrix();m.setMatrixAt(k,pose.matrix);
   m.setColorAt(k++,color.setRGB(ripeness(w.phase,t,p.x+x,p.z+z,q,kind.blooms),.93+.14*hash(X,Z,5)*.5+.07*r,q));
  }
  m.instanceMatrix.needsUpdate=m.instanceColor.needsUpdate=true;
  m.boundingSphere??=new T.Sphere();m.boundingSphere.center.set(b.x+(b.w-1)/2-(p.width-1)/2,(low+high)/2+kind.mid,b.z+(b.d-1)/2-(p.depth-1)/2);m.boundingSphere.radius=Math.hypot(b.w/2,b.d/2,kind.mid+.03+(high-low)/2)+.25;
  m.userData.phase=w.phase;
 }
 function sync(view,species,phase,clock){
  const p=view.p,form=SPECIES[species].form[phase];
  if(!form||!p.cover.includes('2')){clear(view);return;}
  const {body,depth}=paint(species);
  const size=p.area>BIG_FIELD?BIG_BLOCK:BLOCK;
  if(view.stand&&(view.stand.size!==size||view.stand.species!==species))clear(view);
  const w=view.stand??={...blocks(view),species,phase:null,step:-1,cover:null,bed:0};views.add(view);
  const step=Math.floor(phaseProgress(p,phase,clock)*STEPS),grew=w.phase!==phase||w.step!==step;
  if(!grew&&w.cover===p.cover&&!w.stale)return;
  w.phase=phase;w.step=step;w.cover=p.cover;
  for(const b of w.list){
   let key='';for(let z=0;z<b.d;z++)key+=p.cover.slice((b.z+z)*p.width+b.x,(b.z+z)*p.width+b.x+b.w).replace(/[^2]/g,'.');
   if(key===b.key&&!grew&&!w.stale)continue;
   if(key!==b.key){b.cells=[];for(let j=0;j<key.length;j++)if(key[j]==='2')b.cells.push((b.z+Math.floor(j/b.w))*p.width+b.x+j%b.w);}
   b.key=key;
   if(!b.cells.length){if(b.mesh){b.mesh.visible=false;b.mesh.count=0;}continue;}
   if(!b.mesh){
    b.mesh=new T.InstancedMesh(shape(species,form,b.lod),body,b.w*b.d*TUFTS_PER_CELL);
    b.mesh.name='agro-'+species;b.mesh.receiveShadow=true;b.mesh.customDepthMaterial=depth;view.mesh.add(b.mesh);
   }
   b.mesh.visible=true;fill(view,b);setLod(b,b.lod,form,species);
  }
  w.stale=false;
 }
 function clear(view){if(!view.stand)return;for(const b of view.stand.list)drop(b);view.stand=null;views.delete(view);}
 return {sync,clear,
  // Chamado a cada tique: a planta cresce e amadurece entre uma etapa e outra.
  grow(clock){for(const view of views)if(view.stand)sync(view,view.stand.species,view.stand.phase,clock);},
  terrainChanged(view){if(view.stand)view.stand.stale=true;},
  // Modelo por distância, com folga para não piscar ao andar na divisa.
  update(camera,reach=1){
   for(const view of views){
    const {species,phase,list}=view.stand,form=SPECIES[species].form[phase],far=SPECIES[species].reach;
    for(const b of list){
     if(!b.mesh?.visible)continue;
     const s=b.mesh.boundingSphere,d=Math.max(0,at.copy(s.center).add(view.mesh.position).distanceTo(camera.position)-s.radius+.4);
     let lod=0;while(lod<3&&d>far[lod]*reach*(b.lod<=lod?1.1:.94))lod++;
     if(lod!==b.lod)setLod(b,lod,form,species);
    }
   }
  },
  dispose(){for(const view of [...views])clear(view);for(const m of materials.values()){m.body.dispose();m.depth.dispose();}}
 };
}
