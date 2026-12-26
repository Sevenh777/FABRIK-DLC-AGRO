// Modelo 3D das ruínas do povoado. Cada construção vira até duas malhas com cor por vértice:
// a estrutura e os detalhes pequenos, que só aparecem de perto.
import * as T from 'three';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';
import {BUILDINGS,DOOR,WALL,WELL,FIELDS,FENCES,PATHS,TRAIL,wallRuns} from './old-village-001.js?v=001';

const PI=Math.PI,STONE=[0x8d8f8a,0x7c7f7b,0x9b9a92,0x85837a],PLASTER=[0xd6cbb0,0xcdc0a3,0xc4b99e,0xdad1ba],
 OLD=[0x9f9d92,0xaaa698,0x94958c],WOOD=[0x6f5138,0x7d5c3f,0x5e452f,0x856647],DARK=0x3b2b1e,
 TILE=[0xb8623c,0xc46f45,0xa85535,0xbd6a41],MOSSY=[0x6f7a43,0x7d6b45,0x66713e,0x86724b,0x5d6a3a],
 LEAF=[0x5f7c38,0x6f8b41,0x506b31,0x7c9348],STRAW=[0xc2a35a,0xb3934d,0xd0b56d],SOIL=[0x6b4c33,0x74543a,0x5f432d];
function dice(seed){let s=seed>>>0;return ()=>{s=s+0x6D2B79F5>>>0;let t=Math.imul(s^s>>>15,1|s);t^=t+Math.imul(t^t>>>7,61|t);return ((t^t>>>14)>>>0)/4294967296;};}

function builder(seed){
 const rnd=dice(seed),list=[],c=new T.Color(),m=new T.Matrix4(),q=new T.Quaternion(),e=new T.Euler(),up=new T.Vector3(0,1,0);
 const pick=a=>Array.isArray(a)?a[Math.floor(rnd()*a.length)]:a;
 function add(g,color,shade=.9+rnd()*.2){
  if(g.index){const h=g.toNonIndexed();g.dispose();g=h;}
  g.deleteAttribute('uv');g.computeVertexNormals();
  c.setHex(pick(color)).multiplyScalar(shade);const n=g.attributes.position.count,a=new Float32Array(n*3);
  for(let i=0;i<n;i++)c.toArray(a,i*3);
  g.setAttribute('color',new T.BufferAttribute(a,3));list.push(g);
 }
 const place=(g,x,y,z,rx=0,ry=0,rz=0)=>g.applyMatrix4(m.compose(new T.Vector3(x,y,z),q.setFromEuler(e.set(rx,ry,rz)),new T.Vector3(1,1,1)));
 const box=(w,h,d,x,y,z,color,rx=0,ry=0,rz=0,shade)=>add(place(new T.BoxGeometry(w,h,d),x,y,z,rx,ry,rz),color,shade);
 function beam(a,b,w,h,color){
  const A=new T.Vector3(...a),B=new T.Vector3(...b),d=B.clone().sub(A),len=d.length();
  const g=new T.BoxGeometry(w,len,h).applyQuaternion(new T.Quaternion().setFromUnitVectors(up,d.normalize()));
  g.translate((a[0]+b[0])/2,(a[1]+b[1])/2,(a[2]+b[2])/2);add(g,color);
 }
 const cyl=(r1,r2,h,n,x,y,z,color,rx=0,rz=0)=>add(place(new T.CylinderGeometry(r1,r2,h,n),x,y,z,rx,0,rz),color);
 function blob(r,x,y,z,color,flat=.75){
  const g=new T.IcosahedronGeometry(r,0);g.rotateY(rnd()*6).scale(1+rnd()*.3,flat,1+rnd()*.25).translate(x,y,z);add(g,color);
 }
 function tuft(x,z,h,color=LEAF,n=4,y=0){
  for(let i=0;i<n;i++){const a=rnd()*6.28,l=h*(.6+rnd()*.6);
   const g=new T.ConeGeometry(.035,l,3);g.translate(0,l/2,0).rotateZ((rnd()-.5)*.8).rotateY(a).translate(x+Math.cos(a)*.06,y,z+Math.sin(a)*.06);add(g,color);}
 }
 function twigs(x,z,s=1){
  for(let i=0;i<6;i++){const a=i*1.05+rnd(),r=.3+rnd()*.25,t=[x+Math.cos(a)*r*s,(.3+rnd()*.4)*s,z+Math.sin(a)*r*s];
   beam([x,.0,z],t,.035,.035,0x5b4633);beam(t,[t[0]+(rnd()-.5)*.3*s,t[1]+.2*s,t[2]+(rnd()-.5)*.3*s],.022,.022,0x67503a);}
 }
 const mesh=(material,name)=>{if(!list.length)return null;const g=mergeGeometries(list);for(const v of list)v.dispose();list.length=0;const o=new T.Mesh(g,material);o.name=name;return o;};
 return {rnd,pick,add,box,beam,cyl,blob,tuft,twigs,mesh};
}
// Três riscos paralelos. n = direção para fora da parede.
function claws(B,x,y,z,[nx,nz]){
 for(let i=-1;i<=1;i++){
  const u=i*.085,ry=nx?PI/2:0,tilt=.20+i*.05;
  B.box(.030,.46-Math.abs(i)*.07,.018,x+(nx?0:u),y+i*.02,z+(nx?u:0),0x1d1510,0,ry,nx?-tilt:tilt,1);
 }
}
const OUT={n:[0,-1],s:[0,1],w:[-1,0],e:[1,0]};

