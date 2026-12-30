// Modelo 3D das ruínas do povoado. Cada construção vira até duas malhas: a estrutura
// e os detalhes, que só aparecem perto dela. A textura é uma só para tudo.
import * as T from 'three';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';
import {BUILDINGS,DOOR,WALL,WELL,FIELDS,FENCES,PATHS,TRAIL,wallRuns} from './old-village-001.js?v=002';
import {PI,STONE,BRICK,MORTAR,PLASTER,WOOD,OLDWOOD,DARK,TILE,MOSSY,IRON,RUST,LINEN,LEAF,STRAW,SOIL,builder,villageTexture,textFace} from './old-village-kit-001.js?v=001';
import * as P from './old-village-props-001.js?v=001';

const OUT={n:[0,-1],s:[0,1],w:[-1,0],e:[1,0]},LAPIDE='Povoado Lápide',PLACA='Povoado Placa',DIARIO='Povoado Diário';
// Quadro de uma parede: x ao longo dela, +z para fora.
const facing=([nx,nz])=>Math.atan2(nx,nz);
const onWall=(B,r,t,off,make,y=0)=>{const n=OUT[r.side];r.along?B.within(t,y,r.line+n[1]*off,facing(n),make):B.within(r.line+n[0]*off,y,t,facing(n),make);};

