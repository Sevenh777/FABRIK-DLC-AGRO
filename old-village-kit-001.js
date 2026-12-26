// Ferramentas de modelagem do povoado: uma textura única (madeira, reboco, pedra e tecido),
// um montador de peças com cor por vértice e as marcas de garras.
import * as T from 'three';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';

export const PI=Math.PI;
const M=(k,...c)=>({k,c});
export const STONE=M(2,0xa09f97,0x8c8c86,0xb0ab9f,0x97948a,0x858880),BRICK=M(2,0xa65f43,0x95533b,0xb56c4c,0x8b4d38),MORTAR=M(2,0x8d8272),
 PLASTER=M(1,0xe6dcc3),WOOD=M(0,0x80603f,0x8d6b48,0x725338,0x987550),OLDWOOD=M(0,0x8d8069,0x7e725d,0x9a8b70),DARK=M(0,0x513b29,0x463324),
 TILE=M(2,0xc46a45,0xd17a50,0xb25b3a,0xc97248,0xa8583b),MOSSY=M(2,0x9a6a48,0x7f7a48,0x8b6544,0x74783f,0xa0714d),
 IRON=M(3,0x4b4a47,0x3f3f3d),RUST=M(3,0x7a4b30,0x68412b),CLOTH=M(3,0xb9ab8c),LINEN=M(3,0xd9cfb6),BLANKET=M(3,0x7b4a43),CLAY=M(3,0xa9623f),
 LEAF=M(3,0x5f7c38,0x6f8b41,0x506b31,0x7c9348),STRAW=M(3,0xc2a35a,0xb3934d,0xd0b56d),SOIL=M(2,0x7a583c,0x846345,0x6d4d34),GLASS=M(3,0xb4c8c0),WAX=M(3,0xe2d8b4);
export function dice(seed){let s=seed>>>0;return ()=>{s=s+0x6D2B79F5>>>0;let t=Math.imul(s^s>>>15,1|s);t^=t+Math.imul(t^t>>>7,61|t);return ((t^t>>>14)>>>0)/4294967296;};}

// Quatro colunas lado a lado; cada uma se repete na vertical.
export function villageTexture(){
 const C=128,W=C*4,H=256,px=new Uint8Array(W*H*4),r=dice(9),table=Float32Array.from({length:4096},r);
 const mix=(a,b,t)=>a+(b-a)*t,soft=t=>t*t*(3-2*t);
 function noise(x,y,nx,ny,o){ // ruído que emenda nas bordas; x,y de 0 a 1
  x*=nx;y*=ny;const i=Math.floor(x),j=Math.floor(y),u=soft(x-i),v=soft(y-j),q=(a,b)=>table[((a%nx)*37+(b%ny)*131+o*517)&4095];
  return mix(mix(q(i,j),q(i+1,j),u),mix(q(i,j+1),q(i+1,j+1),u),v);
 }
 const cracks=[[.12,.0],[.61,.4],[.83,.75]];
 const knots=[[.32,.28],[.7,.77]];
 const paint=[
  (x,y,g)=>{ // veios longos, rachaduras finas e nós
   let bend=.05*(noise(x,y,3,3,1)-.5),k=0;for(const [a,b] of knots){const d=Math.hypot((x-a)*5,(y-b)*11);k+=Math.exp(-d*d*3);bend+=.05*Math.exp(-d*d)*Math.sign(x-a);}
   const line=noise(x+bend+1,y,34,3,2),wide=noise(x+bend+1,y,9,2,3),gap=noise(x+bend+1,y,24,5,4);
   return 238-52*line*line-34*wide-(gap>.83?70*(gap-.83)/.17:0)-46*k+7*g;
  },
  (x,y,g)=>{ // reboco manchado, com escorridos e trincas
   const a=noise(x,y,4,4,5),b=noise(x,y,11,11,6),run=noise(x,y,26,2,7);let v=247-34*a*a-18*b-15*run*run;
   for(const [o,p] of cracks){const c=o+.07*(noise(p,y,1,13,8)-.5)+.05*(noise(p,y,1,31,9)-.5),d=Math.abs(x-c)*C,s=noise(o,y,1,5,10);if(s>.63&&d<1.15)v-=52*(1.15-d);}
   return v+6*g;
  },
  (x,y,g)=>{const a=noise(x,y,5,9,11),b=noise(x,y,18,34,12),p=noise(x,y,40,70,13);return 250-48*a-30*b-(p>.84?26:0)+13*g;},
  (x,y,g,i,j)=>236-((i%4===0)||(j%4===0)?13:0)-24*noise(x,y,5,9,14)+6*g
 ];
 for(let j=0;j<H;j++)for(let k=0;k<4;k++)for(let i=0;i<C;i++){
  const v=Math.max(60,Math.min(255,paint[k](i/C,j/H,r()*2-1,i,j))),o=(j*W+k*C+i)*4;px[o]=v;px[o+1]=v-(k<2?2:0);px[o+2]=v-(k<2?6:0);px[o+3]=255;
 }
 const t=new T.DataTexture(px,W,H,T.RGBAFormat);t.colorSpace=T.SRGBColorSpace;t.wrapT=T.RepeatWrapping;t.magFilter=T.LinearFilter;t.minFilter=T.LinearMipmapLinearFilter;t.generateMipmaps=true;t.anisotropy=4;t.needsUpdate=true;return t;
}
const WIDE=[.42,1.6,.8,.7],TALL=[1.5,1.6,.9,.8];