function walls(B,F,b){
 const {rnd,box}=B,step=.40,ruin=b.kind==='ruin',x0=b.x-b.w/2,x1=b.x+b.w/2,z0=b.z-b.d/2,z1=b.z+b.d/2;
 const corner=b.peak&&{nw:[x0,z0],ne:[x1,z0],sw:[x0,z1],se:[x1,z1]}[b.peak];
 const others=[[x0,z0],[x1,z0],[x0,z1],[x1,z1]].filter(c=>!corner||c[0]!==corner[0]||c[1]!==corner[1]);
 function height(x,z){
  if(!ruin)return b.h;
  const d=Math.hypot(x-corner[0],z-corner[1]),e=Math.min(...others.map(c=>Math.hypot(x-c[0],z-c[1])));
  const h=Math.max(b.h+.42-d*.62,1.12-e*.62,.44)+(rnd()-.5)*.26;
  return Math.max(.38,Math.round(h/.21)*.21);
 }
 for(const r of wallRuns(b)){
  const n=Math.max(1,Math.round((r.b-r.a)/step)),w=(r.b-r.a)/n,[ox,oz]=OUT[r.side];
  const holes=(b.windows??[]).filter(q=>q[0]===r.side).map(q=>q[1]);
  const put=(t,off,y,len,h,d,color,shade)=>r.along?box(len,h,d,t,y,r.line+off,color,0,0,0,shade):box(d,h,len,r.line+off,y,t,color,0,0,0,shade);
  for(let i=0;i<n;i++){
   const t=r.a+w*(i+.5),x=r.along?t:r.line,z=r.along?r.line:t,h=height(x,z),win=holes.some(q=>Math.abs(q-t)<.34);
   // Base de pedra saliente e corpo rebocado; onde o reboco caiu, aparece a pedra.
   put(t,0,.12,w+.012,.30,WALL+.09,STONE);
   const bare=ruin?rnd()<.55:rnd()<.16,color=bare?OLD:PLASTER,thick=WALL-(bare?.035:0)+rnd()*.012;
   if(win){put(t,0,.55,w+.004,.60,thick,color);if(h>1.55)put(t,0,(1.5+h)/2,w+.004,h-1.5,thick,color);}
   else put(t,0,.2+(h-.2)/2,w+.004,h-.2,thick,color);
   if(!win)for(let k=0;k<(ruin?2:1);k++)if(rnd()<.55&&h>.7){const y=.4+rnd()*(h-.65);put(t+(rnd()-.5)*w*.4,(rnd()<.7?1:-1)*(ox+oz)*.02,y,.17+rnd()*.13,.12+rnd()*.05,WALL+.03,STONE);}
   if(ruin&&rnd()<.7)put(t+(rnd()-.5)*.1,0,h+.045,w*(.45+rnd()*.35),.13,WALL*.86,STONE);
   if(rnd()<(ruin?.34:.2)){const y=rnd()*h*.7,s=(ox+oz)*(WALL/2+.03);for(let k=0;k<3;k++)F.blob(.09+rnd()*.07,x+(r.along?(rnd()-.5)*.3:s),.12+y+k*.12,z+(r.along?s:(rnd()-.5)*.3),LEAF,.7);}
  }
  for(const q of holes){
   for(const d of [-.36,.36])put(q+d,0,1.17,.07,.74,WALL+.07,WOOD);
   for(const y of [.84,1.52])put(q,0,y,.80,.08,WALL+.09,WOOD);
   F.box(r.along?.05:.03,.66,r.along?.03:.05,r.along?q:r.line,1.17,r.along?r.line:q,WOOD,0,0,.06);
  }
 }
 // Batente da porta: inteiro nas casas, só os tocos nas ruínas.
 const [ox,oz]=OUT[b.side],line={n:z0,s:z1,w:x0,e:x1}[b.side],ns=!!oz;
 const post=(d,h)=>ns?box(.10,h,WALL+.10,b.at+d,h/2,line,WOOD):box(WALL+.10,h,.10,line,h/2,b.at+d,WOOD);
 post(-DOOR/2,ruin?.95:1.62);post(DOOR/2,ruin?.52:1.62);
 if(!ruin){ns?box(DOOR+.2,.13,WALL+.12,b.at,1.66,line,WOOD):box(WALL+.12,.13,DOOR+.2,line,1.66,b.at,WOOD);
  ns?box(DOOR,b.h-1.72,WALL-.02,b.at,(b.h+1.72)/2,line,PLASTER):box(WALL-.02,b.h-1.72,DOOR,line,(b.h+1.72)/2,b.at,PLASTER);}
 ns?box(DOOR,.036,WALL+.34,b.at,.018,line,STONE):box(WALL+.34,.036,DOOR,line,.018,b.at,STONE);
 for(let k=0;k<2;k++)ns?box(DOOR+.35-k*.2,.055,.26,b.at,.028+k*.03,line+oz*(.42-k*.16),STONE):box(.26,.055,DOOR+.35-k*.2,line+ox*(.42-k*.16),.028+k*.03,b.at,STONE);
 if(b.claws){
  const off=WALL/2+.052,at=b.at+DOOR/2+(ruin?-DOOR-.24:.25),y=ruin?.92:1.12;
  // Madeira de reforço ao lado da porta, onde as garras ficaram.
  ns?box(.34,.72,.05,at,y,line+oz*(WALL/2+.022),WOOD):box(.05,.72,.34,line+ox*(WALL/2+.022),y,at,WOOD);
  claws(B,ns?at:line+ox*off,y,ns?line+oz*off:at,[ox,oz]);
 }
}
function gable(B,b,along,rise,color){
 // Empena triangular em degraus, como a alvenaria foi assentada.
 const half=(along==='x'?b.d:b.w)/2+.02,rows=7,lines=along==='x'?[b.x-b.w/2,b.x+b.w/2]:[b.z-b.d/2,b.z+b.d/2];
 for(const line of lines)for(let i=0;i<rows;i++){
  const w=2*half*(1-(i+.55)/rows),h=rise/rows,y=b.h+h*(i+.5);
  along==='x'?B.box(WALL-.03,h+.004,w,line,y,b.z,color):B.box(w,h+.004,WALL-.03,b.x,y,line,color);
 }
}
// Telhado de duas águas com cumeeira em X; hole(s,i,j) diz onde as telhas caíram.
function roof(B,b,rise,colors,hole,axis='x'){
 const over=.26,half=(axis==='x'?b.d:b.w)/2+over,long=(axis==='x'?b.w:b.d)+over*2,p=rise/((axis==='x'?b.d:b.w)/2),pitch=Math.atan(p),slope=half/Math.cos(pitch),top=b.h+rise+.05;
 const at=(u,v,s,h)=>{const y=top-v*Math.sin(pitch)+h*Math.cos(pitch),w=s*(v*Math.cos(pitch)+h*Math.sin(pitch));return axis==='x'?[b.x+u,y,b.z+w]:[b.x+w,y,b.z+u];};
 const seg=(u,s,v0,v1,w,h,color,o=0)=>{const a=at(u,v0,s,o),c=at(u,v1,s,o);B.beam(a,c,w,h,color);};
 for(const s of [-1,1]){
  for(let i=0;i<6;i++)seg(-long/2+.2+i*(long-.4)/5,s,0,slope-.04,.07,.09,DARK,-.05);
  for(let j=0;j<4;j++){const a=at(-long/2+.12,slope*(j+.5)/4,s,.0),c=at(long/2-.12,slope*(j+.5)/4,s,.0);if(B.rnd()<.85)B.beam(a,c,.05,.05,WOOD);}
  const cols=Math.round(long/.34),rows=6,cw=long/cols,rl=slope/rows;
  for(let j=0;j<rows;j++)for(let i=0;i<cols;i++){
   if(hole(s,(i+.5)/cols,(j+.5)/rows,B.rnd))continue;
   const u=-long/2+cw*(i+.5),[x,y,z]=at(u,rl*(j+.5),s,.055+(i%2)*.018+B.rnd()*.012),tilt=pitch*s+(B.rnd()-.5)*.05+s*.05;
   axis==='x'?B.box(cw-.012,.045,rl+.07,x,y,z,colors,tilt,0,(B.rnd()-.5)*.04):B.box(rl+.07,.045,cw-.012,x,y,z,colors,(B.rnd()-.5)*.04,0,-tilt);
  }
 }
 const a=at(-long/2,0,1,.0),c=at(long/2,0,1,.0);B.beam(a,c,.10,.10,DARK);
}
function barrel(B,x,z,s=1,lying=false){
 if(lying){B.cyl(.15*s,.15*s,.42*s,9,x,.15*s,z,WOOD,PI/2);for(const d of [-.12,.12])B.cyl(.158*s,.158*s,.035,9,x,.15*s,z+d*s,0x4b4a45,PI/2);return;}
 B.cyl(.15*s,.14*s,.22*s,9,x,.11*s,z,WOOD);B.cyl(.13*s,.15*s,.2*s,9,x,.32*s,z,WOOD);for(const y of [.1,.32])B.cyl(.160*s,.160*s,.03,9,x,y*s,z,0x4b4a45);
}
function crate(B,x,z,s,ry){
 B.box(s,s*.8,s,x,s*.4,z,WOOD,0,ry);
 for(const y of [.08,.72])B.box(s*1.05,s*.13,s*1.05,x,s*y,z,0x5a4230,0,ry);
}
function rubble(B,F,b){
 const {rnd}=B;
 B.box(b.w-.3,.03,b.d-.3,b.x,.018,b.z,0x6d6250,0,0,0,1);
 // A faixa da porta até o meio fica livre para entrar.
 const free=(x,z)=>{const [ox,oz]=OUT[b.side];return oz?Math.abs(x-b.at)<.5&&(z-b.z)*oz>-.2:Math.abs(z-b.at)<.5&&(x-b.x)*ox>-.2;};
 for(let i=0;i<20;i++){
  const x=b.x+(rnd()-.5)*(b.w-.9),z=b.z+(rnd()-.5)*(b.d-.9),l=.5+rnd()*.8;if(free(x,z))continue;
  B.box(l,.05,.10+rnd()*.06,x,.07+rnd()*.20,z,WOOD,(rnd()-.5)*.35,rnd()*PI,(rnd()-.5)*.5);
 }
 for(let i=0;i<14;i++){const x=b.x+(rnd()-.5)*(b.w+.9),z=b.z+(rnd()-.5)*(b.d+.9);if(!free(x,z))F.box(.14+rnd()*.16,.1+rnd()*.08,.13+rnd()*.12,x,.06,z,STONE,0,rnd()*3,rnd()*.3);}
}
function lantern(B,x,y,z,broken=false,ry=0){
 B.box(.17,.03,.17,x,y,z,0x33322e,0,ry);B.box(.19,.03,.19,x,y+.25,z,0x33322e,0,ry,broken?.18:0);
 for(const [a,b] of [[-1,-1],[1,-1],[-1,1],[1,1]])if(!broken||a+b<2)B.box(.018,.23,.018,x+a*.07,y+.125,z+b*.07,0x3e3c36);
 B.cyl(.03,.03,.07,6,x,y+.05,z,0xd3c8a6);B.cyl(.012,.05,.06,6,x,y+.29,z,0x33322e);
 if(broken)for(let i=0;i<5;i++)B.box(.05,.006,.035,x+(B.rnd()-.5)*.4,y-.012,z+(B.rnd()-.5)*.28,0xa9bcb8,0,B.rnd()*3);
}
// Sinal da capela: um círculo com três riscos.
function symbol(B,x,y,z){
 for(let i=0;i<12;i++){const a=i*PI/6;B.box(.115,.032,.03,x+Math.cos(a)*.21,y+Math.sin(a)*.21,z,0x4c463c,0,0,a+PI/2,1);}
 for(const i of [-1,0,1])B.box(.034,.25-Math.abs(i)*.05,.03,x+i*.075,y,z,0x4c463c,0,0,.12,1);
}