// Fiadas de pedra com juntas desencontradas; o topo irregular vem de height(x,z).
function masonry(B,r,row,thick,height,color=STONE,from=0){
 const len=r.b-r.a,step=row*1.95,{rnd}=B;
 for(let j=from;j<14;j++){
  const y=row*(j+.5),n=Math.max(1,Math.round(len/step));let t=r.a;const shift=j%2?.5:0;
  for(let i=0;i<=n&&t<r.b-.01;i++){
   const w=Math.min(r.b-t,i===0&&shift?len/n*.5:len/n*(.86+rnd()*.28)),m=t+w/2,rest=r.b-t-w,q=rest<.09?r.b-t:w,c=t+q/2;
   if(y<height(r.along?m:r.line,r.along?r.line:m)){const d=thick*(.92+rnd()*.13),a=(rnd()-.5)*.02;r.along?B.box(q-.012,row-.012,d,c,y,r.line+a,color):B.box(d,row-.012,q-.012,r.line+a,y,c,color);}
   t+=q;
  }
 }
}
function bricks(B,n=5,rows=5){
 // Reboco caído: miolo de argamassa e tijolos à vista, com a borda irregular.
 const w=.135,h=.062;B.box(w*(n-1.3),h*(rows-.8),.012,0,0,.001,MORTAR);
 for(let j=0;j<rows;j++){const cut=Math.abs(j-(rows-1)/2)>rows/2-1?1:0;for(let i=cut;i<n-(B.rnd()<.5?cut:0);i++)B.box(w-.012,h-.011,.022,(i-(n-1)/2)*w+(j%2?w/2:0)-w/4,(j-(rows-1)/2)*h,.004,BRICK);}
}
function window(B,F,b,q){
 for(const s of [-1,1])for(const x of [-.37,.37])B.box(.075,.78,.045,x,1.17,s*(WALL/2+.012)-WALL/2,DARK);
 for(const x of [-.35,.35])B.box(.05,.72,WALL+.02,x,1.17,-WALL/2,WOOD);
 B.box(.90,.075,WALL+.13,0,.80,-WALL/2,WOOD);B.box(.86,.075,WALL+.07,0,1.545,-WALL/2,WOOD);
 // Caixilho com um montante quebrado e as folhas da janela, uma delas pendurada.
 F.box(.030,.68,.03,0,1.17,-WALL/2,DARK);F.box(.66,.030,.03,0,1.20,-WALL/2,DARK,0,0,.05);
 if(b.kind!=='ruin'){
  const leaf=(s,drop)=>B.within(s*.56,1.17,.03,s*-.16,()=>{for(let i=0;i<3;i++)B.box(.105,.70,.022,(i-1)*.111,0,0,OLDWOOD);for(const y of [-.23,.23])B.box(.32,.055,.018,0,y,.018,WOOD);for(const y of [-.23,.23])B.box(.09,.03,.01,-s*.13,y,.030,RUST);},0,drop);
  if(q.free!==-1)leaf(-1,0);if(q.free!==1)leaf(1,-.20);
 }
}
function walls(B,F,b){
 const {rnd}=B,ruin=b.kind==='ruin',x0=b.x-b.w/2,x1=b.x+b.w/2,z0=b.z-b.d/2,z1=b.z+b.d/2;
 const corner=b.peak&&{nw:[x0,z0],ne:[x1,z0],sw:[x0,z1],se:[x1,z1]}[b.peak];
 const others=[[x0,z0],[x1,z0],[x0,z1],[x1,z1]].filter(c=>!corner||c[0]!==corner[0]||c[1]!==corner[1]);
 const tall=(x,z)=>{const d=Math.hypot(x-corner[0],z-corner[1]),e=Math.min(...others.map(c=>Math.hypot(x-c[0],z-c[1])));return Math.max(b.h+.42-d*.62,1.12-e*.62,.44)+Math.sin(x*7.3+z*5.1)*.10;};
 for(const r of wallRuns(b)){
  const n=OUT[r.side],holes=(b.windows??[]).filter(q=>q[0]===r.side&&q[1]>r.a&&q[1]<r.b).map(q=>({t:q[1],free:q[2]??0}));
  if(ruin){
   masonry(B,r,.205,WALL,tall);
   // Restos de reboco por dentro, pedras soltas no alto e hera.
   const len=r.b-r.a;for(let k=0;k<Math.round(len/.8);k++){const t=r.a+.25+rnd()*Math.max(.01,len-.5),h=tall(r.along?t:r.line,r.along?r.line:t);
    if(h>.8)onWall(B,r,t,rnd()<.5?WALL/2+.007:-WALL/2-.007,()=>B.wedge(.36+rnd()*.3,.034,Math.min(.6,h-.45),0,.22+(h-.35)/2,0,PLASTER,.75,.8,PI/2));
    if(rnd()<.6)onWall(B,r,t,0,()=>B.wedge(.17+rnd()*.1,.11,.17,0,h+.01,0,STONE,.75,.8,0,rnd()*3));
    if(rnd()<.55){const f=n[0]*(WALL/2+.01),g=n[1]*(WALL/2+.01);F.ivy(r.along?t:r.line+f,.02,r.along?r.line+g:t,n[0],n[1],Math.max(.3,h*.8));}}
   continue;
  }
  masonry(B,r,.17,WALL+.07,()=>.34);
  // Pano de parede: a textura segue contínua de uma parte à outra.
  const base=r.along?x0:z0,pane=(a,c,y0,y1)=>{if(c-a<.02||y1-y0<.02)return;for(let t=a;t<c-.01;){let u=(t-base)/1.6%1;if(u>.99)u=0;const e=Math.min(c,t+(1-u)*1.6),w=e-t,h=y1-y0,m=(t+e)/2,y=(y0+y1)/2;
   r.along?B.box(w+.002,h,WALL-.02,m,y,r.line,PLASTER,0,0,0,1,{u}):B.box(WALL-.02,h,w+.002,r.line,y,m,PLASTER,0,0,0,1,{u});t=e;}};
  let t=r.a;for(const q of holes.sort((a,b)=>a.t-b.t)){pane(t,q.t-.34,.34,b.h);pane(q.t-.34,q.t+.34,.34,.80);pane(q.t-.34,q.t+.34,1.52,b.h);t=q.t+.34;}pane(t,r.b,.34,b.h);
  // Frechal no alto, um pouco acima do reboco: no mesmo nível, os dois piscariam.
  r.along?B.box(r.b-r.a,.114,WALL+.05,(r.a+r.b)/2,b.h-.045,r.line,DARK):B.box(WALL+.05,.106,r.b-r.a,r.line,b.h-.047,(r.a+r.b)/2,DARK);
  const clear=t=>holes.every(q=>Math.abs(q.t-t)>.95)&&!(b.side===r.side&&Math.abs(t-b.at)<1.75);
  for(let k=0;k<Math.max(2,Math.round((r.b-r.a)*.9));k++){
   const t=r.a+.4+rnd()*Math.max(0,r.b-r.a-.8),y=.52+rnd()*(b.h-.95),inside=rnd()<.4;
   if(!clear(t))continue;onWall(F,r,t,inside?-(WALL/2-.008):WALL/2-.008,()=>F.within(0,y,0,inside?PI:0,()=>bricks(F,3+Math.floor(rnd()*4),4+Math.floor(rnd()*4))));
  }
  for(const q of holes)onWall(B,r,q.t,WALL/2,()=>window(B,F,b,q));
  if(b.kind!=='chapel'||r.along)for(const t of [r.a+.22,r.b-.25])if(clear(t)&&rnd()<.75)F.ivy(r.along?t:r.line+n[0]*(WALL/2+.01),.02,r.along?r.line+n[1]*(WALL/2+.01):t,n[0],n[1],.7+rnd()*.8,.4);
 }
 if(!ruin)for(const x of [x0,x1])for(const z of [z0,z1])B.box(WALL+.066,b.h-.36,WALL+.066,x,.34+(b.h-.36)/2,z,OLDWOOD);
 // Porta: batentes, soleira e degraus.
 const line={n:z0,s:z1,w:x0,e:x1}[b.side],r={side:b.side,along:!!OUT[b.side][1],line};
 onWall(B,r,b.at,0,()=>{
  const post=(x,h)=>B.box(.11,h,WALL+.10,x,h/2,0,WOOD);post(-DOOR/2,ruin?.95:1.62);post(DOOR/2,ruin?.52:1.62);
  if(!ruin){B.box(DOOR+.26,.13,WALL+.13,0,1.66,0,DARK);B.box(DOOR,b.h-1.72,WALL-.034,0,(b.h+1.72)/2,0,PLASTER,0,0,0,1,{u:.2});}
  B.wedge(DOOR-.08,.045,WALL+.30,0,.018,0,STONE,.98,.94);
  B.wedge(DOOR+.26,.07,.30,0,.03,.42,STONE,.96,.9,0,.02);B.wedge(DOOR+.02,.055,.24,.03,.02,.70,STONE,.96,.9,0,-.03);
 });
 return r;
}
// Empena com fiadas de tijolo aparente sob o reboco que restou.
function gable(B,b,along,rise){
 const half=(along==='x'?b.d:b.w)/2+.02,rows=9,h=rise/rows,lines=along==='x'?[b.x-b.w/2,b.x+b.w/2]:[b.z-b.d/2,b.z+b.d/2],mid=along==='x'?b.z:b.x;
 for(const line of lines){
  // Um triângulo só, com espessura, acompanha a inclinação do telhado.
  const s=new T.Shape([new T.Vector2(-half,0),new T.Vector2(half,0),new T.Vector2(0,rise)]),g=new T.ExtrudeGeometry(s,{depth:WALL-.03,bevelEnabled:false});
  g.translate(0,b.h,-(WALL-.03)/2);if(along==='x')g.rotateY(PI/2);g.translate(along==='x'?line:mid,0,along==='x'?mid:line);B.add(g,PLASTER,1);
  for(const f of [-1,1])for(let j=1;j<rows-2;j++)if(B.rnd()<.45){const y=b.h+h*(j+.5),free=half*(1-(j+1)/rows)-.15,o=(B.rnd()*2-1)*free,n=along==='x'?[f,0]:[0,f],d=f*(WALL/2-.02);
   B.within(along==='x'?line+d:mid+o,y,along==='x'?mid+o:line+d,facing(n),()=>{for(let k=-1;k<2;k++)if(Math.abs(o)+.2<free||!k)B.box(.123,h*.42,.022,k*.135,(k&1)*.01,.004,BRICK);});}
 }
}
// Telhado de duas águas; hole(s,i,j) diz onde as telhas caíram.
function roof(B,b,rise,colors,hole,axis='x'){
 const over=.26,half=(axis==='x'?b.d:b.w)/2+over,long=(axis==='x'?b.w:b.d)+over*2,p=rise/((axis==='x'?b.d:b.w)/2),pitch=Math.atan(p),slope=half/Math.cos(pitch),top=b.h+rise+.05,{rnd}=B;
 const at=(u,v,s,h)=>{const y=top-v*Math.sin(pitch)+h*Math.cos(pitch),w=s*(v*Math.cos(pitch)+h*Math.sin(pitch));return axis==='x'?[b.x+u,y,b.z+w]:[b.x+w,y,b.z+u];};
 for(const s of [-1,1]){
  for(let i=0;i<7;i++){const u=-long/2+.2+i*(long-.4)/6,cut=i===3&&s>0?.55:1;B.beam(at(u,0,s,-.05),at(u,(slope-.04)*cut,s,-.05),.065,.09,DARK);}
  for(let j=0;j<6;j++){const v=slope*(j+.5)/6;if(rnd()<.18)continue;B.beam(at(-long/2+.12,v,s,.0),at(long/2-.12,v,s,.0),.045,.030,WOOD);}
  const cols=Math.round(long/.235),rows=7,cw=long/cols,rl=slope/rows;
  for(let j=0;j<rows;j++)for(let i=0;i<cols;i++){
   if(hole(s,(i+.5)/cols,(j+.5)/rows,rnd))continue;
   // Telha de barro curva: a fileira de cima cobre o começo da de baixo.
   const slip=rnd()<.06?.09:0,[x,y,z]=at(-long/2+cw*(i+.5),rl*(j+.5)+slip,s,.062+rnd()*.010),tilt=pitch*s-s*.06+(rnd()-.5)*.03,a=(rnd()-.5)*(slip?.3:.05);
   axis==='x'?B.wedge(cw*1.02,.085,rl+.09,x,y,z,colors,.50,1,tilt,a,0):B.wedge(rl+.09,.085,cw*1.02,x,y,z,colors,1,.50,0,a,-tilt);
  }
 }
 const n=Math.round(long/.30);for(let i=0;i<n;i++){const u=-long/2+long*(i+.5)/n;if(hole(1,(i+.5)/n,.02,rnd)&&rnd()<.6)continue;const [x,y,z]=at(u,0,1,.105);axis==='x'?B.wedge(long/n+.04,.10,.23,x,y,z,colors,1,.45,0,0,(rnd()-.5)*.05):B.wedge(.23,.10,long/n+.04,x,y,z,colors,.45,1,(rnd()-.5)*.05);}
 B.beam(at(-long/2,0,1,-.02),at(long/2,0,1,-.02),.10,.10,DARK);
}
const inWay=b=>(x,z)=>{const [ox,oz]=OUT[b.side];return oz?Math.abs(x-b.at)<.55&&(z-b.z)*oz>-.2:Math.abs(z-b.at)<.55&&(x-b.x)*ox>-.2;};
function planks(B,b,color,axis='x'){
 // Assoalho: tábuas com emendas, algumas faltando.
 const w=b.w-WALL,d=b.d-WALL,n=Math.round((axis==='x'?d:w)/.21),p=(axis==='x'?d:w)/n,long=axis==='x'?w:d;B.box(w,.02,d,b.x,.005,b.z,SOIL);
 for(let i=0;i<n;i++){const cut=.3+B.rnd()*.4;for(const [a,c] of [[0,cut],[cut,1]]){if(B.rnd()<.07)continue;const m=((a+c)/2-.5)*long,l=(c-a)*long-.012,o=(i+.5)*p-(axis==='x'?d:w)/2;axis==='x'?B.box(l,.026,p-.010,b.x+m,.024+B.rnd()*.006,b.z+o,color):B.box(p-.010,.026,l,b.x+o,.024+B.rnd()*.006,b.z+m,color);}}
}
function debris(B,F,b){
 const {rnd}=F,free=inWay(b);B.box(b.w-WALL,.03,b.d-WALL,b.x,.012,b.z,SOIL);
 // Caibros caídos encostados na parede mais alta, telhas quebradas e pedras.
 const s={nw:[-1,-1],ne:[1,-1],sw:[-1,1],se:[1,1]}[b.peak];
 if(b.id!=='ruina-oeste')for(let i=0;i<5;i++){const x=b.x+s[0]*(b.w/2-.35-i*.34);B.beam([x,1.25-i*.17,b.z+s[1]*(b.d/2-.2)],[x+(rnd()-.5)*.5,.06,b.z+s[1]*(b.d/2-1.15-rnd()*.5)],.065,.075,DARK);}
 for(let i=0;i<13;i++){const x=b.x+(rnd()-.5)*(b.w-.9),z=b.z+(rnd()-.5)*(b.d-.9),l=.45+rnd()*.6;if(!free(x,z))F.box(l,.032,.10+rnd()*.05,x,.05+rnd()*.09,z,OLDWOOD,(rnd()-.5)*.16,rnd()*PI,(rnd()-.5)*.24);}
 for(let i=0;i<22;i++){const x=b.x+(rnd()-.5)*(b.w-.6),z=b.z+(rnd()-.5)*(b.d-.6);if(!free(x,z))F.wedge(.12+rnd()*.10,.045,.14+rnd()*.12,x,.05,z,TILE,.55,1,(rnd()-.5)*.4,rnd()*6,(rnd()-.5)*.4);}
 for(let i=0;i<18;i++){const x=b.x+(rnd()-.5)*(b.w+1),z=b.z+(rnd()-.5)*(b.d+1);if(!free(x,z))F.wedge(.13+rnd()*.17,.10+rnd()*.07,.13+rnd()*.13,x,.05,z,STONE,.75,.7,0,rnd()*6,(rnd()-.5)*.3);}
}
// Sinal da capela: um círculo talhado com três riscos, em relevo sobre uma laje.
function symbol(B){
 B.cyl(.31,.33,.05,18,0,0,0,STONE,PI/2);B.ring(.235,.024,0,0,.028,IRON,0,0,0,2*PI,22);B.ring(.285,.010,0,0,.026,IRON,0,0,0,2*PI,22);
 B.claws(.05,-.01,.027,.40,-.25,0x6d675c);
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
 material.map??=villageTexture();
 const groups=new Map(),fine=[],signs=[];
 function group(id,seed,make,cx,cz){
  if(!village.has(id))return null;
  const g=new T.Group(),B=builder(seed),F=builder(seed+1000),I=builder(seed+2000);g.name='povoado:'+id;make(B,F,g,I);
  const a=B.mesh(material,g.name),b=F.mesh(material,g.name+' · detalhes');if(a)g.add(a);if(b){g.add(b);fine.push({m:b,x:cx,z:cz});}
  const c=I.mesh(material,g.name+' · interior');if(c){g.add(c);fine.push({m:c,x:cx,z:cz,r:-4});}
  root.add(g);groups.set(id,g);return g;
 }
 for(const b of BUILDINGS)group(b.id,b.seed,(B,F,g,I)=>{
  const {rnd}=F,x0=b.x-b.w/2,x1=b.x+b.w/2,z0=b.z-b.d/2,z1=b.z+b.d/2,r=walls(B,F,b),out=OUT[b.side],put=(x,z,ry,make,y=0)=>F.within(x,y,z,ry,make);
  if(b.kind==='ruin'){
   debris(B,F,b);F.twigs(x0-.35,z1+.1,.9);put(x1+.42,z0+.4,0,()=>P.barrel(F,.95));put(x1+.5,z1-.35,.4,()=>P.crate(F,.34));
  }
  if(b.kind==='house'){
   gable(B,b,'x',1.28);
   roof(B,b,1.28,b.roof==='tile'?TILE:MOSSY,b.roof==='tile'?
    (s,u,v,r)=>s>0?Math.hypot((u-.62)/.30,(v-.36)/.46)<.95+r()*.2:Math.hypot((u-.3)/.2,(v-.4)/.3)<1:
    (s,u,v,r)=>s>0?Math.hypot((u-.44)/.32,(v-.42)/.42)<.9+r()*.35||u>.85&&v>.7:Math.hypot((u-.7)/.25,(v-.5)/.4)<1);
   planks(B,b,OLDWOOD);
   const inside=(x,z,ry,make,y=0)=>I.within(x,y,z,ry,make);
   // Interior abandonado, fora do caminho da porta.
   const flip=b.roof==='tile'?1:-1,wx=b.x-flip*(b.w/2-.68);
   inside(wx,z0+.62,.04,()=>{P.table(I,.92,.54,.56);I.within(-.22,.576,.05,0,()=>P.plate(I));I.within(.06,.576,-.12,.6,()=>P.mug(I));I.within(.30,.576,.02,0,()=>P.candle(I));});
   inside(wx+flip*.75,z0+.62,flip*1.3,()=>P.chair(I));inside(b.x-flip*1.1,z1-.62,.7,()=>P.chair(I,true));
   inside(x1-.58,flip>0?z0+.95:z1-1.0,0,()=>P.bed(I));
   inside(b.x+(flip>0?.25:-.2),z0+.42,0,()=>{P.stove(I);I.within(-.2,.535,.02,.4,()=>P.pot(I,1));});
   inside(flip>0?x0+.24:x0+.24,b.z+.35*flip+.55,PI/2,()=>P.shelf(I),1.02);
   I.box(1.0,.008,.62,b.x,.045,b.z+.42,{k:3,c:[0x8a5a44]},0,.12);for(const s of [-1,1])I.box(.05,.010,.62,b.x+s*.40,.047,b.z+.42+s*-.05,LINEN,0,.12);
   for(let i=0;i<10;i++){const x=b.x+(rnd()-.5)*(b.w-1),z=b.z+(rnd()-.4)*(b.d-1.4);F.wedge(.13+rnd()*.08,.045,.18,x,.055,z,b.roof==='tile'?TILE:MOSSY,.55,1,(rnd()-.5)*.3,rnd()*6,(rnd()-.5)*.3);}
   if(b.roof==='tile'){for(let j=0;j<6;j++)for(const [dx,dz,w,d] of [[-.105,-.105,.21,.21],[.105,-.105,.21,.21],[-.105,.105,.21,.21],[.105,.105,.21,.21]])if(j<5||dx<0)B.box(w-.008,.165,d-.008,x0+.7+dx,b.h+.98+j*.17,b.z-.55+dz,j%2?STONE:BRICK);B.box(.52,.07,.52,x0+.7,b.h+1.86,b.z-.55,STONE,.05,0,.06);}
   put(x1+.34,z1+.38,0,()=>P.barrel(F,1.1));put(x1+.62,z1-.25,0,()=>P.barrel(F,.95,true));
   put(x0-.24,z0+.6,PI/2,()=>P.tool(F,'hoe'));F.within(x1+.24,.10,b.z+1.0,-PI/2,()=>P.tool(F,'shovel'),-.12);
   F.tuft(x0-.3,z1+.2,.42);F.tuft(x0-.25,z0-.25,.5);
   for(let i=0;i<9;i++){const x=b.x+(rnd()-.5)*3.2;if(Math.abs(x-b.at)>.7)F.wedge(.20,.05,.18+rnd()*.06,x,.035,z1+.34+rnd()*.55,b.roof==='tile'?TILE:MOSSY,.55,1,(rnd()-.5)*.25,rnd()*6,(rnd()-.5)*.25);}
   if(b.porch){
    for(const x of [b.x-1.5,b.x+1.5]){B.box(.12,1.48,.12,x,.74,z1+1.1,WOOD);B.box(.19,.10,.19,x,.05,z1+1.1,STONE);B.beam([x,1.18,z1+1.1],[x-Math.sign(x-b.x)*.30,1.46,z1+1.1],.06,.06,WOOD);}
    B.box(3.25,.10,.10,b.x,1.47,z1+1.1,DARK);for(let i=0;i<5;i++)B.beam([b.x-1.45+i*.725,1.84,z1+.05],[b.x-1.45+i*.725,1.52,z1+1.22],.055,.07,DARK);
    for(let i=0;i<14;i++)for(let j=0;j<3;j++)if(!(i>6&&i<10&&j<2)&&!(i===2&&j===2))B.wedge(.235,.075,.47,b.x-1.5+i*.231,1.86-j*.118-.05,z1+.22+j*.40,MOSSY,.5,1,.29,(B.rnd()-.5)*.06,0);
    for(let i=0;i<7;i++)B.box(3.15,.035,.150,b.x,.035,z1+.25+i*.160,OLDWOOD);
    // Banco da varanda e a porta arrancada, caída no assoalho.
    put(x1-.42,z1+.38,0,()=>{F.box(.70,.035,.24,0,.32,0,WOOD);for(const x of [-.27,.27])F.box(.045,.31,.20,x,.155,0,DARK);});
    F.within(b.x-1.0,.08,z1+.98,.35,()=>F.within(0,0,0,0,()=>P.doorLeaf(F,.70,1.05,{broken:true}),-PI/2),0,.02);
   }
  }
  if(b.kind==='chapel'){
   gable(B,b,'z',1.65);
   roof(B,b,1.65,TILE,(s,u,v,r)=>u>.20&&u<.86&&v<.95-r()*.3||r()<.13,'z');
   // Lajotas de pedra; tesouras aparentes no telhado aberto.
   B.box(b.w-WALL,.02,b.d-WALL,b.x,.006,b.z,MORTAR);const nx=8,nz=12,tw=(b.w-WALL)/nx,td=(b.d-WALL)/nz;
   for(let i=0;i<nx;i++)for(let j=0;j<nz;j++)if(B.rnd()>.05)B.box(tw-.014,.024,td-.014,b.x+(i-3.5)*tw,.024+B.rnd()*.006,b.z+(j-5.5)*td,STONE,(B.rnd()-.5)*.015);
   for(const z of [b.z-1.1,b.z+1.1]){B.box(b.w,.12,.10,b.x,b.h-.02,z,DARK);B.box(.09,1.42,.09,b.x,b.h+.75,z,DARK);for(const s of [-1,1])B.beam([b.x+s*.06,b.h+.12,z],[b.x+s*.95,b.h+.82,z],.07,.07,DARK);}
   B.within(b.x,2.42,z0-WALL/2-.02,PI,()=>symbol(B));
   // Sineira vazia com o arco de pedra e a cruz torta.
   const top=b.h+1.65;for(const s of [-1,1])for(let j=0;j<3;j++)B.box(.17,.205,.27,b.x+s*.28,top-.10+j*.21,z0,STONE);
   for(let i=0;i<5;i++){const a=PI*(i+.5)/5;B.box(.19,.15,.27,b.x+Math.cos(a)*.27,top+.50+Math.sin(a)*.20,z0,STONE,0,0,a-PI/2);}
   B.pole([b.x-.24,top+.48,z0],[b.x+.24,top+.48,z0],.022,DARK,6);F.pole([b.x+.05,top+.47,z0],[b.x+.07,top+.12,z0],.008,STRAW,4);
   B.within(b.x+.01,top+.74,z0,0,()=>P.cross(B,.62,.38,.06,DARK),0,-.15);
   put(b.x,b.z+1.95,0,()=>P.altar(F));
   put(b.x+.02,b.z+1.90,.3,()=>P.lantern(F,{broken:true}),.69);for(const s of [-1,1])put(b.x+s*.46,b.z+1.98,0,()=>P.candle(F,s<0?.17:.09),.69);
   // Crucifixo alto na parede do fundo e dois nichos com imagens cobertas de pó.
   F.within(b.x,1.12,z1-WALL/2-.05,PI,()=>P.cross(F,1.08,.62,.085,DARK),0,.05);
   for(const s of [-1,1])F.within(b.x+s*1.22,1.05,z1-WALL/2-.10,PI,()=>{F.box(.42,.05,.24,0,0,0,STONE);F.box(.36,.62,.03,0,.33,-.07,MORTAR);for(const x of [-.19,.19])F.box(.05,.62,.10,x,.33,-.04,STONE);F.wedge(.46,.13,.14,0,.69,-.03,STONE,.45,.9);
    F.lathe([[0,0],[.085,0],[.065,.16],[.075,.24],[.030,.30]],8,0,.025,.03,PLASTER);if(s<0)F.lathe([[0,0],[.045,.03],[.045,.07],[0,.10]],8,0,.315,.03,PLASTER);});
   for(const [i,z] of [b.z-1.45,b.z-.55,b.z+.35].entries())for(const s of [-1,1]){if(i===1&&s>0){F.within(b.x+1.22,.24,z,.5,()=>P.pew(F),0,1.45);continue;}F.within(b.x+s*1.20,0,z,i===2?s*.10:0,()=>P.pew(F,1.05));}
   for(let i=0;i<9;i++){const s=i%2?-1:1;F.box(.5+rnd()*.6,.06,.07,b.x+s*(.85+rnd()*.6),.10+rnd()*.10,b.z+(rnd()-.5)*4,DARK,(rnd()-.5)*.2,rnd()*3,(rnd()-.5)*.25);}
   for(let i=0;i<26;i++){const s=i%2?-1:1;F.wedge(.13+rnd()*.08,.045,.18,b.x+s*(.6+rnd()*1.05),.06,b.z+(rnd()-.5)*4.6,TILE,.55,1,(rnd()-.5)*.35,rnd()*6,(rnd()-.5)*.35);}
   for(const x of [x0-.3,x1+.3])for(let i=0;i<4;i++)F.tuft(x,z0+.6+i*1.5,.5);
  }
  if(b.claws){
   // Folha da porta aberta contra a parede, com as marcas por cima das tábuas.
   const side=b.kind==='house'?-1:1,w=b.kind==='house'?.88:b.kind==='chapel'?1.0:.74,h=b.kind==='ruin'?1.14:1.56;
   B.within(r.along?b.at+side*(DOOR/2+w/2+.08)*1:r.line+out[0]*(WALL/2+.065),.03,r.along?r.line+out[1]*(WALL/2+.065):b.at-(DOOR/2+w/2+.02),facing(out),()=>{
    const hand=r.along?-side*out[1]:1;P.doorLeaf(B,w,h,{broken:b.kind==='ruin',handle:-hand});
    B.claws(-.02,h*.51,.062,b.kind==='ruin'?.72:.98,-.36);if(b.kind!=='ruin')F.claws(.10,h*.25,.063,.55,.30);
   });
  }
  if(b.shed){
   for(const z of [b.z-.9,b.z+.9]){B.box(.12,1.35,.12,x1+1.2,.68,z,WOOD);B.beam([x1+1.2,1.02,z],[x1+.92,1.36,z],.05,.05,WOOD);}B.box(.09,.09,2.1,x1+1.2,1.35,b.z,DARK);
   for(let i=0;i<9;i++)if(i!==5)B.box(1.42,.030,.235,x1+.62,1.45+(i%2)*.018,b.z-1.0+i*.25,OLDWOOD,0,(B.rnd()-.5)*.03,-.20);
   for(let i=0;i<10;i++){const row=i<4?0:i<7?1:2,k=i-[0,4,7][row],x=x1+.38+k*.165+row*.083,y=.085+row*.145;F.cyl(.080,.080,.60,8,x,y,b.z+.45,DARK,PI/2);for(const s of [-1,1])F.cyl(.066,.066,.008,8,x,y,b.z+.45+s*.301,STRAW,PI/2);}
   put(x1+.70,b.z-.45,.5,()=>P.axeStump(F));
  }
  if(b.id==='ruina-centro'){put(x1-.55,z0+.52,0,()=>P.stove(F));put(x0+.55,z0+.6,.4,()=>P.jug(F,1.15));}
  if(b.id==='ruina-leste'){put(x1-.6,z1-.95,PI,()=>P.bed(F));}
  if(b.id==='ruina-sul'){for(const [x,z] of [[.5,.6],[.85,.5],[.62,.95]])put(x0+x,z1-z,x*7,()=>P.sack(F,.95));}
  if(b.id==='ruina-oeste'){
   // Mesa sob a parede que resistiu, com o diário aberto na última página.
   const x=x0+.62,z=z0+.58;put(x,z,0,()=>{P.table(F,.84,.56,.56);F.within(.30,.576,-.16,0,()=>P.candle(F,.06));F.within(-.31,.576,-.15,.5,()=>P.mug(F));});
   put(x+.12,z+.70,2.9,()=>P.chair(F));
   put(x-.02,z+.04,.22,()=>{F.box(.52,.018,.37,0,.585,0,{k:3,c:[0x5a3526]});for(const s of [-1,1])for(let i=0;i<3;i++)F.box(.235-i*.006,.010,.335-i*.006,s*.121,.598+i*.009,0,LINEN,0,0,s*-.03);F.pole([.28,.585,.10],[.37,.60,-.08],.006,DARK,5,.002);});
   for(let i=0;i<4;i++)B.beam([x0+1.55+i*.36,1.02-i*.12,z0+.18],[x0+1.45+i*.45,.06,z0+.95+(i%2)*.25],.065,.075,DARK);
   const lines=['Ontem ouvimos','a voz de Clara','na trilha.','Clara estava','dormindo ao','meu lado.'];
   const page=(s,name)=>{const f=textFace(.225,.32,288,410,DIARIO,(c,w,h)=>{
    c.fillStyle='#dccfa9';c.fillRect(0,0,w,h);const q=c.createRadialGradient?.(w*.5,h*.45,h*.2,w*.5,h*.5,h*.72);if(q?.addColorStop){q.addColorStop(0,'rgba(120,85,40,0)');q.addColorStop(1,'rgba(110,72,30,.45)');c.fillStyle=q;c.fillRect(0,0,w,h);}
    c.strokeStyle='rgba(90,90,110,.22)';c.lineWidth=2;for(let i=0;i<8;i++){c.beginPath();c.moveTo(16,62+i*46);c.lineTo(w-16,62+i*46);c.stroke();}
    c.fillStyle='#2b2119';c.textAlign='left';c.font='41px "'+DIARIO+'",cursive';if(s>0)lines.forEach((t,i)=>c.fillText(t,20,56+i*46,w-34));
    else{c.strokeStyle='#4b3a2b';c.lineWidth=2.4;for(let i=0;i<7;i++){c.beginPath();c.moveTo(22,52+i*46);for(let k=22;k<w-24-(i===6?90:i*7%30);k+=5)c.lineTo(k,52+i*46+Math.sin(k*.9+i*3)*6*Math.sin(k*.13+i));c.stroke();}}
   },false);if(f){f.name=name;f.rotation.set(-PI/2,0,.22);const c=Math.cos(.22),n=Math.sin(.22);f.position.set(x-.02+s*.121*c,.630,z+.04-s*.121*n);g.add(f);signs.push({m:f,x:b.x,z:b.z});}};
   page(1,'Página de diário');page(-1,'Página anterior');
  }
 },b.x,b.z);
 group('poco',101,(B,F)=>{
  const {x,z}=WELL,n=11;B.within(x,0,z,0,()=>{
   for(let row=0;row<4;row++)for(let i=0;i<n;i++){const a=(i+row*.5)*2*PI/n;B.wedge(.285,.152,.18,Math.cos(a)*.47,.08+row*.158,Math.sin(a)*.47,STONE,.95,.95,0,-a+PI/2);}
   for(let i=0;i<n;i++)if(i!==3){const a=(i+.2)*2*PI/n;B.wedge(.30,.07,.25,Math.cos(a)*.47,.675,Math.sin(a)*.47,STONE,.93,.86,0,-a+PI/2);}
   B.cyl(.40,.40,.03,14,0,.22,0,{k:3,c:[0x18272b]});
   for(const s of [-1,1]){B.box(.09,1.52,.09,s*.56,.76,0,WOOD);B.beam([s*.56,1.22,0],[s*.56,1.50,.30],.045,.045,WOOD);B.beam([s*.56,1.22,0],[s*.56,1.50,-.30],.045,.045,WOOD);}
   // Sarilho com a corda enrolada, manivela e balde.
   B.cyl(.060,.060,1.02,9,0,1.05,0,DARK,0,PI/2);for(let i=0;i<7;i++)F.ring(.068,.012,-.10+i*.026,1.05,0,STRAW,0,PI/2,0,2*PI,10);
   F.pole([.60,1.05,0],[.70,1.05,0],.018,IRON,6);F.pole([.70,1.05,0],[.70,.86,.05],.016,IRON,6);F.pole([.70,.86,.05],[.83,.86,.05],.022,WOOD,7);
   F.pole([-.02,1.0,.06],[-.02,.62,.05],.010,STRAW,5);
   for(const s of [-1,1])for(let i=0;i<7;i++)if(s>0||i!==4)B.box(.195,.028,.60,-.60+i*.20,1.60+(i%2)*.014,s*.26,OLDWOOD,s*.58,(B.rnd()-.5)*.04);
   B.box(1.36,.06,.06,0,1.74,0,DARK);
   const bucket=(f,px,py,pz)=>f.within(px,py,pz,.4,()=>{for(let i=0;i<9;i++){const a=i*2*PI/9;f.beam([Math.cos(a)*.075,0,Math.sin(a)*.075],[Math.cos(a)*.10,.18,Math.sin(a)*.10],.066,.016,WOOD);}f.cyl(.075,.075,.015,9,0,.012,0,DARK);for(const [y,q] of [[.04,.091],[.145,.106]])f.cyl(q,q,.018,10,0,y,0,RUST);f.ring(.10,.006,0,.18,0,IRON,0,0,0,PI,9);});
   bucket(F,-.02,.36,.05);bucket(F,.92,0,.32);F.tuft(-.62,.2,.3);F.tuft(.3,-.66,.34);
  });
 },WELL.x,WELL.z);
 group('memorial',113,(B,F,g)=>{
  const x=-9.2,z=8.23,grave={k:2,c:[0xb9b7ab]};
  B.wedge(.90,.17,.40,x,.075,z,STONE,.96,.9);
  // Lápide de topo arredondado, com moldura em relevo.
  B.within(x,.15,z,PI,()=>{
   const shape=(w,h)=>{const s=new T.Shape();s.moveTo(-w/2,0);s.lineTo(w/2,0);s.lineTo(w/2,h-w*.30);s.absellipse(0,h-w*.30,w/2,w*.30,0,PI,false,0);return s;};
   B.add(new T.ExtrudeGeometry(shape(.68,.88),{depth:.13,bevelEnabled:true,bevelSize:.014,bevelThickness:.014,bevelSegments:1,curveSegments:9}).translate(0,0,-.065),grave,1);
   const rim=new T.Shape(shape(.62,.83).getPoints(9));rim.holes.push(new T.Path(shape(.565,.795).getPoints(9)));B.add(new T.ExtrudeGeometry(rim,{depth:.012,bevelEnabled:false}).translate(0,.022,.079),STONE,.8);
   for(let i=0;i<6;i++)F.blob(.035+F.rnd()*.03,(F.rnd()<.5?-1:1)*(.24+F.rnd()*.10),.03+F.rnd()*.20,.078,LEAF,.8);
  },.05,.03);
  // Cova cercada de pedras, terra afundada, vaso e flores secas.
  B.wedge(.66,.07,1.06,x,.025,z-.86,SOIL,.88,.92);for(let i=0;i<7;i++)for(const s of [-1,1])B.wedge(.13,.10,.155,x+s*.40,.04,z-.32-i*.172,STONE,.8,.85,0,(B.rnd()-.5)*.3);for(let i=0;i<5;i++)B.wedge(.155,.10,.13,x-.33+i*.165,.04,z-1.46,STONE,.8,.8,0,(B.rnd()-.5)*.3);
  F.within(x+.2,.05,z-.36,0,()=>P.flowers(F));F.within(x-.20,.055,z-.40,.3,()=>P.candle(F,.05));
  for(const s of [-1,1]){F.tuft(x+s*.55,z-.1,.36);F.twigs(x+s*.8,z+.35,.55);}for(let i=0;i<5;i++)F.tuft(x+(F.rnd()-.5)*.4,z-.65-F.rnd()*.6,.16,LEAF,3,.05);
  // Texto entalhado: sombra em cima e luz embaixo dão a profundidade do corte.
  const face=textFace(.56,.70,448,560,LAPIDE,(c,w,h)=>{
   c.textAlign='center';const cut=(draw)=>{for(const [dx,dy,color] of [[2.5,3,'rgba(255,252,238,.75)'],[-1.5,-2,'rgba(20,18,14,.9)'],[0,0,'#37342d']]){c.fillStyle=c.strokeStyle=color;c.save();c.translate(dx,dy);draw();c.restore();}};
   cut(()=>{c.fillRect(w/2-6,52,12,112);c.fillRect(w/2-36,84,72,12);});
   cut(()=>{c.font='700 84px "'+LAPIDE+'",serif';c.fillText('MORAES',w/2,272,w-36);});
   cut(()=>{c.fillRect(w/2-120,300,240,4);c.font='700 56px "'+LAPIDE+'",serif';c.fillText('11 de julho',w/2,374,w-40);c.fillText('de 1957',w/2,442,w-60);});
  });
  if(face){face.name='Lápide Moraes';const f=new T.Group();f.position.set(x,.15,z);f.rotation.set(.05,PI,.03);face.position.set(0,.42,.084);f.add(face);g.add(f);signs.push({m:face,x,z});}
 },-9.2,8.23);
 group('placa',127,(B,F,g)=>{
  const x=3.52,z=-10.5,tilt=-.10;
  for(const [s,h,a] of [[-1,1.24,.06],[1,1.06,-.13]]){B.within(x+s*.44,0,z,0,()=>{B.cyl(.050,.062,h,7,0,h/2-.05,0,DARK);B.cyl(.030,.052,.07,7,0,h-.015,0,DARK);},0,a);for(let i=0;i<4;i++)F.wedge(.16,.11,.15,x+s*.44+Math.cos(i*1.6)*.13,.04,z+Math.sin(i*1.6)*.12,STONE,.7,.7,0,i);}
  // Três tábuas de pontas lascadas, pregadas; o verso tem uma travessa.
  B.within(x,.88,z-.085,PI,()=>{
   for(let i=0;i<3;i++){const y=(1-i)*.222,w=[1.40,1.30,1.44][i],o=[0,.03,-.02][i];B.box(w,.212,.042,o,y,0,OLDWOOD,0,0,[0,.008,-.012][i],1.05);
    for(const s of [-1,1]){for(let k=0;k<4;k++)B.pole([o+s*(w/2-.01),y-.080+k*.053,0],[o+s*(w/2+.03+B.rnd()*.07),y-.080+k*.053,0],.022,OLDWOOD,4,.003);F.cyl(.014,.014,.014,6,s*.44,y+.045,.026,RUST,PI/2);F.cyl(.014,.014,.014,6,s*.43,y-.05,.026,RUST,PI/2);}}
   B.box(.07,.62,.03,-.12,0,-.036,DARK);F.claws(.56,.02,.0225,.40,-.3);
  },0,tilt);
  F.tuft(x-.6,z+.1,.4);F.tuft(x+.6,z-.1,.36);
  const face=textFace(1.22,.64,1000,524,PLACA,(c,w,h)=>{
   // Tinta escura gasta, à mão, uma linha por tábua, com falhas e um escorrido.
   c.textAlign='center';['NÃO RESPONDA','AO CHAMADO DA MATA','DEPOIS DO ANOITECER'].forEach((t,i)=>{c.save();c.translate(w/2,(i+.5)*h/3+42);c.rotate([-.008,.010,-.006][i]);c.font=[136,116,116][i]+'px "'+PLACA+'",cursive';c.fillStyle='rgba(235,205,150,.35)';c.fillText(t,3,4,w-60);c.fillStyle='#1d130c';c.fillText(t,0,0,w-60);c.restore();});
   c.fillStyle='#1d130c';for(const [a,b,l] of [[236,140,34],[640,315,40],[402,486,26]]){c.fillRect(a,b,5,l);c.beginPath();c.arc(a+2.5,b+l,4.5,0,7);c.fill();}
   c.globalCompositeOperation='destination-out';let s=7;for(let i=0;i<240;i++){s=(s*16807)%2147483647;const a=s%w;s=(s*16807)%2147483647;const b=s%h;c.globalAlpha=.35+(s%5)*.1;c.fillRect(a,b,18+s%52,1.6);}c.globalAlpha=1;c.globalCompositeOperation='source-over';
  });
  if(face){face.name='Aviso da mata';const f=new T.Group();f.position.set(x,.88,z-.085);f.rotation.set(0,PI,tilt);face.position.set(-.02,0,.0235);f.add(face);g.add(f);signs.push({m:face,x,z});}
 },3.52,-10.5);
 group('carroca',131,(B,F)=>{
  const x=-1.9,z=-2.3;B.within(x,0,z,0,()=>{
   B.within(0,.36,0,0,()=>{
    for(let i=0;i<5;i++)B.box(1.18,.032,.118,0,0,-.248+i*.124,OLDWOOD);for(const q of [-.45,.05,.45])B.box(.06,.06,.66,q,-.045,0,DARK);
    for(const s of [-1,1]){for(const q of [-.52,-.05,.52])B.box(.045,.34,.045,q,.13,s*.325,DARK);for(const y of [.09,.22])if(!(s<0&&y>.2))B.box(1.16,.095,.022,0,y,s*.300,WOOD);}
    B.box(.022,.21,.60,.58,.14,0,WOOD);B.cyl(.026,.026,.86,8,.16,-.09,0,IRON,PI/2);
    for(const s of [-1,1]){B.beam([-.45,-.05,s*.20],[-1.30,-.12,s*.16],.055,.055,WOOD);}B.pole([-1.20,-.115,-.24],[-1.20,-.115,.24],.022,WOOD,6);
    F.within(.25,.02,.06,.4,()=>P.sack(F,.85));for(let i=0;i<26;i++)F.box(.20+F.rnd()*.14,.010,.012,-.18+(F.rnd()-.5)*.5,.03+F.rnd()*.08,(F.rnd()-.5)*.44,STRAW,(F.rnd()-.5)*.5,F.rnd()*3,(F.rnd()-.5)*.5);
   },0,.16);
   B.within(.17,.318,.41,0,()=>P.wheel(B));F.within(.12,.06,-.66,.5,()=>P.wheel(F),PI/2);
   F.within(-.55,0,.62,.6,()=>P.crate(F,.28));
  });
 },-1.9,-2.3);
 FENCES.forEach((f,i)=>group('cerca-'+(i+1),200+i,(B)=>{
  const [[x0,z0],[x1,z1]]=f,len=Math.hypot(x1-x0,z1-z0),n=Math.max(1,Math.round(len/.95)),dx=(x1-x0)/n,dz=(z1-z0)/n,{rnd}=B;
  // Mourões roliços de ponta cortada e varas presas; algumas soltas de um lado.
  for(let k=0;k<=n;k++)B.within(x0+dx*k,0,z0+dz*k,rnd()*3,()=>{const h=.74+rnd()*.12;B.cyl(.050,.062,h,7,0,h/2-.05,0,DARK);B.cyl(.018,.050,.06,7,0,h-.02,0,OLDWOOD);},(rnd()-.5)*.18,(rnd()-.5)*.18);
  for(let k=0;k<n;k++)for(const y of [.30,.56]){if(rnd()<.17)continue;const drop=rnd()<.24?y-.06:0,a=[x0+dx*(k-.04),y+(rnd()-.5)*.05,z0+dz*(k-.04)];B.pole(a,[x0+dx*(k+1.04),y-drop+(rnd()-.5)*.05,z0+dz*(k+1.04)],.034,OLDWOOD,6,.024);}
 }));
 // Chão: caminhos, pedras e roças tomadas pelo mato. Não têm colisão.
 const G=builder(400),W=builder(401),ground=new T.Group();ground.name='povoado:chao';root.add(ground);
 const flat=material.clone();flat.map=null;flat.onBeforeCompile=material.onBeforeCompile;flat.customProgramCacheKey=material.customProgramCacheKey;flat.side=T.DoubleSide;flat.polygonOffset=true;flat.polygonOffsetFactor=0;flat.polygonOffsetUnits=-1;
 const strips=[],laid=[];
 for(const p of PATHS){
  const {g,curve}=ribbon(p.p,p.w,G.rnd,.014);strips.push(g);
  const n=Math.round(curve.getLength()*p.w*(p.w<.4?6:18));
  for(let i=0;i<n;i++){const t=curve.getPoint(G.rnd()),d=curve.getTangent(Math.min(1,G.rnd())),o=(G.rnd()-.5)*1.75*p.w,s=.13+G.rnd()*.13,px=t.x+d.z*o,pz=t.z-d.x*o;
   if(laid.some(q=>Math.hypot(q[0]-px,q[1]-pz)<(q[2]+s)*.98))continue;laid.push([px,pz,s]);
   const c=new T.CylinderGeometry(s*.94,s*1.06,.035,6+Math.floor(G.rnd()*2));c.scale(1,1,.72+G.rnd()*.3).rotateY(G.rnd()*3).translate(px,.022,pz);G.add(c,STONE,1.05);}
 }
 for(const f of FIELDS){
  const N=builder(410+f.w*10);
  const rows=Math.round(f.w/.48);G.box(f.w,.05,f.d,f.x,.012,f.z,SOIL,0,0,0,.95);
  for(let i=0;i<rows;i++){
   const x=f.x-f.w/2+f.w*(i+.5)/rows;G.box(.26,.10,f.d-.2,x,.05,f.z,SOIL);
   for(let z=f.z-f.d/2+.25;z<f.z+f.d/2-.1;z+=.32){
    const r=N.rnd();if(r<.22)continue;
    if(r<.55){N.tuft(x,z,.34,LEAF,3,.08);continue;}
    if(f.crop==='wheat')for(let k=0;k<3;k++){const u=x+(N.rnd()-.5)*.22,v=z+(N.rnd()-.5)*.22,h=.42+N.rnd()*.22,l=(N.rnd()-.5)*.5;N.within(u,.08,v,N.rnd()*6,()=>{N.pole([0,0,0],[0,h,0],.007,STRAW,3);N.wedge(.034,.12,.034,0,h+.05,0,STRAW,.35,.35);N.beam([0,h*.4,0],[.10,h*.62,0],.016,.004,STRAW);},0,l);}
    else if(f.crop==='corn')N.within(x,.08,z,0,()=>P.corn(N,.62+N.rnd()*.3));
    else N.blob(.09+N.rnd()*.07,x,.13,z,LEAF,.8);
   }
  }
  const crop=N.mesh(material,'povoado:roça');ground.add(crop);fine.push({m:crop,x:f.x,z:f.z,r:1});
 }
 // Postes com lampião, troncos caídos e mato junto às paredes.
 for(const [x,z,s] of [[1.75,-1.9,1],[-2.0,4.6,1]])G.within(x,0,z,0,()=>{G.cyl(.045,.062,1.78,7,0,.86,0,DARK);G.box(.62,.07,.07,-s*.25,1.62,0,WOOD);G.beam([0,1.36,0],[-s*.26,1.60,0],.045,.045,WOOD);G.ring(.020,.005,-s*.48,1.57,0,IRON,0,0,0,2*PI,8);G.within(-s*.48,1.24,0,.4,()=>P.lantern(G));for(let i=0;i<4;i++)G.wedge(.15,.10,.15,Math.cos(i*1.6)*.12,.04,Math.sin(i*1.6)*.12,STONE,.7,.7,0,i);},0,.04*s);
 for(const [x,z,r] of [[1.7,6.3,.5],[-1.2,8.8,2.2],[8.6,-9.9,.3]])G.within(x,.14,z,r,()=>{G.cyl(.125,.15,1.3,9,0,0,0,DARK,PI/2);for(const s of [-1,1]){G.cyl(.108,.108,.012,9,0,0,s*.652,STRAW,PI/2);G.ring(.055,.005,0,0,s*.660,WOOD,0,0,0,2*PI,9);}G.pole([.05,.06,.1],[.36,.34,.2],.035,DARK,5,.018);G.pole([-.06,.05,-.25],[-.22,.26,-.32],.028,DARK,5,.012);});
 for(let i=0;i<46;i++){const x=(W.rnd()-.5)*23,z=(W.rnd()-.5)*23;if(village.clears(site.x+x,site.z+z)&&W.rnd()<.75)continue;W.rnd()<.16?W.twigs(x,z,.8):W.tuft(x,z,.34+W.rnd()*.22,LEAF,5);}
 const paths=new T.Mesh(mergeGeometries(strips),flat);paths.name='povoado:caminhos';paths.renderOrder=-1;ground.add(paths);for(const g of strips)g.dispose();
 ground.add(G.mesh(material,'povoado:pedras e roças'));const weeds=W.mesh(material,'povoado:mato');ground.add(weeds);fine.push({m:weeds,x:0,z:0,r:9});
 const T1=ribbon(TRAIL,.42,G.rnd,.013),trail=new T.Mesh(T1.g,flat);trail.name='povoado:trilha';root.add(trail);
 for(const n of [paths,trail])n.userData.terrain=true;
 const v=new T.Vector3();
 return {root,groups,trail,material,
  update(camera,detail=1){
   v.set(site.x,0,site.z);const p=camera.position,d=p.distanceTo(v);root.visible=d<120;if(!root.visible)return;
   // Cada construção mostra os próprios detalhes quando a câmera chega perto dela.
   const reach=detail<.5?8:detail<1?10:12,show=(list,far)=>{for(const q of list)q.m.visible=Math.hypot(p.x-site.x-q.x,p.y,p.z-site.z-q.z)<far+(q.r??0);};
   show(fine,reach);show(signs,reach*1.3);
  }};
}
