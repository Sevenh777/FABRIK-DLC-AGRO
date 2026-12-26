// Ruínas do antigo povoado: planta, colisão e textos. Sem Three.js.
// Coordenadas locais com origem no centro da reserva do mapa; norte = -z.
// O povoado não grava nada no save. No Sandbox, cada construção pode ser demolida.
export const RESERVE=12,WALL=.26,DOOR=1.12;

// side: lado da porta; at: posição da porta ao longo da parede.
export const BUILDINGS=Object.freeze([
 {id:'casa-telha',kind:'house',x:-4.8,z:-7.2,w:4.1,d:3.4,h:1.95,side:'s',at:-4.0,windows:[['s',-6.12,1],['e',-7.2],['w',-7.2]],roof:'tile',seed:11,claws:true},
 {id:'casa-musgo',kind:'house',x:6.6,z:-7.4,w:3.8,d:3.4,h:1.9,side:'s',at:6.0,windows:[['s',7.6,-1],['e',-7.4],['n',6.4]],roof:'moss',porch:true,seed:23},
 {id:'ruina-oeste',kind:'ruin',x:-7.6,z:-.8,w:3.8,d:3.2,h:1.75,side:'e',at:-.8,peak:'nw',seed:31,claws:true},
 {id:'ruina-centro',kind:'ruin',x:5.3,z:-1.5,w:3.4,d:3.0,h:1.65,side:'s',at:5.3,peak:'ne',seed:47},
 {id:'ruina-leste',kind:'ruin',x:9.4,z:5.7,w:3.3,d:3.2,h:1.7,side:'n',at:9.2,peak:'se',seed:59},
 {id:'ruina-sul',kind:'ruin',x:4.4,z:7.0,w:3.2,d:3.0,h:1.8,side:'n',at:4.4,peak:'sw',shed:true,seed:67},
 {id:'capela',kind:'chapel',x:-4.6,z:7.5,w:4.0,d:6.0,h:2.35,side:'n',at:-4.6,windows:[['w',6.2],['w',8.6],['e',6.2],['e',8.6]],seed:83,claws:true}
]);
export const WELL=Object.freeze({x:1.8,z:3.4,r:.56});
export const FIELDS=Object.freeze([
 {x:-9.9,z:-6.6,w:2.8,d:3.6,crop:'wheat'},{x:10.6,z:-2.0,w:2.4,d:3.4,crop:'corn'},{x:-.6,z:-9.4,w:2.0,d:2.6,crop:'weeds'}
]);
// Trechos de cerca: a -> b. Os vãos são as partes que já caíram.
export const FENCES=Object.freeze([
 [[-11.7,-8.7],[-8.1,-8.7]],[[-11.7,-8.7],[-11.7,-4.5]],[[-8.1,-6.6],[-8.1,-4.5]],
 [[9.0,-4.1],[11.9,-4.1]],[[11.9,-4.1],[11.9,.1]],
 [[5.2,-11.3],[8.0,-11.3]],[[-2.2,-11.4],[-6.0,-11.4]],
 [[7.4,9.6],[11.7,9.6]],[[-11.3,6.3],[-11.3,10.8]],[[-10.6,11.3],[-7.4,11.3]]
]);
export const PATHS=Object.freeze([
 {w:.78,p:[[1.8,-12.4],[1.3,-8.2],[.1,-4.2],[.5,-.4],[-.5,3.0],[-3.2,3.5],[-4.6,4.3]]},
 {w:.58,p:[[.2,-4.3],[-2.0,-4.5],[-4.0,-5.3]]},{w:.58,p:[[.2,-4.3],[3.2,-4.3],[6.0,-4.5]]},
 {w:.55,p:[[.4,-.6],[-2.6,-.4],[-5.5,-.8]]},{w:.70,p:[[.4,.0],[3.6,1.4],[7.6,2.5],[12.2,2.7]]},
 {w:.50,p:[[4.4,1.8],[4.7,3.6],[4.4,5.3]]},{w:.34,p:[[-3.2,3.5],[-7.4,4.3],[-9.0,6.6]]}
]);
// Trilha até a estrada do norte, fora da reserva: só desenho, some se alguém ocupar o terreno.
export const TRAIL=Object.freeze([[1.8,-12.4],[2.3,-14.4],[1.7,-16.2],[2.0,-17.6]]);