const canCanvas=()=>typeof document!=='undefined'&&typeof document.createElement==='function';
function textFace(w,h,W,H,paint,transparent=true){
 if(!canCanvas())return null;
 const canvas=document.createElement('canvas');canvas.width=W;canvas.height=H;const g=canvas.getContext?.('2d');if(!g)return null;
 paint(g,W,H);const map=new T.CanvasTexture(canvas);map.colorSpace=T.SRGBColorSpace;map.anisotropy=4;
 return new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshStandardMaterial({map,transparent,roughness:1,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2}));
}
function ribbon(points,width,rnd,y){
 const curve=new T.CatmullRomCurve3(points.map(([x,z])=>new T.Vector3(x,0,z))),n=Math.ceil(curve.getLength()/.32),pos=[],col=[],c=new T.Color();let last=null;
 for(let i=0;i<=n;i++){
  const p=curve.getPoint(i/n),t=curve.getTangent(i/n),fade=.72+.28*Math.min(1,Math.min(i,n-i)/3);
  const a=width*fade*(.86+rnd()*.28),b=width*fade*(.86+rnd()*.28),q=[p.x+t.z*a,y,p.z-t.x*a,p.x-t.z*b,y,p.z+t.x*b];
  if(last){const v=[...last.slice(0,3),...last.slice(3),...q.slice(0,3),...q.slice(0,3),...last.slice(3),...q.slice(3)];pos.push(...v);c.setHex(0xa18660);for(let k=0;k<6;k++)col.push(c.r,c.g,c.b);}
  last=q;
 }
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('color',new T.Float32BufferAttribute(col,3));
 // Garante a face virada para cima, seja qual for o sentido da curva.
 const N=new Float32Array(pos.length);for(let i=1;i<N.length;i+=3)N[i]=1;g.setAttribute('normal',new T.BufferAttribute(N,3));return {g,curve};
}

