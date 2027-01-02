// Postes com lanterna: base, poste, travessa, cordas e lanterna com pivôs próprios; a luz é desenhada, sem luz nova na cena.
import * as T from 'three';
import {marker} from './modelos/marco-lanterna.js?v=001';
import {POST} from './lantern-post-001.js?v=001';

const M=1/1.86,PI=Math.PI,clamp=(n,a=0,b=1)=>Math.max(a,Math.min(b,n)),ease=n=>{const t=clamp(n);return t*t*(3-2*t);};
const bytes=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0)),FAR=46,AMBER=0xffa64a;
// Lanterna caída: posição e giro em relação à base.
const DROP=new T.Vector3(.66*M,0.0765,.20*M),LAID=new T.Euler(-.25,.3,-1.45);
const solids={};
function solid(name){
 if(solids[name])return solids[name];
 const [,p,c]=marker[name],raw=new Int16Array(bytes(p).buffer),rgb=bytes(c),pos=new Float32Array(raw.length),col=new Float32Array(rgb.length),t=new T.Color(),g=new T.BufferGeometry();
 for(let i=0;i<raw.length;i++)pos[i]=raw[i]/30000;
 for(let i=0;i<rgb.length;i+=3)t.setRGB(rgb[i]/255,rgb[i+1]/255,rgb[i+2]/255,T.SRGBColorSpace).toArray(col,i);
 g.setAttribute('position',new T.BufferAttribute(pos,3));g.setAttribute('color',new T.BufferAttribute(col,3));g.computeVertexNormals();return solids[name]=g;
}
function glowMap(){
 const n=64,d=new Uint8Array(n*n*4);
 for(let y=0;y<n;y++)for(let x=0;x<n;x++){const r=Math.hypot(x-31.5,y-31.5)/31.5,k=Math.max(0,1-r),i=(y*n+x)*4;d[i]=d[i+1]=d[i+2]=Math.round(255*k*k*(.55+.45*k));d[i+3]=255;}
 const m=new T.DataTexture(d,n,n,T.RGBAFormat);m.magFilter=m.minFilter=T.LinearFilter;m.needsUpdate=true;return m;
}
export function createPostView(scene,ground){
 const map=glowMap(),views=[],q0=new T.Quaternion().setFromEuler(LAID),q1=new T.Quaternion(),v=new T.Vector3(),hangAt=new T.Vector3();let time=0;
 function add(post){
  const root=new T.Group();root.name='Poste com lanterna';root.position.set(post.x,ground(post.x,post.z),post.z);root.rotation.y=[.5,1.9,-.35][post.n]??0;scene.add(root);
  const lamp={value:new T.Vector3()},warm={value:0};
  // A chama clareia o próprio poste: a luz entra na cor do material, com alcance curto.
  const mat=new T.MeshStandardMaterial({vertexColors:true,color:new T.Color(1.4,1.38,1.34),roughness:.92});mat.customProgramCacheKey=()=>'poste-lanterna';
  mat.onBeforeCompile=s=>{
   s.uniforms.lampAt=lamp;s.uniforms.lampWarm=warm;
   s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 vLampPos;').replace('#include <begin_vertex>','#include <begin_vertex>\nvLampPos=(modelMatrix*vec4(transformed,1.)).xyz;');
   s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nvarying vec3 vLampPos;uniform vec3 lampAt;uniform float lampWarm;').replace('#include <emissivemap_fragment>','#include <emissivemap_fragment>\nfloat lampD=distance(vLampPos,lampAt);totalEmissiveRadiance+=diffuseColor.rgb*vec3(1.,.56,.20)*lampWarm/(1.+lampD*lampD*9.);');
  };
  const glass=new T.MeshStandardMaterial({vertexColors:true,roughness:.25,transparent:true,opacity:.42,depthWrite:false}),shard=new T.MeshStandardMaterial({vertexColors:true,roughness:.2,transparent:true,opacity:.6,side:T.DoubleSide}),fire=new T.MeshBasicMaterial({vertexColors:true,fog:false});
  const piece=(name,parent,label,m=mat)=>{const g=new T.Group(),o=new T.Mesh(solid(name),m);g.name=o.name=label;g.position.fromArray(marker[name][0]);g.add(o);parent.add(g);return g;};
  piece('Base',root,'Base de pedras');const shards=piece('Shards',root,'Cacos',shard),low=piece('Low',root,'Poste'),top=piece('Top',low,'Travessa');top.position.sub(low.position);
  const child=(name,parent,label,m)=>{const g=piece(name,parent,label,m);g.position.set(0,0,0);return g;};
  const torn=child('Torn',top,'Corda partida'),loop=child('Loop',top,'Corda nova'),knot=child('Knot',low,'Remendo');
  const lantern=new T.Group();lantern.name='Lanterna';root.add(lantern);child('Lantern',lantern,'Corpo da lanterna');
  const whole=child('Glass',lantern,'Vidro',glass),broken=child('Cracked',lantern,'Vidro partido',shard),flame=child('Flame',lantern,'Chama',fire);
  const additive={map,blending:T.AdditiveBlending,transparent:true,depthWrite:false,fog:false,toneMapped:false};
  const halo=new T.Sprite(new T.SpriteMaterial({...additive,color:AMBER,opacity:0}));halo.name='Halo';halo.position.y=marker.flame;lantern.add(halo);
  // Poça de luz no chão, acompanhando o relevo.
  const pool=new T.Mesh(new T.PlaneGeometry(5.2,5.2,10,10).rotateX(-PI/2),new T.MeshBasicMaterial({...additive,color:AMBER,opacity:0,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-4}));pool.name='Luz no chão';pool.userData.noShadow=true;
  {const a=pool.geometry.attributes.position;for(let i=0;i<a.count;i++)a.setY(i,ground(post.x+a.getX(i),post.z+a.getZ(i))+.035);}
  pool.position.set(post.x,0,post.z);scene.add(pool);
  for(const o of [halo,pool])o.renderOrder=3;
  const self={post,root,pool,lantern,low,top,flame,p:post.step,burn:0,setWarm(n){warm.value=n;v.set(0,marker.flame,0);lantern.updateWorldMatrix(true,false);lamp.value.copy(lantern.localToWorld(v));}};
  // p: 0 quebrado → 1 em pé → 2 amarrado → 3 lanterna pendurada → 4 aceso.
  self.pose=()=>{
   const p=self.p,up=p<1?1-Math.pow(1-clamp(p),3)*Math.cos(clamp(p)*7):1,tie=ease(p-1),lift=clamp(p-2),burn=clamp(p-3);
   low.rotation.z=-.17*(1-up);top.rotation.set(.05*(1-up),0,-.20*(1-up));
   knot.visible=p>1.02;knot.scale.set(1+.5*(1-tie),Math.max(.05,tie),1+.5*(1-tie));
   torn.visible=p<1.5;loop.visible=p>=1.5;loop.scale.setScalar(.6+.4*ease((p-1.5)*2));loop.position.set(marker.hang[0]*.4*(1-ease((p-1.5)*2)),(.085*.4)*(1-ease((p-1.5)*2)),0);
   shards.visible=p<2.2;broken.visible=p<2.35;whole.visible=!broken.visible;flame.visible=p>3.05;
   root.updateWorldMatrix(true,false);low.updateWorldMatrix(false,true);
   hangAt.fromArray(marker.hang);top.localToWorld(hangAt);root.worldToLocal(hangAt);
   const k=ease(lift),sway=k*.045*Math.sin(time*1.25+post.n*2)+(lift>0&&lift<1?.16*Math.sin(lift*14)*k:0)+.22*Math.exp(-self.settle*1.5)*Math.sin(self.settle*6);
   lantern.position.lerpVectors(DROP,hangAt,k);lantern.position.y+=Math.sin(k*PI)*.07;lantern.position.z+=Math.sin(k*PI)*.16;
   q1.setFromEuler(new T.Euler(k*.025*Math.sin(time*.9+post.n),0,sway));lantern.quaternion.slerpQuaternions(q0,q1,k);
   self.burn=burn;
  };
  self.settle=9;self.pose();views.push(self);return self;
 }
 return {
  views,add,
  show(v){for(const s of views)s.root.visible=s.pool.visible=v;},
  arm:post=>{const s=views.find(s=>s.post===post),r=s?.root.rotation.y??0;return {x:Math.cos(r),z:-Math.sin(r)};},
  busy:post=>views.some(s=>s.post===post&&s.p<post.step-.001),
  update(dt,night,camera){
   time+=dt;
   for(const s of views){
    const d=Math.hypot(camera.position.x-s.post.x,camera.position.z-s.post.z),moving=s.p<s.post.step;
    if(moving){const before=s.p;s.p=Math.min(s.post.step,s.p+dt/POST.time[Math.min(3,Math.floor(s.p+1e-6))]);if(before<3&&s.p>=3)s.settle=0;}
    s.settle+=dt;
    // Longe, o poste some da conta; de noite a luz continua à vista.
    const close=d<FAR;for(const o of s.root.children)if(o!==s.lantern&&o.name!=='Cacos')o.visible=close;
    for(const o of s.lantern.children)if(o.name==='Corpo da lanterna')o.visible=close;
    if(moving||close&&s.p>2||s.fresh!==true){s.pose();s.fresh=true;}
    const flick=1+.05*Math.sin(time*9.1+s.post.n)+.04*Math.sin(time*14.3+s.post.n*3),on=s.burn*flick;
    s.flame.scale.set(1,on*(1+.10*Math.sin(time*11+s.post.n)),1);
    const m=s.lantern.getObjectByName('Halo'),far=clamp(d/40);m.material.opacity=on*(.16+(.30+.44*clamp(d/9))*night);m.scale.setScalar((.34+.62*night)*(1+1.1*far));m.visible=on>.01;
    s.pool.material.opacity=on*(.17+.25*clamp(d/12))*ease((night-.15)/.6);s.pool.visible=s.pool.material.opacity>.005&&d<FAR*1.5;
    s.setWarm(on*(.12+(.45+.55*clamp(d/8))*night));
   }
  }
 };
}
