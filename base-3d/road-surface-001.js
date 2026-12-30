// The public grid remains authoritative for routing, land ownership and saves.
// Trace its connected runs once, then draw a continuous strip in local road space.
const mix=(a,b,t)=>a+(b-a)*t;
const clamp=x=>Math.max(0,Math.min(1,x));
const TAU=Math.PI*2;
function random(seed){
 return ()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296;};
}

// Periodic in the direction of travel. Linear interpolation on triangles gives
// the clay its shallow facets without tessellating the entire map.
function facets(cols,rows,rng){
 const stride=cols+1,grid=Float32Array.from({length:stride*rows},()=>rng()-.5);
 return (u,v)=>{
  const x=u*cols,y=v*rows,i=Math.floor(x),j=Math.floor(y),a=x-i,b=y-j;
  const p=j*stride+i,q=((j+1)%rows)*stride+i;
  return a+b<1?grid[p]*(1-a-b)+grid[p+1]*a+grid[q]*b:
   grid[q+1]*(a+b-1)+grid[q]*(1-a)+grid[p+1]*(1-b);
 };
}
let clay;
export function roadGrain(){
 if(clay)return clay;
 const width=256,height=1024,data=new Uint8Array(width*height*4),rng=random(612);
 const plane=facets(13,26,rng),dust=facets(42,84,rng),streak=facets(55,9,rng);
 for(let j=0;j<height;j++){
  const v=j/height;
  for(let i=0;i<width;i++){
   const u=(i+.5)/width,x=2*u-1,d=Math.abs(x),a=plane(u,v),b=dust(u,v),s=streak(u,v);
   const edge=clamp((d-.69+b*.09+a*.14)*3.6);
   const r=d-.414+.012*s,track=Math.abs(r);
   const pressure=.72+.25*Math.sin(TAU*(v*3+x))+.32*a;
   const lug=clamp((Math.sin(TAU*(v*88-track*7.4))-.12)*2);
   const print=pressure*(clamp((.082-track)*22)*(5+lug*14)+
    clamp(1-Math.abs(r+.061)*92)*28+clamp(1-Math.abs(r-.060)*108)*15);
   const tone=22*a+11*b+17*s+7*(rng()-.5)-print-27*edge-8*clamp(1-track*6);
   const k=(j*width+i)*4;
   data[k]=185+tone;data[k+1]=132+tone-4*edge;data[k+2]=95+tone-2*edge;
   data[k+3]=255*clamp((1-d+.045*b+.025*s)*17);
  }
 }
 return clay={data,width,height};
}

function runs(core,apron){
 const {W,publicRoads}=core,spine=new Set(publicRoads.spine.filter(i=>!apron.has(i)));
 const graph=new Map(),paths=[];
 for(const i of spine){
  const x=i%W;
  graph.set(i,[i-W,i+W,...(x?[i-1]:[]),...(x<W-1?[i+1]:[])].filter(n=>spine.has(n)));
 }
 // Pair opposite arms at a T. The side road ends under the through road.
 function next(i,from){
  const adj=graph.get(i);
  if(adj.length===2)return adj.find(j=>j!==from);
  if(adj.includes(i+i-from))return i+i-from;
 }
 const seen=new Set(),key=(a,b)=>Math.min(a,b)*core.W*core.H+Math.max(a,b);
 function trace(a,b){
  if(seen.has(key(a,b)))return;
  const ids=[a];
  while(b!==undefined&&!seen.has(key(a,b))){
   seen.add(key(a,b));ids.push(b);
   [a,b]=[b,next(b,a)];
  }
  paths.push(ids.map(i=>({...core.coords(i),i,degree:graph.get(i).length})));
 }
 for(const [i,adj] of graph)for(const j of adj)if(next(i,j)===undefined)trace(i,j);
 for(const [i,adj] of graph)for(const j of adj)trace(i,j); // closed circuits
 return paths;
}