export const NOTES=Object.freeze([
 {id:'placa',action:'Ler a placa',title:'Placa de madeira',x:3.5,z:-11.2,r:1.6,text:['Não responda ao chamado da mata depois do anoitecer.']},
 {id:'memorial',action:'Ler a lápide',title:'Lápide',x:-9.2,z:7.3,r:1.45,text:['MORAES','11 de julho de 1957']},
 {id:'pagina',action:'Ler a página',title:'Página de diário',x:-8.75,z:-1.65,r:1.45,home:'ruina-oeste',text:['“Ontem ouvimos a voz de Clara na trilha. Clara estava dormindo ao meu lado.”']}
]);

const box=(x0,x1,z0,z1,h)=>({x0,x1,z0,z1,h});
export function wallRuns(b){
 const x0=b.x-b.w/2,x1=b.x+b.w/2,z0=b.z-b.d/2,z1=b.z+b.d/2,runs=[];
 for(const side of ['n','s','w','e']){
  const along=side==='n'||side==='s',line={n:z0,s:z1,w:x0,e:x1}[side],lo=along?x0:z0,hi=along?x1:z1;
  const pieces=b.side===side?[[lo,b.at-DOOR/2],[b.at+DOOR/2,hi]]:[[lo,hi]];
  for(const [a,c] of pieces)if(c-a>.08)runs.push({side,along,line,a,b:c});
 }
 return runs;
}
export function buildingSolids(b){
 const t=WALL/2,out=wallRuns(b).map(r=>r.along?box(r.a-(r.a===b.x-b.w/2?t:0),r.b+(r.b===b.x+b.w/2?t:0),r.line-t,r.line+t,b.h):box(r.line-t,r.line+t,r.a,r.b,b.h));
 if(b.kind==='chapel')out.push(box(b.x-.62,b.x+.62,b.z+1.72,b.z+2.18,.85));
 if(b.porch)for(const x of [b.x-1.5,b.x+1.5])out.push(box(x-.08,x+.08,b.z+b.d/2+1.02,b.z+b.d/2+1.18,1.5));
 if(b.shed)for(const z of [b.z-.9,b.z+.9])out.push(box(b.x+b.w/2+1.12,b.x+b.w/2+1.28,z-.08,z+.08,1.35));
 return out;
}
export function fenceSolids([[x0,z0],[x1,z1]]){
 return [box(Math.min(x0,x1)-.07,Math.max(x0,x1)+.07,Math.min(z0,z1)-.07,Math.max(z0,z1)+.07,.72)];
}
export const PROPS=Object.freeze([
 {id:'poco',solids:[box(WELL.x-WELL.r,WELL.x+WELL.r,WELL.z-WELL.r,WELL.z+WELL.r,.72)]},
 {id:'memorial',solids:[box(-9.52,-8.88,8.12,8.34,.95)]},
 {id:'carroca',solids:[box(-2.55,-1.25,-2.75,-1.85,.62)]},
 {id:'placa',solids:[box(3.02,3.14,-10.56,-10.44,1.1),box(3.90,4.02,-10.56,-10.44,1.1)]}
]);

