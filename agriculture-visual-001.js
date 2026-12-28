import * as T from 'three';
import {wheatStage} from './crop-stages-001.js?v=004';

// Periodic textures are shared by all plots; soil states are grouped into
// two instance batches, not a mesh/material per cell.
// Terra revolvida. O ruído periódico cobre quatro células e os torrões
// recebem uma face iluminada e uma sombra curta na própria textura.
function loam(){
 const n=512,data=new Uint8Array(n*n*4);
 let state=72419;
 const random=()=>((state=Math.imul(state,1664525)+1013904223>>>0)/4294967296);
 const light=new Float32Array(n*n).fill(1);
 for(const [size,weight] of [[8,.26],[23,.22],[57,.29],[122,.32],[253,.31]]){
  const noise=Float32Array.from({length:size*size},()=>random()-.5);
  for(let y=0;y<n;y++){
   const v=y*size/n,j=Math.floor(v),a=j*size,b=(j+1)%size*size,f=v-j;
   for(let x=0;x<n;x++){
    const u=x*size/n,i=Math.floor(u),k=(i+1)%size,d=u-i;
    light[y*n+x]+=weight*((1-f)*(noise[a+i]*(1-d)+noise[a+k]*d)+f*(noise[b+i]*(1-d)+noise[b+k]*d));
   }
  }
 }
 for(let k=0;k<4700;k++){
  const x=Math.floor(random()*n),y=Math.floor(random()*n),r=1+5*random()**4;
  const stretch=.5+random()*.7,tilt=random()-.5,tone=.82+random()*.44;
  for(let j=-8;j<=8;j++)for(let i=-8;i<=8;i++){
   const u=(i+tilt*j)/r,v=j/(r*stretch),d=u*u+v*v;
   if(d<1)light[((y+j+n)%n)*n+(x+i+n)%n]*=tone*(u-v>.36?.67:u-v<-.25?1.18:1);
  }
 }
 for(let i=0;i<n*n;i++){
  const a=light[i]+(random()-.5)*.21;
  data[4*i]=Math.min(255,94*a);data[4*i+1]=64*a;data[4*i+2]=45*a;data[4*i+3]=255;
 }
 return data;
}
function makeSoil(kind){
 const n=kind==='tilled'?512:256,data=kind==='tilled'?loam():new Uint8Array(n*n*4),tau=2*Math.PI;
 const palette=kind==='raw'?[143,121,89]:kind==='planted'?[95,70,47]:[120,80,50],grain=[221,177,108];
 if(kind!=='tilled')for(let y=0;y<n;y++)for(let x=0;x<n;x++){
  const u=x/n*tau,v=y/n*tau;
  let h=Math.imul(x+73,374761393)^Math.imul(y+19,668265263);
  h=Math.imul(h^(h>>>13),1274126177);const grit=((h^(h>>>16))>>>0)/4294967295-.5;
  const m=.10*Math.sin(u*3+v*2)+.06*Math.cos(u*5-v*3);
  let light=1+m+.19*grit,seedMark=0;
  if(kind==='sown'||kind==='planted'){
   // Regular narrow seed lines laid by the drill, with small grains visible
   // at walking distance. Distinct texture even before the first sprout.
   const row=Math.cos(u*8+.045*Math.sin(v*2));
   light+=.21*row+.047*Math.cos(u*16);
   seedMark=kind==='sown'&&row>.77?Math.pow(Math.max(0,Math.cos(v*28+.38*Math.sin(u*9))),11)*.79:0;
  }
  const i=(y*n+x)*4;
  for(let k=0;k<3;k++)data[i+k]=Math.min(255,palette[k]*light*(1-seedMark)+grain[k]*seedMark);
  data[i+3]=255;
 }
 const t=new T.DataTexture(data,n,n);t.name='soil-'+kind;t.colorSpace=T.SRGBColorSpace;
 t.wrapS=t.wrapT=T.RepeatWrapping;t.magFilter=T.LinearFilter;
 t.minFilter=T.LinearMipmapLinearFilter;t.generateMipmaps=true;t.anisotropy=4;t.needsUpdate=true;return t;
}
// O vértice central usa a altura da instância. Os outros 24 pontos da
// malha fina (4 x 4) cabem em seis atributos, sem textura por campo.
function patchGeometry(base,count,free){
 const g=base.clone();
 for(const name of ['rim','corners'])g.setAttribute(name,new T.InstancedBufferAttribute(new Float32Array(count*4),4));
 if(free)for(let i=0;i<6;i++)g.setAttribute('bed'+i,new T.InstancedBufferAttribute(new Float32Array(count*4),4));
 return g;
}
function workedMaterial(map,tilled,free){
 const m=new T.MeshStandardMaterial({map,roughness:1,flatShading:true,transparent:true});
 m.customProgramCacheKey=()=>'soil-'+Number(tilled)+'-'+Number(free);
 m.onBeforeCompile=shader=>{
  const bed=free?`
   attribute vec4 bed0,bed1,bed2,bed3,bed4,bed5;
   float sampleBed(int i){
    if(i==12)return 0.;
    if(i>12)i-=1;
    if(i<4)return bed0[i];
    if(i<8)return bed1[i-4];
    if(i<12)return bed2[i-8];
    if(i<16)return bed3[i-12];
    if(i<20)return bed4[i-16];
    return bed5[i-20];
   }
   float bedHeight(vec2 p){
    vec2 v=clamp(p*4.,0.,4.);
    ivec2 q=min(ivec2(v),ivec2(3));
    int i=q.x+q.y*5;
    vec2 f=v-vec2(q);
    float a=sampleBed(i+1),b=sampleBed(i+5);
    return f.x+f.y<=1.?sampleBed(i)*(1.-f.x-f.y)+a*f.x+b*f.y:
     sampleBed(i+6)*(f.x+f.y-1.)+a*(1.-f.y)+b*(1.-f.x);
   }`:'';
  // Vizinho 0 = gramado, 1 = mesma cobertura, 2 = outra etapa do cultivo.
  // A sombra e a mistura só aparecem junto à grama. Entre etapas, só baixa o sulco.
  const edge='varying vec3 vMargin,vMud;\n';
  shader.vertexShader=edge+'attribute vec4 rim,corners;\n'+bed+`
   float soilHash(vec2 p){
    vec3 h=fract(p.xyx*vec3(.1031,.1030,.0973));
    h+=dot(h,h.yzx+33.33);
    return fract((h.x+h.y)*h.z);
   }
   float pockets(vec2 p){
    vec2 q=floor(p),f=fract(p);
    f=f*f*(3.-2.*f);
    return mix(mix(soilHash(q),soilHash(q+vec2(1.,0.)),f.x),
               mix(soilHash(q+vec2(0.,1.)),soilHash(q+1.),f.x),f.y);
   }
   float nearestEdge(vec4 d,vec4 diag,vec4 sides,vec4 tips){
    vec4 r=min(d+sides,diag+tips);
    return min(min(r.x,r.y),min(r.z,r.w));
   }
  `+shader.vertexShader.replace('#include <begin_vertex>',`
   vec3 transformed=position;
   vec2 cell=(instanceMatrix*vec4(position.x,0.,position.z,0.)).xz+.5;
   vec2 worldXZ=(modelMatrix*instanceMatrix*vec4(position,1.)).xz;
   vec4 d=vec4(cell,1.-cell);
   vec4 diag=vec4(cell.x+cell.y,1.-cell.x+cell.y,cell.x+1.-cell.y,2.-cell.x-cell.y);
   float outerEdge=nearestEdge(d,diag,rim,corners);
   float border=nearestEdge(d,diag,1.-abs(rim-1.),1.-abs(corners-1.));
   vMargin=vec3(worldXZ,outerEdge);
   float fade=smoothstep(0.,.18,border)*smoothstep(.06,.3,outerEdge);
   ${tilled?`
    vec3 h=fract(vec3(worldXZ.xyx)*vec3(5.3983,5.4427,6.9371));
    h+=dot(h,h.yzx+19.19);
    float grit=fract((h.x+h.y)*h.z);
    float variation=sin(dot(worldXZ,vec2(9.7,3.8)))+sin(dot(worldXZ,vec2(3.2,13.1)));
    float rise=max(.002,position.y*(.86+.14*variation+.43*(grit-.5))+.019*(grit-.47));
    transformed.y=mix(.001,rise,fade);
    vMapUv=worldXZ*.25;
    vColor.rgb*=.65+rise*5.5+grit*.14;
   `:'transformed.y=mix(.001,position.y,fade);'}
   // Reutilizar os canais da instância evita ultrapassar os 16 atributos no celular.
   vColor.rgb=vec3(instanceColor.r);
   vMud=vec3(0.);
   if(instanceColor.b>0.){
    vec4 connected=mod(floor(instanceColor.g/vec4(1.,2.,4.,8.)),2.);
    vec4 gap=d+connected;
    float seam=min(min(gap.x,gap.y),min(gap.z,gap.w));
    float damp=smoothstep(0.,.125,seam)*smoothstep(.02,.2,outerEdge);
    float patchiness=.77*pockets(worldXZ*2.46)+.23*pockets(worldXZ*6.53);
    float pool=damp*smoothstep(.5,.79,patchiness)*step(1.,instanceColor.b);
    float level=${tilled?'.016':'.0095'};
    vMud=vec3(damp,patchiness,pool*(1.-smoothstep(level*.72,level*1.48,transformed.y)));
    // Preserva a costura mesmo quando o vizinho tem declive diferente.
    transformed.y+=pool*smoothstep(0.,.08,min(min(d.x,d.y),min(d.z,d.w)))*max(0.,level-transformed.y);
   }
   ${free?'transformed.y+=bedHeight(cell);':''}
   transformed.y-=.016*(1.-fade);
  `);
  shader.fragmentShader=edge+shader.fragmentShader.replace('#include <map_fragment>',`
   #include <map_fragment>
   float mud=0.,puddle=0.,ripple=0.;
   if(vMud.x>0.){
    float speckle=texture2D(map,vMargin.xy*.47).r;
    ripple=speckle-.16;
    mud=vMud.x*clamp(.64+.52*vMud.y+.45*(.15-speckle),.48,1.);
    puddle=smoothstep(.24,.68,vMud.z+.70*(.14-speckle));
    diffuseColor.rgb*=mix(vec3(1.),vec3(.34,.38,.42),mud);
    diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.035,.021,.012),puddle*.84);
   }
   if(vMargin.z<.36){
    // Ruído ancorado no mundo. Borda quebrada, terra escura e sombra de contato.
    vec2 p=vMargin.xy;
    float grain=texture2D(map,p*.63).r;
    float irregular=.023*sin(11.*p.x+14.*p.y)+.016*sin(31.*p.x-26.*p.y);
    float dist=vMargin.z+irregular+clamp((grain-.14)*.55,-.07,.07);
    float core=smoothstep(.035,.21,dist);
    float contact=smoothstep(0.,.095,vMargin.z);
    diffuseColor.rgb*=mix(.12,1.,core);
    diffuseColor.a*=contact*mix(.36,1.,smoothstep(.015,.145,dist));
   }
  `).replace('#include <roughnessmap_fragment>',`
   #include <roughnessmap_fragment>
   roughnessFactor=mix(1.-.55*mud,.18,puddle);
  `).replace('#include <normal_fragment_maps>',`
   #include <normal_fragment_maps>
   vec3 skyUp=viewMatrix[1].xyz;
   if(puddle>0.){
    vec3 waterNormal=normalize(skyUp+ripple*(viewMatrix[0].xyz*.21-viewMatrix[2].xyz*.28));
    normal=normalize(mix(normal,waterNormal,.98*puddle));
   }
  `).replace('#include <opaque_fragment>',`
   // Reflexo aproximado do céu, mais forte ao olhar rente ao solo.
   if(puddle>0.){
    float grazing=1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.);
    vec3 ray=inverseTransformDirection(reflect(-normalize(vViewPosition),normal),viewMatrix);
    float haze=smoothstep(.15,.74,sin(ray.x*19.+ray.z*8.)*.35+sin(ray.z*32.+ray.y*21.)*.4+ray.y*.55);
    vec3 sky=mix(vec3(.26,.44,.59),vec3(.85,.88,.88),haze);
    sky=mix(vec3(.095,.13,.075),sky,smoothstep(.07,.28,ray.y+.045*sin(ray.x*83.)));
    float shine=(.064+.39*grazing*grazing*grazing)*puddle;
    outgoingLight=mix(outgoingLight,sky,shine);
   }
   #include <opaque_fragment>
  `);
 };
 return m;
}
export function makeSoilRelief(kind){
 const tilled=kind==='tilled',rows=tilled?3:2,g=new T.PlaneGeometry(1,1,24,8).rotateX(-Math.PI/2);
 const pos=g.attributes.position,uv=g.attributes.uv;
 for(let i=0;i<pos.count;i++){
  const u=uv.getX(i),v=uv.getY(i),phase=2*Math.PI*(u*rows+.027*Math.sin(v*2*Math.PI));
  const wave=phase+(tilled?.31*Math.sin(2*Math.PI*(u*2+v))+.16*Math.sin(v*6*Math.PI):0);
  const ridge=tilled?Math.max(0,.47+.43*Math.cos(wave)+.18*Math.sin(2*wave)+.08*Math.cos(3*wave)):Math.pow(.5+.5*Math.cos(phase),1.25);
  const clod=Math.sin(2*Math.PI*(u*7+v*3))*Math.sin(2*Math.PI*(u*5-v*4));
  pos.setY(i,.004+ridge*(tilled?.064:.030)+clod*(tilled?.018:.003)*ridge);
  uv.setXY(i,u*.25,v*.25);
 }
 pos.needsUpdate=true;g.computeVertexNormals();g.computeBoundingBox();return g;
}
const CROP_STYLE={
 sprout:{height:.225,spread:.78,leaf:0x8abd4e,ear:0xb3df70,form:'leaf'},
 medium:{height:.59,spread:.97,leaf:0x55913e,ear:0x8fb955,form:'leaf'},
 full:{height:1,spread:1,leaf:0x538344,ear:0x87a84a,form:'ear'},
 ripening:{height:1.04,spread:1,leaf:0x929343,ear:0xc0a450,form:'ear'},
 ripe:{height:1.03,spread:1,leaf:0xb99248,ear:0xf1c672,form:'ear'}
};
export function createAgricultureVisual(scene,{height=()=>0,moisture=null}={}){
 const root=new T.Group(),views=new Map(),terrain=new Map(),forms=new Map();
 root.name='agricultura';scene.add(root);
 const soilTiles=new Map();
 let driving=null,tile=null,plantMaterial=null,binGeometry=null,binMaterial=null,fillMaterial=null;
 const normal=new T.Vector3(),up=new T.Vector3(0,1,0),yawQuat=new T.Quaternion();
 const dummy=new T.Object3D(),leafColor=new T.Color(),earColor=new T.Color();
 function material(kind,free=false){
  if(kind!=='raw'){
   const key=kind+Number(free);
   if(!terrain.has(key))terrain.set(key,workedMaterial(makeSoil(kind),kind==='tilled',free));
   return terrain.get(key);
  }
  if(!terrain.has(kind))terrain.set(kind,new T.MeshStandardMaterial({map:makeSoil(kind),roughness:1,metalness:0}));
  return terrain.get(kind);
 }
 function plantForm(type,phase,species){
  const key=species+phase;if(forms.has(key))return forms.get(key);
  const {leaf,ear}=CROP_STYLE[phase];
  const g=new T.BufferGeometry(),points=[],rgb=[];
  leafColor.setHex(leaf);earColor.setHex(ear);
  if(species==='canola'&&type==='ear')earColor.setHex(phase==='full'?0xf4cd43:phase==='ripening'?0xe7cf64:0xbba344);
  if(species==='corn'&&type==='ear')earColor.setHex(phase==='full'?0x8fb74c:0xe3ae3b);
  function append(tri,c){points.push(...tri.flat());for(let i=0;i<3;i++)rgb.push(c.r,c.g,c.b);}
  for(const angle of [0,Math.PI*.5]){
   const a=Math.cos(angle),b=Math.sin(angle),v=(x,y)=>[x*a,y,x*b];
   append([v(-.022,0),v(.020,0),v(.014,.53)],leafColor);
   append([v(-.01,.045),v(.109,.255),v(.012,.139)],leafColor);
   append([v(.012,.121),v(-.107,.328),v(-.01,.211)],earColor);
   if(type==='leaf')append([v(-.012,.17),v(.055,.435),v(.011,.276)],leafColor);
   else if(species==='canola'){
    append([v(-.091,.52),v(.081,.51),v(.00,.659)],earColor);
    append([v(-.077,.58),v(.08,.59),v(.011,.49)],earColor);
   }else if(species==='corn'){
    append([v(-.03,.06),v(-.21,.49),v(.02,.28)],leafColor);
    append([v(-.008,.22),v(.2,.48),v(.025,.32)],leafColor);
    append([v(.022,.25),v(.092,.33),v(.022,.49)],earColor);
   }else {
    append([v(-.057,.365),v(.059,.375),v(.029,.625)],earColor);
    append([v(-.057,.365),v(.029,.625),v(-.044,.552)],earColor);
   }
  }
  g.setAttribute('position',new T.Float32BufferAttribute(points,3));g.setAttribute('color',new T.Float32BufferAttribute(rgb,3));g.computeVertexNormals();forms.set(key,g);return g;
 }
 function discard(mesh){if(mesh){mesh.removeFromParent();if(mesh.geometry.attributes.rim)mesh.geometry.dispose();mesh.dispose();}}
 // Mesmo mapa de água do cultivo. Alterar apenas as cores ao regar.
 function wetColors(view){
  const {p,layers}=view,wet=view.wet??=new Uint8Array(p.cover.length);
  for(let i=0;i<p.cover.length;i++){
   wet[i]=(p.cover[i]==='1'||p.cover[i]==='2')&&
    (p.watered?.[i]==='1'||moisture?.(p.x+i%p.width,p.z+Math.floor(i/p.width)))?1:0;
  }
  for(const kind of ['tilled','sown']){
   const m=layers[kind];if(!m?.count)continue;
   const colors=m.instanceColor,ids=view[kind];
   let dirty=false;
   for(let k=0;k<m.count;k++){
    const i=ids[k],x=i%p.width;
    let mask=0,water=wet[i];
    if(water){
     mask=(x&&wet[i-1]?1:0)|(wet[i-p.width]?2:0)|(x+1<p.width&&wet[i+1]?4:0)|(wet[i+p.width]?8:0);
     if(p.free){
      const a=m.geometry.attributes;
      for(let j=0;j<24;j++)if(Math.abs(a['bed'+(j>>2)].array[k*4+(j%4)])>.045){water=.5;break;}
     }
    }
    if(colors.getY(k)!==mask||colors.getZ(k)!==water){
     colors.setY(k,mask);colors.setZ(k,water);dirty=true;
    }
   }
   if(dirty)colors.needsUpdate=true;
  }
 }
 function overlay(view,kind,ids){
  let m=view.layers[kind];
  if(ids.length===0){if(m){m.count=0;m.visible=false;}return;}
  if(!m||m.instanceMatrix.count<ids.length){
   if(m)discard(m);
   if(!tile){
    tile=new T.PlaneGeometry(1,1).rotateX(-Math.PI/2);
    const uv=tile.attributes.uv;for(let i=0;i<uv.count;i++)uv.setXY(i,uv.getX(i)*.25,uv.getY(i)*.25);
   }
   if(kind!=='raw'&&!soilTiles.has(kind))soilTiles.set(kind,makeSoilRelief(kind));
   const cap=Math.min(view.p.area,2**Math.ceil(Math.log2(ids.length)));
   const geometry=kind==='raw'?tile:patchGeometry(soilTiles.get(kind),cap,view.p.free);
   m=new T.InstancedMesh(geometry,material(kind,view.p.free),cap);
   if(kind!=='raw')m.renderOrder=-1;
   m.name='agro-soil-'+kind;m.receiveShadow=true;view.mesh.add(m);view.layers[kind]=m;
  }
  const p=view.p,attr=m.geometry.attributes;m.count=ids.length;m.visible=true;
  const neighbor=(x,z)=>{
   if(x<0||x>=p.width||z<0||z>=p.depth)return 0;
   const c=p.cover[z*p.width+x];
   return c==='.'?0:c===(kind==='tilled'?'1':'2')?1:2;
  };
  let extent=0;
  for(let k=0;k<ids.length;k++){
   const i=ids[k],x=i%p.width,z=Math.floor(i/p.width);
   const y=p.free?height(p.x+x,p.z+z)+.018:(kind==='raw'?.003:.018);
   dummy.position.set(x-(p.width-1)/2,y,z-(p.depth-1)/2);
   if(attr.rim){
    attr.rim.setXYZW(k,neighbor(x-1,z),neighbor(x,z-1),neighbor(x+1,z),neighbor(x,z+1));
    attr.corners.setXYZW(k,neighbor(x-1,z-1),neighbor(x+1,z-1),neighbor(x-1,z+1),neighbor(x+1,z+1));
    if(p.free){
     const center=dummy.position.y-.018;
     for(let j=0;j<25;j++){
      if(j===12)continue;
      const d=height(p.x+x+(j%5-2)*.25,p.z+z+(Math.floor(j/5)-2)*.25)-center;
      const n=j>12?j-1:j;
      attr['bed'+(n>>2)].array[k*4+(n%4)]=d;
      extent=Math.max(extent,Math.abs(d));
     }
    }
   }
   if(p.free&&!attr.rim){
    const wx=p.x+x,wz=p.z+z;
    normal.set(height(wx-.5,wz)-height(wx+.5,wz),1,height(wx,wz-.5)-height(wx,wz+.5)).normalize();
    dummy.quaternion.setFromUnitVectors(up,normal).multiply(yawQuat.setFromAxisAngle(up,p.axis==='x'?Math.PI/2:0));
   }else dummy.rotation.set(0,p.axis==='x'?Math.PI/2:0,0);
   dummy.scale.set(1,1,1);
   dummy.updateMatrix();m.setMatrixAt(k,dummy.matrix);
   const tone=(kind==='tilled'?1:.91+(((Math.imul(p.x+x+17,73856093)^Math.imul(p.z+z+11,19349663))>>>0)%97)/970);
   m.setColorAt(k,kind==='raw'?leafColor.setRGB(tone,tone,tone):leafColor.setRGB(tone,0,0));
  }
  for(const a of Object.values(attr))if(a.isInstancedBufferAttribute)a.needsUpdate=true;
  m.instanceColor.needsUpdate=true;
  m.instanceMatrix.needsUpdate=true;m.computeBoundingSphere();
  m.boundingSphere.radius+=extent+.08;
 }
 function updateSoil(view){
  const tilled=[],sown=[],raw=[];
  for(let i=0;i<view.p.cover.length;i++){const c=view.p.cover[i];if(c==='1')tilled.push(i);else if(c==='2')sown.push(i);else if(c==='0')raw.push(i);}
  overlay(view,'raw',raw);overlay(view,'tilled',tilled);overlay(view,'sown',sown);view.tilled=tilled;view.sown=sown;wetColors(view);
 }
 function crop(view,phase,changed){
  const species=view.p.crop??'wheat';
  if(!changed&&phase===view.phase&&species===view.species)return;
  view.phase=phase;view.species=species;
  const style=CROP_STYLE[phase],p=view.p;
  if(!style||!view.sown.length){if(view.crop){view.crop.visible=false;view.crop.count=0;}return;}
  plantMaterial??=new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide});
  const places=p.area<=144?[[-.31,-.24],[0,-.13],[.29,-.30],[-.30,.15],[.04,.26],[.32,.20]]:
   p.area<=576?[[-.26,-.18],[.24,.24]]:[[0,0]];
  const stride=Math.max(1,Math.ceil(p.area*places.length/1260));
  const ids=view.sown.filter(i=>(i+Math.floor(i/p.width))%stride===0);
  if(!ids.length)ids.push(view.sown[0]);
  ids.splice(Math.floor(1536/places.length));
  let m=view.crop;
  const count=ids.length*places.length,g=plantForm(style.form,phase,species);
  if(!m||m.instanceMatrix.count<count){
   if(m)discard(m);
   m=new T.InstancedMesh(g,plantMaterial,Math.min(1536,2**Math.ceil(Math.log2(count))));
   m.name='agro-wheat';m.receiveShadow=true;view.mesh.add(m);view.crop=m;
  }
  m.name='agro-'+species;m.geometry=g;m.visible=true;m.count=count;
  let k=0;
  for(const i of ids)for(let band=0;band<places.length;band++){
   const [shift,row]=places[band];
   const j=((Math.imul(i+1,73856093)^Math.imul(band+3,19349663))>>>0)%997/997-.5;
   const mix=phase==='ripening'?.75+(j+.5)*.43:.93+(j+.5)*.16;
   dummy.position.set(i%p.width-(p.width-1)/2+(p.axis==='x'?row+j*.16:shift),p.free?height(p.x+i%p.width,p.z+Math.floor(i/p.width))+.02:.011,Math.floor(i/p.width)-(p.depth-1)/2+(p.axis==='x'?shift:row+j*.16));
   dummy.rotation.set(0,j*5,0);
   dummy.scale.set(style.spread*(1+j*.34),style.height*(species==='corn'?1.72:species==='canola'?.83:1)*(1+j*.22),style.spread*(1+j*.34));
   dummy.updateMatrix();m.setMatrixAt(k,dummy.matrix);
   m.setColorAt(k++,leafColor.setRGB(mix,phase==='ripening'?(j<0?mix*1.27:mix*.88):mix,phase==='ripening'?(j<0?mix*.78:mix*.61):mix));
  }
  m.instanceMatrix.needsUpdate=true;m.instanceColor.needsUpdate=true;m.computeBoundingSphere();
  m.userData.phase=phase;
 }
 function stock(view){
  if(view.bin){view.bin.children[1].visible=view.p.stock>0;view.bin.visible=driving!==view.p.id&&view.p.stock>0;return;}
  binGeometry??=new T.BoxGeometry(1,1,1);
  binMaterial??=new T.MeshStandardMaterial({color:0x72583b,roughness:1});
  fillMaterial??=new T.MeshStandardMaterial({color:0xd5a554,roughness:1});
  const bin=new T.Group(),crate=new T.Mesh(binGeometry,binMaterial),grain=new T.Mesh(binGeometry,fillMaterial);
  crate.scale.set(.54,.31,.46);crate.position.y=.155;
  grain.scale.set(.45,.067,.37);grain.position.y=.328;grain.visible=view.p.stock>0;
  const p=view.p,last=p.free?Math.max(p.cover.lastIndexOf('0'),p.cover.lastIndexOf('1'),p.cover.lastIndexOf('2')):p.area-1;
  bin.position.set(last%p.width-(p.width-1)/2,p.free?height(p.x+last%p.width,p.z+Math.floor(last/p.width)):0,Math.floor(last/p.width)-(p.depth-1)/2);
  bin.add(crate,grain);view.mesh.add(bin);view.bin=bin;bin.visible=driving!==view.p.id&&view.p.stock>0;
 }
 function add(p){
  // Só desenhar terra crua nas células ainda sem trabalho. Uma placa contínua
  // apareceria por baixo da borda translúcida, acima da grama.
  const mesh=new T.Group();mesh.name=p.free?'agro-soil-free':'agro-field';
  mesh.position.set(p.x+(p.width-1)/2,0,p.z+(p.depth-1)/2);
  root.add(mesh);views.set(p.id,{p,mesh,phase:null,crop:null,bin:null,layers:{},sown:[]});
 }
 function remove(id){
  const view=views.get(id);if(!view)return;
  discard(view.crop);for(const m of Object.values(view.layers))discard(m);
  view.mesh.removeFromParent();view.mesh.geometry?.dispose();views.delete(id);
 }
 return {root,waterChanged(){for(const view of views.values())wetColors(view);},terrainChanged(rects){
  for(const view of views.values()){
   const p=view.p;
   if(p.free&&rects.some(r=>r.x<=p.x+p.width&&r.x+r.width>=p.x&&r.z<=p.z+p.depth&&r.z+r.depth>=p.z)){
    updateSoil(view);crop(view,view.phase,true);
   }
  }
 },setDriving(id){driving=id;for(const v of views.values())if(v.bin)v.bin.visible=v.p.id!==driving&&v.p.stock>0;},sync(plots,clock=0){
  const next=new Map(plots.map(p=>[p.id,p]));
  for(const [id,{p}] of views){
   const n=next.get(id);
   if(!n||p.x!==n.x||p.z!==n.z||p.width!==n.width||p.depth!==n.depth||p.axis!==n.axis)remove(id);
  }
  for(const p of plots){
   if(!views.has(p.id))add(p);
   const view=views.get(p.id);view.p=p;
   const changed=view.cover!==p.cover;if(changed)updateSoil(view);else if(view.watered!==p.watered)wetColors(view);view.watered=p.watered;
   const phase=wheatStage(p,clock);
   if(view.layers.sown?.visible)view.layers.sown.material=material(['medium','full','ripening','ripe'].includes(phase)?'planted':'sown',p.free);
   crop(view,phase,changed);view.cover=p.cover;stock(view);
  }
 },dispose(){
  for(const id of views.keys())remove(id);
  for(const m of terrain.values()){m.map.dispose();m.dispose();}
  for(const g of forms.values())g.dispose();tile?.dispose();for(const g of soilTiles.values())g.dispose();plantMaterial?.dispose();
  binGeometry?.dispose();binMaterial?.dispose();fillMaterial?.dispose();root.removeFromParent();
 }};
}
