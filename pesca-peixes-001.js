import * as T from 'three';

// Peixes em baixo polígono, com a boca na origem e o corpo para -z, em tamanho 1 (boca até a ponta da cauda).
// Perfil: [posição, dorso, barriga, meia largura]. Cor por face: paint(s, h, lado) com h de -1 (barriga) a 1 (dorso).
const C=h=>new T.Color(h),mix=(a,b,t)=>a.clone().lerp(b,Math.max(0,Math.min(1,t)));
const noise=(a,b)=>{const n=Math.sin(a*127.1+b*311.7)*43758.5;return n-Math.floor(n);};
const shades=(back,side,belly)=>{const [a,b,c]=[back,side,belly].map(C);return h=>h>.25?mix(b,a,(h-.25)*2.2):mix(b,c,(-h-.05)*1.9);};
const near=(s,list,w)=>list.some(v=>Math.abs(s-v)<w);
const SPECIES={
 lambari:{
  rings:[[0,.012,-.012,.010],[.06,.055,-.050,.030],[.16,.095,-.095,.045],[.32,.120,-.130,.052],[.50,.100,-.105,.042],[.66,.062,-.062,.026],[.80,.036,-.036,.013]],
  paint:(()=>{const g=shades('#71808a','#cfd8da','#f3f5f0'),line=C('#8fa9b4'),spot=C('#39434a');return (s,h)=>s>.20&&s<.25&&h>0&&h<.5?spot:h>-.12&&h<.18&&s>.2?line:g(h);})(),
  fin:'#e0a23e',tail:'#d9652f',dorsal:[[.34,.0],[.40,.115],[.50,.0]],anal:[[.50,0],[.56,-.085],[.72,0]],caudal:.15,fork:.55,eye:[.075,.016,.021]},
 tilapia:{
  rings:[[0,.014,-.014,.014],[.07,.085,-.062,.050],[.17,.155,-.110,.070],[.33,.205,-.145,.080],[.50,.185,-.135,.066],[.66,.110,-.095,.040],[.80,.060,-.060,.018]],
  paint:(()=>{const g=shades('#55625f','#98a39a','#e4e0cf'),bar=C('#67736e');return (s,h)=>near(s,[.28,.40,.52,.64],.022)&&h>-.45?bar:g(h);})(),
  fin:'#8c8279',tail:'#a5766a',dorsal:[[.22,0],[.27,.085],[.55,.10],[.72,.085],[.70,0]],anal:[[.52,0],[.60,-.085],[.74,-.055],[.74,0]],caudal:.15,fork:.08,eye:[.095,.030,.021]},
 traira:{
  rings:[[0,.026,-.022,.024],[.08,.055,-.045,.048],[.20,.078,-.068,.062],[.38,.088,-.085,.066],[.56,.080,-.074,.056],[.70,.062,-.056,.038],[.83,.048,-.046,.019]],
  paint:(()=>{const g=shades('#4b4031','#86714f','#d8cba9');return (s,h)=>g(h);})(),
  dots:{color:'#3a3023',n:30,size:[.010,.019],from:.14,to:.80,low:-.35,high:.95},
  fin:'#6e5c42',tail:'#5d4d38',dorsal:[[.42,0],[.46,.11],[.58,.085],[.60,0]],anal:[[.64,0],[.70,-.065],[.76,0]],caudal:.15,fork:-.35,eye:[.075,.028,.017],teeth:true},
 tucunare:{
  rings:[[0,.024,-.030,.020],[.08,.075,-.060,.046],[.20,.125,-.090,.066],[.36,.140,-.110,.072],[.54,.115,-.098,.058],[.69,.074,-.068,.034],[.82,.050,-.050,.018]],
  paint:(()=>{const g=shades('#5f7434','#c9b544','#f0e7c2'),bar=C('#2b2c22'),red=C('#d3672f');return (s,h)=>near(s,[.33,.49,.64],.030)&&h>-.1?bar:h<-.55&&s<.34?red:g(h);})(),
  fin:'#c5622f',tail:'#a98f3a',dorsal:[[.28,0],[.33,.075],[.46,.06],[.56,.095],[.70,.06],[.70,0]],anal:[[.60,0],[.66,-.07],[.76,0]],caudal:.16,fork:.05,eye:[.11,.040,.019],ocellus:true},
 dourado:{
  rings:[[0,.022,-.026,.020],[.08,.070,-.066,.046],[.20,.108,-.104,.062],[.36,.122,-.128,.066],[.54,.100,-.105,.052],[.69,.064,-.064,.030],[.82,.042,-.042,.016]],
  paint:(()=>{const g=shades('#a3741c','#e9b231','#f8e2a0'),line=C('#c98f22');return (s,h)=>s>.2&&h>-.3&&h<.9&&Math.round(h*7)%2?mix(g(h),line,.55):g(h);})(),
  fin:'#e2822a',tail:'#dd7a26',dorsal:[[.40,0],[.45,.095],[.55,.05],[.56,0]],anal:[[.58,0],[.63,-.085],[.78,-.03],[.78,0]],caudal:.18,fork:.55,eye:[.085,.024,.018],stripe:'#33291c',teeth:true},
 pintado:{
  rings:[[0,.014,-.016,.050],[.07,.030,-.026,.062],[.18,.052,-.044,.074],[.34,.078,-.066,.078],[.52,.066,-.062,.056],[.68,.046,-.044,.034],[.83,.032,-.032,.016]],
  paint:(()=>{const g=shades('#5d6668','#98a09c','#eeebe0');return (s,h)=>g(h);})(),
  dots:{color:'#20262a',n:44,size:[.007,.012],from:.16,to:.81,low:-.25,high:.92},
  fin:'#7f8783',tail:'#6f7875',dorsal:[[.34,0],[.38,.12],[.48,.03],[.48,0]],anal:[[.66,0],[.70,-.05],[.76,0]],caudal:.17,fork:.60,eye:[.115,.022,.012],barbels:true,spots:true}
};
const RINGS=26,SIDES=14;
function profile(rings,s){
 let i=0;while(i<rings.length-2&&s>rings[i+1][0])i++;
 const a=rings[i],b=rings[i+1],u=(s-a[0])/(b[0]-a[0]),p=rings[Math.max(0,i-1)],n=rings[Math.min(rings.length-1,i+2)],h=b[0]-a[0];
 return [1,2,3].map(k=>{const m0=(b[k]-p[k])/Math.max(.001,b[0]-p[0])*h,m1=(n[k]-a[k])/Math.max(.001,n[0]-a[0])*h,w=u*u*(3-2*u);return a[k]*(1-w)+b[k]*w+u*(1-u)*((1-u)*m0-u*m1);});
}
const made={};
function shape(id){
 if(made[id])return made[id];
 const F=SPECIES[id],pos=[],col=[],end=F.rings.at(-1)[0];
 const tri=(a,b,c,k)=>{pos.push(...a,...b,...c);for(let i=0;i<3;i++)col.push(k.r,k.g,k.b);};
 const quad=(a,b,c,d,k)=>{tri(a,b,c,k);tri(a,c,d,k);};
 const rows=Array.from({length:RINGS+1},(_,r)=>{
  const s=end*(r/RINGS)**1.25,[top,bottom,w]=profile(F.rings,s);
  return {s,at:Array.from({length:SIDES},(_,j)=>{const a=j/SIDES*Math.PI*2,y=Math.cos(a);return [Math.sin(a)*w*(1-.10*Math.abs(y)),y>0?y*top:-y*bottom,-s];})};
 });
 const shade=(r,j,c)=>c.clone().multiplyScalar(.95+.10*noise(r*3.1,Math.min(j,SIDES-1-j)));
 for(let r=0;r<RINGS;r++)for(let j=0;j<SIDES;j++){
  const k=(j+1)%SIDES,h=Math.cos((j+.5)/SIDES*Math.PI*2);quad(rows[r].at[j],rows[r].at[k],rows[r+1].at[k],rows[r+1].at[j],shade(r,j,F.paint((rows[r].s+rows[r+1].s)/2,h)));
 }
 const cap=rows.at(-1).at;for(let j=1;j<SIDES-1;j++)tri(cap[0],cap[j],cap[j+1],C(F.tail));
 // Nadadeiras: lâminas com as duas faces. Base no corpo, ponta para fora.
 const blade=(pts,k)=>{for(let i=1;i<pts.length-1;i++){const q=C(k).multiplyScalar(1-.10*(i%2));tri(pts[0],pts[i],pts[i+1],q);tri(pts[0],pts[i+1],pts[i],q);}};
 const edge=(list,side)=>{
  const base=s=>profile(F.rings,Math.min(end,s))[side>0?0:1],pts=list.map(([s,y])=>[0,base(s)+y-(y?0:side*.012),-s]);
  // A base acompanha o dorso.
  const a=list[0][0],b=list.at(-1)[0];
  for(let i=0;i<pts.length-1;i++){const foot=j=>{const s=a+(b-a)*j/(pts.length-1);return [0,base(s)-side*.012,-s];},q=C(F.fin).multiplyScalar(1-.12*(i%2));quad(foot(i),pts[i],pts[i+1],foot(i+1),q);quad(foot(i+1),pts[i+1],pts[i],foot(i),q);}
 };
 edge(F.dorsal,1);edge(F.anal,-1);
 const [t0,b0]=profile(F.rings,end),L=1-end,H=F.caudal,notch=-end-L*(1-Math.max(-.2,F.fork));
 const tail=[[0,0,-end+.02],[0,t0*.9,-end+.015],[0,H*.72,-end-L*.62],[0,H,-1],[0,H*.45,F.fork>.2?(-1+notch)/2:-1+.01*F.fork],[0,0,F.fork>.2?notch:-1+(F.fork>0?L*F.fork:F.fork*.03)],[0,-H*.45,F.fork>.2?(-1+notch)/2:-1+.01*F.fork],[0,-H,-1],[0,-H*.72,-end-L*.62],[0,b0*.9,-end+.015]];
 blade(tail,F.tail);
 const plate=(y0,y1,z0,z1,k)=>{for(const x of [.0025,-.0025]){const q=[[x,y0,z0],[x,y1,z0],[x,y1,z1],[x,y0,z1]];quad(...q,C(k));quad(...q.reverse(),C(k));}};
 if(F.stripe)plate(-.014,.014,-end-.005,notch-.002,F.stripe);
 if(F.spots)for(const [y,z] of [[.05,.5],[-.05,.5],[.09,.75],[-.09,.75],[.03,.25],[-.02,.3]])plate(y-.009,y+.009,-end-L*z,-end-L*z-.018,'#23282a');
 if(F.ocellus){plate(-.030,.030,-end-.02,-end-.08,'#d9b93e');for(const x of [.005,-.005]){const q=[[x,-.018,-end-.032],[x,.018,-end-.032],[x,.018,-end-.068],[x,-.018,-end-.068]];quad(...q,C('#22211c'));quad(...q.reverse(),C('#22211c'));}}
 // Pintas: seis lados, coladas na pele. Os dois lados não são iguais, como no peixe de verdade.
 const skin=(s,a,out=.0016)=>{const [top,bottom,w]=profile(F.rings,s),y=Math.cos(a),x=Math.sin(a)*w*(1-.10*Math.abs(y));return [x+Math.sign(x)*out,(y>0?y*top:-y*bottom)+y*out,-s];};
 if(F.dots){
  const D=F.dots,put=[];
  for(let i=0,tries=0;i<D.n&&tries<600;tries++){
   const s=D.from+(D.to-D.from)*noise(tries,1),h=D.low+(D.high-D.low)*noise(tries,2),side=tries%2?1:-1,r=D.size[0]+(D.size[1]-D.size[0])*noise(tries,3),a=side*Math.acos(h);
   const at=skin(s,a);if(put.some(q=>q.side===side&&Math.hypot(q.at[1]-at[1],q.at[2]-at[2])<r*2.6))continue;
   put.push({side,at});i++;const [top,bottom,w]=profile(F.rings,s),grow=r/Math.hypot(Math.cos(a)*w,Math.sin(a)*(h>0?top:bottom));
   const ring=Array.from({length:6},(_,j)=>{const b=j/6*Math.PI*2,u=.8+.35*noise(tries,j+5);return skin(s+Math.cos(b)*r*u,a+side*Math.sin(b)*grow*u);}),mid=skin(s,a,.0030);
   for(let j=0;j<6;j++){const b=ring[j],c=ring[(j+1)%6];tri(mid,b,c,C(D.color));tri(mid,c,b,C(D.color));}
  }
 }
 for(const x of [1,-1]){
  // Peitoral e pélvica
  const [,low,w]=profile(F.rings,.24),p=[x*w*.9,low*.45,-.235],q=C(F.fin);
  for(const f of [[p,[x*(w+.055),low*.75,-.33],[x*(w+.02),low*.95,-.36]],[[x*.012,low*.96,-.36],[x*.05,low-.055,-.43],[x*.02,low-.01,-.44]]]){tri(...f,q);tri(f[0],f[2],f[1],q);}
  // Olho: aro claro, pupila e brilho
  const [s,y,r]=F.eye,[top,bot,ew]=profile(F.rings,s),k=y/(y>0?top:-bot),ex=(ew+profile(F.rings,s+r)[2])/2*Math.sqrt(Math.max(.1,1-k*k))*(1-.1*Math.abs(k));
  const disc=(rad,out,c,n=8,dy=0)=>{for(let i=0;i<n;i++){const a=i/n*Math.PI*2,b=(i+1)/n*Math.PI*2,m=[x*(ex+out+rad*.25),y+dy,-s],e=v=>[x*(ex+out-rad*.12),y+dy+Math.cos(v)*rad,-s+Math.sin(v)*rad];x<0?tri(m,e(b),e(a),C(c)):tri(m,e(a),e(b),C(c));}};
  disc(r,.001,'#e9dfb8');disc(r*.62,r*.22,'#15181a');disc(r*.2,r*.50,'#ffffff',5,r*.22);
  // Guelra
  const gs=.19,[gt,gb,gw]=profile(F.rings,gs),g=v=>[x*(gw*Math.sqrt(1-v*v*.9)+.002),v>0?v*gt:-v*gb,-gs-.02*(1-v*v)];
  for(let i=-3;i<3;i++){const a=g(i/4),b=g((i+1)/4),c=[b[0],b[1],b[2]-.010],d=[a[0],a[1],a[2]-.010],k=F.paint(.1,0).clone().multiplyScalar(.62);quad(a,b,c,d,k);quad(d,c,b,a,k);}
  // Boca
  {const m=v=>{const [,lo,mw]=profile(F.rings,v);return [x*(mw*.98+.002),lo*.35,-v];},k=C('#3a2a26');for(const v of [.004,.030]){const a=m(v),b=m(v+.026);quad(a,b,[b[0],b[1]-.007,b[2]],[a[0],a[1]-.007,a[2]],k);quad([a[0],a[1]-.007,a[2]],[b[0],b[1]-.007,b[2]],b,a,k);}}
  if(F.teeth)for(const v of [.012,.024,.036]){const [,lo,mw]=profile(F.rings,v),a=[x*(mw+.003),lo*.35,-v],f=[a,[a[0],a[1],a[2]-.007],[a[0],a[1]-.013,a[2]-.0035]];tri(...f,C('#f5f0df'));tri(f[0],f[2],f[1],C('#f5f0df'));}
  // Barbilhões do pintado
  if(F.barbels)for(const [y,z,l] of [[0,-.03,.26],[-.018,-.06,.16]]){const a=[x*.055,y,z],b=[x*(.055+l*.34),y-.035,z-l*.55],c=[x*(.055+l*.30),y-.05,z-l];for(const [p,q,t] of [[a,b,.0055],[b,c,.0035]])for(const f of [[0,1],[1,0]]){const u=[p[0],p[1]+t*(f[0]?1:-1),p[2]],v=[p[0]+t*(f[0]?1:-1),p[1],p[2]];tri(u,v,q,C('#444b4c'));tri(u,q,v,C('#444b4c'));}}
 }
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('color',new T.Float32BufferAttribute(col,3));
 // As cores acima são de tela; o material trabalha em luz linear.
 return made[id]=g;
}
// root na boca. swim(t, força) ondula o corpo da cabeça para a cauda.
export function createFish(id){
 const base=shape(id),geometry=base.clone(),rest=base.attributes.position.array;geometry.computeVertexNormals();
 const mesh=new T.Mesh(geometry,new T.MeshStandardMaterial({vertexColors:true,roughness:.42,metalness:.12,flatShading:true})),root=new T.Group();
 mesh.frustumCulled=false;mesh.castShadow=true;root.name='Peixe · '+id;root.add(mesh);
 return {root,mesh,swim(time,power){
  const p=geometry.attributes.position;
  for(let i=0;i<p.count;i++){const s=-rest[i*3+2];p.array[i*3]=rest[i*3]+Math.sin(time-s*3.2)*power*s*s;}
  p.needsUpdate=true;
 }};
}
export const FISH_SHAPES=Object.keys(SPECIES);