export function createOldVillageModel(parent,village,{material=new T.MeshStandardMaterial({vertexColors:true,flatShading:true,roughness:.96})}={}){
 const {site}=village,root=new T.Group();root.name='povoado_antigo';root.position.set(site.x,0,site.z);parent.add(root);
 const groups=new Map(),fine=[];
 function group(id,seed,make){
  if(!village.has(id))return null;
  const g=new T.Group(),B=builder(seed),F=builder(seed+1000);g.name='povoado:'+id;make(B,F,g);
  const a=B.mesh(material,g.name),b=F.mesh(material,g.name+' · detalhes');if(a)g.add(a);if(b){g.add(b);fine.push(b);}
  root.add(g);groups.set(id,g);return g;
 }
 for(const b of BUILDINGS)group(b.id,b.seed,(B,F,g)=>{
  const {rnd}=B,x0=b.x-b.w/2,x1=b.x+b.w/2,z0=b.z-b.d/2,z1=b.z+b.d/2;
  walls(B,F,b);
  if(b.kind==='ruin'){rubble(B,F,b);F.twigs(x0-.35,z1+.1,.9);barrel(F,x1+.42,z0+.4,.95);crate(F,x1+.5,z1-.35,.34,.4);}
  if(b.kind==='house'){
   gable(B,b,'x',1.28,PLASTER);
   roof(B,b,1.28,b.roof==='tile'?TILE:MOSSY,b.roof==='tile'?
    (s,u,v,r)=>s>0?Math.hypot((u-.62)/.30,(v-.36)/.46)<.95+r()*.2:Math.hypot((u-.3)/.2,(v-.4)/.3)<1:
    (s,u,v,r)=>s>0?Math.hypot((u-.44)/.32,(v-.42)/.42)<.9+r()*.35||u>.85&&v>.7:Math.hypot((u-.7)/.25,(v-.5)/.4)<1);
   B.box(b.w-.3,.03,b.d-.3,b.x,.018,b.z,0x76583c,0,0,0,1);
   // Interior abandonado: mesa, cama e panelas, fora do caminho da porta.
   F.box(.86,.05,.5,x0+.72,.50,z0+.52,WOOD);for(const [i,j] of [[-1,-1],[1,-1],[-1,1],[1,1]])F.box(.05,.5,.05,x0+.72+i*.37,.25,z0+.52+j*.19,WOOD);
   F.cyl(.09,.07,.09,8,x0+.55,.57,z0+.5,0x4a4a48);F.cyl(.10,.08,.025,9,x0+.92,.54,z0+.55,0xc9c2ae);
   F.box(.62,.22,1.1,x1-.55,.14,z0+.85,WOOD);F.box(.56,.09,1.0,x1-.55,.28,z0+.85,0xa99c81,0,0,.04);
   for(let i=0;i<8;i++)F.box(.5+rnd()*.4,.04,.1,b.x+(rnd()-.5)*1.4,.05+rnd()*.06,b.z-.3+(rnd()-.5),WOOD,0,rnd()*3,(rnd()-.5)*.2);
   if(b.roof==='tile'){B.box(.42,.9,.42,x0+.7,b.h+1.35,b.z-.55,STONE);B.box(.52,.1,.52,x0+.7,b.h+1.84,b.z-.55,STONE);}
   barrel(F,x1+.3,z1+.35,1.1);barrel(F,x1+.62,z1+.05,.85);F.tuft(x0-.3,z1+.2,.42);F.tuft(x0-.2,z0-.2,.5);
   for(let i=0;i<9;i++)F.box(.24,.04,.2,b.x+(rnd()-.3)*2.6,.03,z1+.45+rnd()*.55,b.roof==='tile'?TILE:MOSSY,(rnd()-.5)*.3,rnd()*3,(rnd()-.5)*.3);
   if(b.porch){
    for(const x of [b.x-1.5,b.x+1.5])B.box(.12,1.5,.12,x,.75,z1+1.1,WOOD);
    B.box(3.2,.1,.1,b.x,1.47,z1+1.1,WOOD);
    for(let i=0;i<9;i++)if(i!==5&&i!==6)B.box(.33,.045,1.36,b.x-1.42+i*.355,1.65+rnd()*.02,z1+.54,WOOD,.27,0,(rnd()-.5)*.04);
    B.box(3.1,.06,1.1,b.x,.03,z1+.6,WOOD);
   }
  }
  if(b.kind==='chapel'){
   gable(B,b,'z',1.65,PLASTER);
   roof(B,b,1.65,TILE,(s,u,v,r)=>u>.20&&u<.86&&v<.95-r()*.3||r()<.16,'z');
   B.box(b.w-.3,.03,b.d-.3,b.x,.018,b.z,0x7d776a,0,0,0,1);
   symbol(B,b.x,2.32,z0-WALL/2-.01);
   // Sineira vazia e cruz torta sobre a fachada.
   const top=b.h+1.65;for(const s of [-1,1])B.box(.13,.66,.24,b.x+s*.27,top+.12,z0,STONE);B.box(.82,.14,.30,b.x,top+.50,z0,STONE);
   B.box(.065,.62,.065,b.x+.04,top+.85,z0,DARK,0,0,-.16);B.box(.36,.06,.06,b.x+.06,top+.95,z0,DARK,0,0,-.16);
   B.box(1.1,.62,.42,b.x,.33,b.z+1.95,STONE);B.box(1.3,.10,.56,b.x,.69,b.z+1.95,OLD);
   lantern(B,b.x+.05,.755,b.z+1.93,true,.3);
   for(const z of [b.z-1.35,b.z-.35,b.z+.65])for(const s of [-1,1]){const lean=s<0&&z>b.z?.22:0;F.box(1.0,.05,.26,b.x+s*1.18,.33,z,WOOD,0,0,lean);F.box(1.0,.24,.04,b.x+s*1.18,.52,z+.14,WOOD,.1,0,lean);for(const d of [-.4,.4])F.box(.05,.32,.22,b.x+s*1.18+d,.16,z,WOOD);}
   for(let i=0;i<12;i++)F.box(.6+rnd()*.7,.06,.08,b.x+(rnd()<.5?-1:1)*(.75+rnd()*.7),.08+rnd()*.35,b.z+(rnd()-.5)*4,DARK,(rnd()-.5)*.4,rnd()*3,(rnd()-.5)*.5);
   for(const x of [x0-.3,x1+.3])for(let i=0;i<4;i++)F.tuft(x,z0+.6+i*1.5,.5);
  }
  if(b.shed){
   for(const z of [b.z-.9,b.z+.9])B.box(.12,1.35,.12,x1+1.2,.68,z,WOOD);
   for(let i=0;i<6;i++)if(i!==4)B.box(1.4,.045,.36,x1+.62,1.42,b.z-.95+i*.38,WOOD,0,0,-.20);
   for(let i=0;i<9;i++)F.cyl(.08,.08,.62,7,x1+.45+(i%3)*.17+(i>5?.08:0),.09+Math.floor(i/3)*.15,b.z+.45,WOOD,PI/2);
  }
  if(b.id==='ruina-oeste'){
   // Mesa sob a parede que resistiu, com a página do diário.
   const x=x0+.62,z=z0+.58;B.box(.78,.05,.5,x,.56,z,WOOD);for(const [i,j] of [[-1,-1],[1,-1],[-1,1],[1,1]])B.box(.05,.54,.05,x+i*.33,.28,z+j*.19,WOOD);
   F.box(.26,.035,.32,x-.12,.60,z,0x5a3b2a,0,.25);F.cyl(.035,.045,.08,7,x+.27,.62,z-.12,0xd3c8a6);
   const page=textFace(.27,.35,192,256,(c,w,h)=>{c.fillStyle='#d8c79c';c.fillRect(0,0,w,h);c.fillStyle='#b39c6d';c.fillRect(0,0,w,7);c.strokeStyle='#4d3b28';c.lineWidth=2.5;for(let i=0;i<9;i++){c.beginPath();c.moveTo(20,38+i*22);for(let k=20;k<(i===8?95:172);k+=6)c.lineTo(k,38+i*22+Math.sin(k*1.7+i*3)*3.5);c.stroke();}},false);
   if(page){page.name='Página de diário';page.rotation.set(-PI/2,0,.22);page.position.set(x+.07,.625,z+.03);g.add(page);fine.push(page);}
  }
 });
 group('poco',101,(B,F)=>{
  const n=10;for(let row=0;row<3;row++)for(let i=0;i<n;i++){const a=(i+row*.5)*2*PI/n;B.box(.33,.20,.18,WELL.x+Math.cos(a)*.47,.11+row*.205,WELL.z+Math.sin(a)*.47,STONE,0,-a+PI/2);}
  B.cyl(.40,.40,.05,10,WELL.x,.24,WELL.z,0x1d2a2c);
  for(const s of [-1,1])B.box(.09,1.5,.09,WELL.x+s*.52,.75,WELL.z,WOOD);B.box(1.25,.07,.07,WELL.x,1.12,WELL.z,WOOD);
  for(const s of [-1,1])for(let i=0;i<5;i++)if(s>0||i!==3)B.box(.27,.04,.55,WELL.x-.56+i*.28,1.55,WELL.z+s*.24,WOOD,s*.62);
  F.cyl(.012,.012,.55,4,WELL.x+.1,.86,WELL.z,0xa08a62);F.cyl(.10,.08,.16,8,WELL.x+.85,.08,WELL.z+.25,WOOD);
 });
 group('memorial',113,(B,F,g)=>{
  const x=-9.2,z=8.23;B.box(.86,.16,.40,x,.07,z,STONE);B.box(.62,.66,.15,x,.45,z,0xa4a49b,-.05,0,.035);B.box(.44,.14,.15,x-.008,.83,z-.02,0xa4a49b,-.05,0,.035);
  F.box(.7,.06,1.1,x,.03,z-.85,SOIL);for(const s of [-1,1]){F.tuft(x+s*.45,z-.1,.36);F.twigs(x+s*.75,z+.35,.55);}
  for(let i=0;i<4;i++){F.cyl(.008,.008,.24,3,x-.12+i*.07,.13,z-.36,0x7a6a3f,0,(i-1.5)*.16);F.blob(.028,x-.14+i*.085,.25,z-.36,0x8d6a4a);}
  // Letras viradas para quem chega pelo caminho, ao norte.
  const face=textFace(.60,.62,256,264,(c,w,h)=>{c.clearRect(0,0,w,h);c.fillStyle='#3d3d38';c.textAlign='center';c.fillRect(w/2-3,14,6,54);c.fillRect(w/2-18,30,36,6);c.font='bold 50px Georgia,serif';c.fillText('MORAES',w/2,140);c.font='bold 31px Georgia,serif';c.fillText('11 · VII · 1957',w/2,200);});
  if(face){face.name='Lápide Moraes';face.rotation.set(0,PI,-.035);face.rotation.order='YXZ';face.rotation.x=.05;face.position.set(x,.46,z-.082);g.add(face);}
 });
 group('placa',127,(B,F,g)=>{
  const x=3.52,z=-10.5,tilt=-.17;
  B.box(.10,1.22,.10,x-.44,.56,z,WOOD,0,0,.09);B.box(.10,1.02,.10,x+.44,.45,z,WOOD,0,0,-.20);
  for(let i=0;i<3;i++)B.box(1.36-(i===1?.09:0),.205,.05,x+(i===1?.03:0)-Math.sin(tilt)*(i-1)*.22,.88+(i-1)*.215,z-.075,0x8a6b48,0,0,tilt);
  F.tuft(x-.5,z+.1,.4);F.tuft(x+.5,z-.1,.36);
  const face=textFace(1.30,.62,640,304,(c,w,h)=>{c.clearRect(0,0,w,h);c.fillStyle='#22160d';c.textAlign='center';c.font='bold 62px Georgia,serif';['NÃO RESPONDA','AO CHAMADO DA MATA','DEPOIS DO ANOITECER'].forEach((t,i)=>c.fillText(t,w/2,74+i*102,w-34));});
  if(face){face.name='Aviso da mata';face.rotation.order='YXZ';face.rotation.set(0,PI,-tilt);face.position.set(x,.88,z-.106);g.add(face);}
 });
 group('carroca',131,(B,F)=>{
  const x=-1.9,z=-2.3;B.box(1.15,.07,.62,x,.36,z,WOOD,0,0,.16);for(const s of [-1,1])B.box(1.15,.2,.045,x,.48,z+s*.30,WOOD,0,0,.16);
  for(const s of [-1,1]){const wheel=(b,cx,cy,cz,flat)=>{for(let i=0;i<10;i++){const a=i*PI/5;flat?b.box(.17,.05,.05,cx+Math.cos(a)*.26,cy,cz+Math.sin(a)*.26,DARK,0,-a+PI/2):b.box(.17,.05,.05,cx+Math.cos(a)*.26,cy+Math.sin(a)*.26,cz,DARK,0,0,a+PI/2);}for(let i=0;i<3;i++){const a=i*PI/3;flat?b.box(.5,.03,.035,cx,cy,cz,WOOD,0,a):b.box(.5,.035,.03,cx,cy,cz,WOOD,0,0,a);}};
   s>0?wheel(B,x+.18,.29,z+.38,false):wheel(F,x+.1,.035,z-.75,true);}
  for(const s of [-1,1])B.beam([x-.5,.27,z+s*.18],[x-1.25,.05,z+s*.14],.05,.05,WOOD);
  for(let i=0;i<6;i++)F.box(.3,.05,.05,x+.1+(F.rnd()-.5)*.7,.45,z+(F.rnd()-.5)*.3,STRAW,0,F.rnd()*3);
 });
 FENCES.forEach((f,i)=>group('cerca-'+(i+1),200+i,(B)=>{
  const [[x0,z0],[x1,z1]]=f,len=Math.hypot(x1-x0,z1-z0),n=Math.max(1,Math.round(len/.95)),dx=(x1-x0)/n,dz=(z1-z0)/n,{rnd}=B;
  for(let k=0;k<=n;k++)B.box(.11,.78,.11,x0+dx*k,.36,z0+dz*k,WOOD,(rnd()-.5)*.24,0,(rnd()-.5)*.24);
  for(let k=0;k<n;k++)for(const y of [.32,.58]){if(rnd()<.17)continue;const drop=rnd()<.24?y-.06:0,a=[x0+dx*k,y+(rnd()-.5)*.05,z0+dz*k];B.beam(a,[x0+dx*(k+1),y-drop+(rnd()-.5)*.05,z0+dz*(k+1)],.05,.085,WOOD);}
 }));
 // Chão: caminhos, pedras e roças tomadas pelo mato. Não têm colisão.
 const G=builder(400),N=builder(401),ground=new T.Group();ground.name='povoado:chao';root.add(ground);
 const flat=material.clone();flat.onBeforeCompile=material.onBeforeCompile;flat.customProgramCacheKey=material.customProgramCacheKey;flat.side=T.DoubleSide;flat.polygonOffset=true;flat.polygonOffsetFactor=0;flat.polygonOffsetUnits=-1;
 const strips=[],laid=[];
 for(const p of PATHS){
  const {g,curve}=ribbon(p.p,p.w,G.rnd,.014);strips.push(g);
  const n=Math.round(curve.getLength()*p.w*(p.w<.4?6:18));
  for(let i=0;i<n;i++){const t=curve.getPoint(G.rnd()),d=curve.getTangent(Math.min(1,G.rnd())),o=(G.rnd()-.5)*1.75*p.w,s=.13+G.rnd()*.13,px=t.x+d.z*o,pz=t.z-d.x*o;
   if(laid.some(q=>Math.hypot(q[0]-px,q[1]-pz)<(q[2]+s)*.98))continue;laid.push([px,pz,s]);
   const c=new T.CylinderGeometry(s,s*1.06,.03,5+Math.floor(G.rnd()*2));c.scale(1,1,.72+G.rnd()*.3).rotateY(G.rnd()*3).translate(px,.022,pz);G.add(c,[0xa39c8c,0x938d80,0xb0a896,0x867f71]);}
 }
 for(const f of FIELDS){
  const rows=Math.round(f.w/.48);G.box(f.w,.05,f.d,f.x,.012,f.z,SOIL,0,0,0,.95);
  for(let i=0;i<rows;i++){
   const x=f.x-f.w/2+f.w*(i+.5)/rows;G.box(.26,.10,f.d-.2,x,.05,f.z,SOIL);
   for(let z=f.z-f.d/2+.25;z<f.z+f.d/2-.1;z+=.32){
    const r=N.rnd();if(r<.22)continue;
    if(r<.55){N.tuft(x,z,.34,LEAF,3,.08);continue;}
    if(f.crop==='wheat')for(let k=0;k<4;k++){const u=x+(N.rnd()-.5)*.22,v=z+(N.rnd()-.5)*.22,h=.42+N.rnd()*.22,l=(N.rnd()-.5)*.5;N.cyl(.007,.010,h,3,u,.08+h/2,v,STRAW,0,l);N.box(.035,.11,.035,u-Math.sin(l)*h*.5,.1+h,v,STRAW,0,0,l);}
    else if(f.crop==='corn'){const h=.6+N.rnd()*.3,l=(N.rnd()-.5)*.4;N.cyl(.012,.02,h,4,x,.08+h/2,z,STRAW,0,l);for(let k=0;k<3;k++)N.box(.26,.012,.045,x+(k%2?.1:-.1),.25+k*.16,z,k?STRAW:LEAF,0,N.rnd()*3,k%2?-.6:.6);}
    else N.blob(.09+N.rnd()*.07,x,.13,z,LEAF,.8);
   }
  }
 }
 // Postes de lanterna apagados, troncos e mato junto às paredes.
 for(const [x,z,s] of [[1.75,-1.9,1],[-2.0,4.6,1]]){G.box(.10,1.75,.10,x,.86,z,WOOD,0,0,.05*s);G.box(.62,.08,.08,x-s*.25,1.62,z,WOOD);G.cyl(.014,.014,.14,4,x-s*.48,1.53,z,0x33322e);lantern(G,x-s*.48,1.16,z);}
 for(const [x,z,r] of [[1.7,6.3,.5],[-1.2,8.8,2.2],[8.6,-9.9,.3]]){G.cyl(.13,.15,1.3,8,x,.13,z,WOOD,PI/2);G.beam([x,.2,z],[x+.35,.42,z+r*.2],.05,.05,WOOD);}
 for(let i=0;i<46;i++){const x=(N.rnd()-.5)*23,z=(N.rnd()-.5)*23;if(village.clears(site.x+x,site.z+z)&&N.rnd()<.75)continue;N.rnd()<.16?N.twigs(x,z,.8):N.tuft(x,z,.34+N.rnd()*.22,LEAF,5);}
 const paths=new T.Mesh(mergeGeometries(strips),flat);paths.name='povoado:caminhos';paths.renderOrder=-1;ground.add(paths);for(const g of strips)g.dispose();
 ground.add(G.mesh(material,'povoado:pedras e roças'));const weeds=N.mesh(material,'povoado:mato');ground.add(weeds);fine.push(weeds);
 const T1=ribbon(TRAIL,.42,G.rnd,.013),trail=new T.Mesh(T1.g,flat);trail.name='povoado:trilha';root.add(trail);
 for(const n of [paths,trail])n.userData.terrain=true;
 const v=new T.Vector3();
 return {root,groups,trail,material,
  update(camera,detail=1){
   v.set(site.x,0,site.z);const d=camera.position.distanceTo(v);root.visible=d<120;if(!root.visible)return;
   const close=d<(detail<.5?22:detail<1?30:38);for(const m of fine)m.visible=close;
  }};
}