export function builder(seed){
 const rnd=dice(seed),list=[],c=new T.Color(),damp=new T.Color(0x7c8063),up=new T.Vector3(0,1,0);let frame=new T.Matrix4();
 const one=new T.Vector3(1,1,1),mat=(x,y,z,rx=0,ry=0,rz=0)=>new T.Matrix4().compose(new T.Vector3(x,y,z),new T.Quaternion().setFromEuler(new T.Euler(rx,ry,rz)),one);
 // Projeta a textura pela face, com o veio no sentido do comprimento da peça.
 function skin(g,k,fix){
  if(g.index){const h=g.toNonIndexed();g.dispose();g=h;}
  g.computeBoundingBox();const p=g.attributes.position,b=g.boundingBox,lo=b.min.toArray(),hi=b.max.toArray(),n=p.count,uv=new Float32Array(n*2),v=[0,1,2].map(()=>new T.Vector3()),A=new T.Vector3(),B=new T.Vector3(),o=rnd(),s=rnd();
  for(let i=0;i<n;i+=3){
   for(let q=0;q<3;q++)v[q].fromBufferAttribute(p,i+q);
   A.subVectors(v[1],v[0]).cross(B.subVectors(v[2],v[0]));const a=[Math.abs(A.x),Math.abs(A.y),Math.abs(A.z)],d=a.indexOf(Math.max(...a)),e=[0,1,2].filter(q=>q!==d);
   if(fix){if(e[1]!==1)e.reverse();}else if(hi[e[0]]-lo[e[0]]>hi[e[1]]-lo[e[1]])e.reverse();
   const [x,y]=e,len=hi[x]-lo[x]||1,w=Math.min(1,len/WIDE[k]);
   for(let q=0;q<3;q++){const f=(v[q].getComponent(x)-lo[x])/len,u=fix?fix.u+f*w:(1-w)*s+f*w;uv[(i+q)*2]=(k+.012+Math.min(1,u)*.976)/4;uv[(i+q)*2+1]=v[q].getComponent(y)/TALL[k]+(fix?0:o);}
  }
  g.setAttribute('uv',new T.BufferAttribute(uv,2));g.userData.skin=true;return g;
 }
 function add(g,color,shade=.93+rnd()*.17,fix){
  const k=color.k??3,hex=color.c?color.c[Math.floor(rnd()*color.c.length)]:color;
  if(!g.userData.skin)g=skin(g,k,fix);
  g.applyMatrix4(frame);g.computeVertexNormals();c.setHex(hex).multiplyScalar(shade*1.08);
  const p=g.attributes.position,a=new Float32Array(p.count*3),t=new T.Color();
  // Umidade e terra sobem do chão: a base das peças fica mais escura e esverdeada.
  for(let i=0;i<p.count;i++){const w=k>2?0:.42*Math.max(0,1-Math.max(0,p.getY(i))/.55);t.copy(c);t.r*=1-w*(1-damp.r*1.6);t.g*=1-w*(1-damp.g*1.75);t.b*=1-w*(1-damp.b*1.5);t.toArray(a,i*3);}
  g.setAttribute('color',new T.BufferAttribute(a,3));g.userData={};g.boundingBox=null;list.push(g);
 }
 const put=(g,color,x,y,z,rx,ry,rz,shade,fix)=>add(skin(g,color.k??3,fix).applyMatrix4(mat(x,y,z,rx,ry,rz)),color,shade);
 const box=(w,h,d,x,y,z,color,rx=0,ry=0,rz=0,shade,fix)=>put(new T.BoxGeometry(w,h,d),color,x,y,z,rx,ry,rz,shade,fix);
 // Bloco com o topo menor: telha, almofada, pedra gasta.
 function wedge(w,h,d,x,y,z,color,tx=.8,tz=.8,rx=0,ry=0,rz=0,shade){
  const g=new T.BoxGeometry(w,h,d),p=g.attributes.position;for(let i=0;i<p.count;i++)if(p.getY(i)>0){p.setX(i,p.getX(i)*tx);p.setZ(i,p.getZ(i)*tz);}
  put(g,color,x,y,z,rx,ry,rz,shade);
 }
 function rod(a,b,g,color){const A=new T.Vector3(...a),d=new T.Vector3(...b).sub(A);add(skin(g(d.length()),color.k??3).applyQuaternion(new T.Quaternion().setFromUnitVectors(up,d.clone().normalize())).translate(A.x+d.x/2,A.y+d.y/2,A.z+d.z/2),color);}
 const beam=(a,b,w,h,color)=>rod(a,b,l=>new T.BoxGeometry(w,l,h),color),pole=(a,b,r,color,n=6,r2=r)=>rod(a,b,l=>new T.CylinderGeometry(r2,r,l,n),color);
 const cyl=(r1,r2,h,n,x,y,z,color,rx=0,rz=0)=>put(new T.CylinderGeometry(r1,r2,h,n),color,x,y,z,rx,0,rz);
 const ring=(r,t,x,y,z,color,rx=0,ry=0,rz=0,arc=2*PI,n=14)=>put(new T.TorusGeometry(r,t,4,n,arc),color,x,y,z,rx,ry,rz);
 const lathe=(profile,n,x,y,z,color,rx=0,rz=0)=>put(new T.LatheGeometry(profile.map(q=>new T.Vector2(q[0],q[1])),n),color,x,y,z,rx,0,rz);
 function blob(r,x,y,z,color,flat=.75){const g=new T.IcosahedronGeometry(r,0);g.rotateY(rnd()*6).scale(1+rnd()*.3,flat,1+rnd()*.25);put(g,color,x,y,z);}
 function tuft(x,z,h,color=LEAF,n=5,y=0){
  for(let i=0;i<n;i++){const a=rnd()*6.28,l=h*(.6+rnd()*.6),g=new T.ConeGeometry(.032,l,3,1,true);g.translate(0,l/2,0).rotateZ((rnd()-.5)*.9).rotateY(a).translate(x+Math.cos(a)*.06,y,z+Math.sin(a)*.06);add(g,color);}
 }
 function twigs(x,z,s=1){
  for(let i=0;i<6;i++){const a=i*1.05+rnd(),r=.3+rnd()*.25,t=[x+Math.cos(a)*r*s,(.3+rnd()*.4)*s,z+Math.sin(a)*r*s];
   pole([x,0,z],t,.020,DARK,4,.012);for(const q of [-1,1])pole(t,[t[0]+(rnd()-.5)*.3*s+q*.05,t[1]+.2*s,t[2]+(rnd()-.5)*.3*s],.012,DARK,3,.004);}
 }
 // Hera: folhas pequenas em três dimensões subindo pela parede.
 function ivy(x,y,z,nx,nz,h,w=.35){
  const g=[];for(let i=0;i<Math.round(h*26);i++){const t=rnd(),u=(rnd()-.5)*w*(1.15-t),s=.035+rnd()*.035,px=x+(nz?u:0)+nx*(.01+rnd()*.035),pz=z+(nx?u:0)+nz*(.01+rnd()*.035);g.push([px,y+t*h,pz,s]);}
  for(const [a,b,d,s] of g){const f=new T.ConeGeometry(s,s*1.9,3,1,true);f.scale(1,1,.4).rotateX(PI+(rnd()-.5)*.8).rotateY((nx?PI/2:0)+(rnd()-.5)*1.2).translate(a,b,d);add(f,LEAF);}
 }
 function within(x,y,z,ry,make,rx=0,rz=0){const old=frame;frame=old.clone().multiply(mat(x,y,z,rx,ry,rz));make();frame=old;}
 const mesh=(material,name)=>{if(!list.length)return null;const g=mergeGeometries(list);for(const v of list)v.dispose();list.length=0;const o=new T.Mesh(g,material);o.name=name;return o;};

 // Marcas de garras em baixo-relevo: quatro sulcos curvos, abertos em cima e finos embaixo.
 // Desenhadas no plano XY da peça atual, com a frente para +z.
 function claws(x,y,z,size=1,lean=-.32,bare=0xd9b27c){
  const steps=11,strip=(line,wide,dz,color,shade,rough)=>{
   const pos=[],edge=[];for(let i=0;i<=steps;i++){const t=i/steps,[px,py]=line(t),w=wide*Math.pow(Math.sin(PI*Math.min(1,.10+t*.90)),.62)*(1.12-t*.55);edge.push([px-w*(1+rough*(rnd()-.5)),px+w*(1+rough*(rnd()-.5)),py]);}
   for(let i=0;i<steps;i++){const [a,b,p]=edge[i],[d,e,q]=edge[i+1];pos.push(a,p,dz,d,q,dz,e,q,dz,a,p,dz,e,q,dz,b,p,dz);}
   const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));add(skin(g,3).translate(x,y,z),{k:3,c:[color]},shade);
  };
  for(let i=0;i<4;i++){
   const long=[.78,1,.94,.70][i]*size*.86,ox=(i-1.5)*.115*size,top=[.33,.45,.42,.27][i]*size,bow=.07*size,line=t=>[ox*(1-.30*t)+Math.sin(lean)*t*long+Math.sin(t*PI)*bow,top-t*long*Math.cos(lean)];
   strip(line,.034*size,.003,bare,1.02,.75);strip(line,.0225*size,.006,0x5b3a22,1,.45);strip(line,.0125*size,.009,0x120b07,1,.3);
   // Lascas levantadas nas beiradas do sulco.
   for(let k=0;k<4;k++){const t=.2+rnd()*.72,[px,py]=line(t),s=rnd()<.5?-1:1;pole([x+px+s*.022*size,y+py,z+.002],[x+px+s*(.035+rnd()*.03)*size,y+py-(.05+rnd()*.05)*size,z+.012+rnd()*.028],.007*size,{k:0,c:[bare]},3,.001);}
  }
 }
 return {rnd,add,box,wedge,beam,pole,cyl,ring,lathe,blob,tuft,twigs,ivy,within,claws,mesh};
}

// Textos pintados nas peças. A fonte vem do agro.css; o desenho é refeito quando ela termina de carregar.
export function textFace(w,h,W,H,font,paint,transparent=true){
 if(typeof document==='undefined'||typeof document.createElement!=='function')return null;
 const canvas=document.createElement('canvas');canvas.width=W;canvas.height=H;const g=canvas.getContext?.('2d');if(!g)return null;
 const map=new T.CanvasTexture(canvas),draw=()=>{g.clearRect(0,0,W,H);paint(g,W,H);map.needsUpdate=true;};map.colorSpace=T.SRGBColorSpace;map.anisotropy=8;
 draw();document.fonts?.load?.((font==='Povoado Lápide'?'700 ':'')+'40px "'+font+'"','NÃO 1957').then(draw,()=>{});
 return new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshStandardMaterial({map,transparent,roughness:1,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2}));
}
