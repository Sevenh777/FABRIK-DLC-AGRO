// Origin is the back fence. The forecourt faces south, with its gate on x - 3.
const sites=[{x:75,z:126},{x:44,z:126},{x:91,z:7}];
export function findVerts(world,occupied,last){
 const {mask}=world.publicRoads;
 for(const site of [...sites].sort((a,b)=>Number(b.x===last?.x&&b.z===last.z)-Number(a.x===last?.x&&a.z===last.z))){
  const {x,z}=site;
  let end=z+24;
  while(end<z+36&&!mask[world.idx(x-3,end)])end++;
  if(end===z+36)continue;
  let clear=true;
  for(let j=z;j<end&&clear;j++){
   const apron=j>=z+24;
   for(let i=x-(apron?5:15);i<=x+(apron?-1:14);i++){
    const k=world.idx(i,j);
    if(k<0||!apron&&mask[k]||occupied(k,i,j)){clear=false;break;}
   }
  }
  if(clear)return {x,z,end};
 }
 return null;
}

// Cada veículo é vendido na própria vaga: quem compra entra nele ali e sai pelo portão.
// tests/verts.mjs confere que todos conseguem sair dirigindo, com os outros ainda expostos.
export const bays=[
 // id, x, z, yaw, width, depth in the world axes (measured from the game meshes)
 ['utv',-12.9,8.2,Math.PI/2,2.32,1.33],
 ['bike',-12.9,5.4,Math.PI/2,1.30,.46],
 ['raptor',-6.6,10,0,1.34,3.19],
 ['truck',-12.6,11.6,Math.PI/2,2.88,1.48],
 ['medium',-12.6,15,Math.PI/2,2.4,1.62],
 ['tracked',-9.6,21,Math.PI,1.46,2.16],
 ['tractor',4.4,21,Math.PI,1.52,2.04],
 ['boreal',-12.6,18.05,Math.PI/2,3.64,2.32],
 ['q4',8.1,21,Math.PI,1.98,3.53],
 ['brasa',11,16.5,-Math.PI/2,4.65,2.35],
 // O trator pequeno fica na vaga amarela, ao lado do portão, já com a carretinha engatada.
 ['compact',1,20.06,Math.PI,.95,1.5],
 ['trailer',1,21.64,Math.PI,1.26,1.95],
 ['combine',11,12.5,-Math.PI/2,4.5,3.82]
];
// Os implementos ficam na frente da oficina, com o engate virado para o pátio: o trator chega de ré e leva.
export const exhibits=[...bays,
 ['fertilizer',1.6,9.15,0,3.48,1.9],['plow',4.65,9.15,0,2.32,.78],['seed',7.05,9.15,0,2.15,1.34]];
export function vertsLayout(site){
 const {x:X,z:Z,end}=site,sold=new Set();
 const yard=(x,z,r=0)=>z>=Z-.5-r&&z<=Z+23.5+r&&x>=X-15.5-r&&x<=X+14.5+r||
  Math.abs(x-X+3)<=2.5+r&&z>=Z+23.5-r&&z<=end-.5+r;
 const inside=(x,z)=>x>X-8&&x<X+10.5&&z>Z+1&&z<Z+7.6;
 const walls=[
  [-15.2,-15,-.2,23.2],[14,14.2,-.2,23.2],[-15,10.9,-.3,-.1],[12.75,14,-.3,-.1],
  [-15,-5.5,23.05,23.25],[-.5,14,23.05,23.25],
  [-8.1,10.6,.9,1.1],[-8.1,-7.9,1,7.7],[1.9,2.1,1,7.7],[10.4,10.6,1,7.6],
  [-8,-3.95,7.5,7.7],[-2.05,2,7.5,7.7],[2,2.55,7.25,7.5],
  [5.95,6.55,7.25,7.5],[9.95,10.5,7.25,7.5],[-10.1,-8,1.6,6.09],[-10.15,-9.93,6.31,6.53],[-8.2,-7.96,6.31,6.53],
  [-5.32,-.68,3.66,4.44],[-7.95,-7.22,1,5.9],[1.16,2,1,6.3],
  [-6.5,.76,1,1.69],[2,10.5,1,1.92],[2,2.72,2,4.6],[9.78,10.5,2,5.4]
 ];
 function nearest(x,z,range=1.1){
  let id=null;
  for(const [key,a,b,,w,d] of exhibits){
   if(sold.has(key))continue;
   const dist=Math.hypot(Math.max(0,Math.abs(x-X-a)-w/2),Math.max(0,Math.abs(z-Z-b)-d/2));
   if(dist<=range){id=key;range=dist;}
  }
  return id;
 }
 function blocks(x,z,vehicle=false){
  if(!yard(x,z,.35))return false;
  const a=x-X,b=z-Z,r=vehicle?.06:.14;
  if(vehicle&&inside(x,z)||nearest(x,z,r))return true;
  return walls.some(([l,h,m,n])=>a>=l-r&&a<=h+r&&b>=m-r&&b<=n+r);
 }
 return {site,yard,inside,blocks,nearest,sold,shop:{x:X-3,z:Z+9}};
}