function toPath(points,x,z){
 let best=Infinity;
 for(let i=1;i<points.length;i++){
  const [ax,az]=points[i-1],[bx,bz]=points[i],dx=bx-ax,dz=bz-az,t=Math.max(0,Math.min(1,((x-ax)*dx+(z-az)*dz)/(dx*dx+dz*dz)));
  best=Math.min(best,Math.hypot(x-ax-dx*t,z-az-dz*t));
 }
 return best;
}
// Área livre reservada no mapa de origem. Outro mapa sem ela fica sem povoado.
export const villageSite=core=>{const q=(core.publicRoads?.protectedAreas??[]).find(q=>q&&q.r===RESERVE&&Number.isFinite(q.x)&&Number.isFinite(q.z));return q?{x:q.x,z:q.z}:null;};

// taken(id,x0,x1,z0,z1): ocupação que já estava na partida (campo, construção ou veículo).
export function createOldVillage(site,taken=()=>false){
 const parts=[...BUILDINGS.map(b=>({id:b.id,solids:buildingSolids(b),area:box(b.x-b.w/2,b.x+b.w/2,b.z-b.d/2,b.z+b.d/2)})),
  ...PROPS.map(p=>({...p,area:p.solids[0]})),...FENCES.map((f,i)=>({id:'cerca-'+(i+1),solids:fenceSolids(f),area:fenceSolids(f)[0]}))];
 const live=new Map(),off=[],freed=new Set();
 for(const p of parts){
  const a=p.area;
  if(taken(p.id,site.x+a.x0-.2,site.x+a.x1+.2,site.z+a.z0-.2,site.z+a.z1+.2)){off.push(p.id);continue;}
  live.set(p.id,p.solids.map(q=>({x0:q.x0+site.x,x1:q.x1+site.x,z0:q.z0+site.z,z1:q.z1+site.z,h:q.h})));
 }
 const near=(x,z,r)=>Math.abs(x-site.x)<=RESERVE+1+r&&Math.abs(z-site.z)<=RESERVE+1+r;
 return {
  site,off,free:(x,z)=>freed.add(x+':'+z),has:id=>live.has(id),solids:id=>live.get(id)??[],ids:()=>[...live.keys()],remove:id=>live.delete(id),
  blocks(x,z,r=0){
   if(!near(x,z,r))return false;
   for(const list of live.values())for(const q of list)if(x>q.x0-r&&x<q.x1+r&&z>q.z0-r&&z<q.z1+r)return true;
   return false;
  },
  reserved:(x,z)=>Math.abs(x-site.x)<=RESERVE&&Math.abs(z-site.z)<=RESERVE&&!freed.has(Math.round(x)+':'+Math.round(z)),
  // A mata volta a crescer entre as casas: só limpa o chão das ruínas e dos caminhos.
  clears(x,z,tree=false){
   const u=x-site.x,v=z-site.z;
   if(Math.abs(u)>RESERVE+2||v>RESERVE+2||v<-19)return false;
   if(toPath(TRAIL,u,v)<(tree?1.25:.62))return true;
   const gap=tree?2.1:.45;
   for(const b of BUILDINGS)if(live.has(b.id)&&u>b.x-b.w/2-gap&&u<b.x+b.w/2+gap&&v>b.z-b.d/2-gap&&v<b.z+b.d/2+gap+(b.porch?.8:0))return true;
   for(const f of FIELDS)if(Math.abs(u-f.x)<f.w/2+(tree?.9:.1)&&Math.abs(v-f.z)<f.d/2+(tree?.9:.1))return true;
   for(const p of PROPS)for(const q of p.solids)if(u>q.x0-gap&&u<q.x1+gap&&v>q.z0-gap&&v<q.z1+gap)return true;
   if(tree)for(const f of FENCES)if(toPath(f,u,v)<.75)return true;
   return PATHS.some(p=>toPath(p.p,u,v)<p.w+(tree?.95:.12));
  },
  note(x,z){
   let best=null,d=Infinity;
   for(const n of NOTES){
    if(!live.has(n.home??n.id))continue;
    const q=Math.hypot(x-site.x-n.x,z-site.z-n.z);if(q<n.r&&q<d){d=q;best=n;}
   }
   return best;
  }
 };
}