function rowsFor(path,gate){
 let line=path;
 for(let k=0;k<7;k++)line=line.map((p,i)=>{
  if(p.degree!==2||!i||i===line.length-1)return p;
  const a=line[i-1],b=line[i+1];
  return {...p,x:(a.x+p.x*2+b.x)/4,z:(a.z+p.z*2+b.z)/4};
 });
 const phase=line[0].i%53;
 line=line.map((p,i)=>{
  if(!i||i===line.length-1)return p;
  const a=line[i-1],b=line[i+1],dx=b.x-a.x,dz=b.z-a.z;
  const t=i+phase,f=clamp(Math.min(i,line.length-1-i)/3);
  const shift=p.degree===2?f*(.285*Math.sin(.32*t)+.117*Math.sin(.63*t+1))/Math.max(.1,Math.hypot(dx,dz)):0;
  // Keep even the outside corner of a tight grid turn on compacted soil.
  const x=p.x+shift*dz,z=p.z-shift*dx,origin=path[i];
  const weight=.82/Math.max(.82,Math.hypot(x-origin.x,z-origin.z));
  return {...p,x:mix(origin.x,x,weight),z:mix(origin.z,z,weight)};
 });
 // Extend to the lot boundary, without moving the junctions.
 for(const i of [0,line.length-1]){
  const p=line[i],q=line[i===0?1:i-1];
  if(p.degree!==1)continue;
  const d=.54/Math.hypot(p.x-q.x,p.z-q.z);
  line[i]={...p,x:p.x+(p.x-q.x)*d,z:p.z+(p.z-q.z)*d};
 }
 const rows=[];
 for(let i=0;i<line.length-1;i++){
  const p=line[i],q=line[i+1],a=line[i-1]||p,b=line[i+2]||q;
  for(let j=0;j<3;j++){
   const t=j/3;
   const cubic=(a,p,q,b)=>mix(p,q,t)+.5*t*(1-t)*((1-t)*(2*p-a-q)+t*(2*q-p-b));
   rows.push({x:cubic(a.x,p.x,q.x,b.x),z:cubic(a.z,p.z,q.z,b.z)});
  }
 }
 rows.push({...line.at(-1)});
 let length=0;
 for(const [i,p] of rows.entries()){
  const a=rows[i-1]||p,b=rows[i+1]||p,dx=b.x-a.x,dz=b.z-a.z;
  const len=Math.hypot(dx,dz)||1;
  length+=Math.hypot(p.x-a.x,p.z-a.z);
  p.nx=dz/len;p.nz=-dx/len;p.s=length;
  p.flare=gate?clamp(1-Math.hypot(p.x-gate.x,p.z-gate.z)/4):0;
 }
 return rows;
}

const profile=[-1,-.91,-.68,-.51,-.41,-.31,0,.31,.41,.51,.68,.91,1];
export function buildRoadSurface(core,apron=new Set(),gate=null){
 const chunks=new Map();
 function chunk(p,detail){
  const key=[Math.floor(p.x/20),Math.floor(p.z/20),detail].join('/');
  if(!chunks.has(key))chunks.set(key,{points:[],colors:[],uv:[],cells:[],tri:[],detail});
  return chunks.get(key);
 }
 const junctions=new Set(),spine=new Set(core.publicRoads.spine);
 for(const i of spine){
  const {x,z}=core.coords(i);
  if([i-1,i+1,i-core.W,i+core.W].filter(j=>spine.has(j)).length>2){
   for(let u=x-2;u<=x+2;u++)for(let v=z-2;v<=z+2;v++)
    if(Math.hypot(x-u,z-v)<=2.3)junctions.add(core.idx(u,v));
  }
 }
 const at=(x,z)=>core.idx(Math.round(x),Math.round(z));
 for(const path of runs(core,apron)){
  const rows=rowsFor(path,gate),rng=random(path[0].i+357);
  const phase=path[0].i%71;
  let last=null,base=0;
  function strip(c,p){
   const start=c.points.length/3,t=p.s+phase;
   const join=Math.min(path[0].degree>2?p.s:Infinity,path.at(-1).degree>2?rows.at(-1).s-p.s:Infinity);
   const blend=clamp((2.25-join)/1.8);
   const wet=core.waterAt(at(p.x,p.z));
   const tone=wet?.48+.13*(Math.floor(p.s*3)%2):1+.052*Math.sin(t*1.4)+.054*Math.sin(t*.7);
   for(const u of profile){
    const d=Math.abs(u),edge=d>.8?(d-.8)*5:0;
    const margin=.078*Math.sin(t*2.2+u*4)+.094*(rng()-.5);
    const w=u*(1.12+.057*Math.sin(t*1.03)+p.flare*1.26+edge*(margin+.61*blend*blend));
    const x=p.x+p.nx*w,z=p.z+p.nz*w;
    const y=.014-.012*blend+.015*(1-d*d)-(d===.41?.008*(1-blend):0)+.002*Math.sin(t*3+u);
    c.points.push(x,y,z);c.cells.push(x,z);
    const v=tone+blend*(d===.41?.31:.12*edge)+.046*Math.cos(t*2+u*6);
    c.colors.push(v,v,wet?v*1.16:v);c.uv.push(.5+.5*u,t/9);
   }
   return start;
  }
  // Row perturbations must be identical on both sides of a chunk boundary.
  for(let i=1;i<rows.length;i++){
   const a=rows[i-1],p=rows[i],c=chunk(a,false);
   if(c!==last){
    if(!last)base=strip(c,a);
    else{
     const n=profile.length;base=c.points.length/3;
     for(const [key,size] of [['points',3],['colors',3],['cells',2],['uv',2]])
      c[key].push(...last[key].slice(-n*size));
    }
   }
   const end=strip(c,p);
   for(let j=0;j<profile.length-1;j++){
    const l=base+j,r=end+j;c.tri.push(l,r,l+1,l+1,r,r+1);
   }
   last=c;base=end;
   if(p.s<1.5||rows.at(-1).s-p.s<1.5||p.flare||junctions.has(at(p.x,p.z))||core.waterAt(at(p.x,p.z)))continue;
   for(const side of [-1,1]){
    const shift=side*(1.12+.37*rng()),x=p.x+p.nx*shift,z=p.z+p.nz*shift;
    if(core.waterAt(at(x,z))||rng()<.26)continue;
    verge(chunk(p,true),x,z,p,side,rng);
   }
  }
 }
 return [...chunks.values()];
}

// One batched, pre-shaded verge per sector. All vertices of an object sample
// the same ground cell so a shovel removes the whole plant, including its foot.
function verge(c,x,z,p,side,rng){
 let cx=x,cz=z;
 const tri=(...ids)=>c.tri.push(...ids);
 function point(a,h,b,color,light=1,alpha=1){
  c.points.push(a,h,b);c.cells.push(cx,cz);
  c.colors.push(color[0]*light,color[1]*light,color[2]*light,alpha);
  return c.points.length/3-1;
 }
 function angle(i,n){return TAU*i/n;}
 function crown(a,b,y,r,h,color){
  const n=5,tip=point(a+r*.1,y+h,b-r*.18,color,1.24),first=tip+1;
  for(let i=0;i<n;i++){
   const t=angle(i,n),dx=r*Math.cos(t),dz=r*Math.sin(t);
   const light=.66+.27*Math.cos(t)+.47*rng();
   const j=point(a+dx,y,b+dz,color,.44*light);
   point(a+dx*.76,y+h*(.45+rng()*.42),b+dz*.76,color,light);
   const k=first+2*((i+1)%n);
   tri(j,j+1,k,k,j+1,k+1,j+1,tip,k+1);
  }
 }
 const choice=rng(),size=.66+.66*rng();
 // A soft foot remains visible even with dynamic shadows switched off.
 const radius=(choice<.12?.2:choice<.22?.30:.18)*size;
 const shade=[.032,.026,.009],foot=point(x-.024,.023,z+.023,shade,1,.63);
 for(let i=0;i<7;i++){
  const t=angle(i,7);
  const j=point(x-.04+radius*Math.cos(t),.022,z+.03+radius*Math.sin(t),shade,1,0);
  tri(foot,j,foot+1+(i+1)%7);
 }
 const rock=rng()<.5?[.38,.30,.21]:[.31,.30,.26];
 if(choice<.12){
  crown(x,z,.009,.134*size,.15*size,rock);
  crown(x+.13,z-.08,.01,.064*size,.05*size,rock);
 }else if(choice<.22){
  for(let k=0;k<5;k++){
   const t=angle(k,5),s=size*(.65+.35*rng());
   crown(x+.117*Math.cos(t),z+.119*Math.sin(t),.015,.143*s,.23*s,[.14,.236,.04]);
  }
  crown(x,z,.115,.166*size,.224*size,[.24,.34,.064]);
 }else if(choice<.257){
  const bark=[.14,.072,.034];
  function stick(x,z,dx,dz,r){
   const w=r/Math.hypot(dx,dz);
   const j=point(x-dz*w,.031,z+dx*w,bark,.59);
   point(x+dz*w,.031,z-dx*w,bark);point(x,.033+r*1.4,z,bark,1.52);
   point(x+dx,.037,z+dz,bark,.76);tri(j,j+2,j+3,j+2,j+1,j+3);
  }
  const dx=side*(-.39*p.nx+.52*p.nz),dz=side*(-.39*p.nz-.52*p.nx);
  stick(x,z,dx,dz,.03);stick(x+dx*.43,z+dz*.43,dx*.42+dz*.33,dz*.42-dx*.33,.019);
 }else{
  const leaf=rng()<.5?[.22,.298,.048]:[.119,.183,.023];
  for(let i=0;i<10;i++){
   const t=angle(i,10)+rng()*.45,dx=Math.cos(t),dz=Math.sin(t);
   const len=(.073+.14*rng())*size,h=(.115+.23*rng())*size;
   const a=x+.043*dx,b=z+.043*dz;
   const j=point(a-.03*dz,.009,b+.03*dx,leaf,.37);
   point(a+.03*dz,.009,b-.03*dx,leaf,.58);
   point(a+dx*len*.36,h*.63,b+dz*len*.36,leaf,1.13);
   point(a+dx*len,h,b+dz*len,leaf,1.63);
   tri(j,j+1,j+2,j,j+2,j+3);
  }
 }
 if(rng()<.37){
  const shift=side*(.13+rng()*.54);
  cx=x-shift*p.nx;cz=z-shift*p.nz;
  crown(cx,cz,.019,.015+.033*rng(),.018+.044*rng(),rock);
 }
}
