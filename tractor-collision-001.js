// Ground movement uses terrain and real Agro solids, not imported map placement masks.
const FOOTPRINT=[[0,0],[-.54,.58],[.54,.58],[-.56,-.53],[.56,-.53],[0,1.33]];
const open=()=>false;
// Reservations, grid markers and imported company footprints are for map
// placement. They are not vehicle solids. Roads can provide a river crossing.
export function agroGroundBlock(w,i,x,z,agroBlockAt=w.agroBlockAt??open){
 if(i<0)return 'boundary';
 if(!w.publicRoads?.mask[i]&&w.waterAt(i))return 'water';
 return agroBlockAt(i,x,z)||x!==undefined&&w.scenerySolid?.(x,z)?'solid':null;
}
export function canAgroGroundCross(w,i,x,z,agroBlockAt){
 return !agroGroundBlock(w,i,x,z,agroBlockAt);
}
export function agroFootprintBlock(w,x,z,yaw,footprint,agroBlockAt){
 if(![x,z,yaw].every(Number.isFinite))return 'boundary';
 const sin=Math.sin(yaw),cos=Math.cos(yaw);
 for(const [u,v] of footprint){
  const px=x+u*cos+v*sin,pz=z-u*sin+v*cos;
  const block=agroGroundBlock(w,w.idx(Math.round(px),Math.round(pz)),px,pz,agroBlockAt);
  if(block)return block;
 }
 return null;
}
const DUALS=[[0,0],[-.66,.59],[.66,.59],[-.64,-.59],[.64,-.59],[0,1.11],[0,-.98]];
const BOREAL_HULL=[-.92,-.36,.23,.82,1.41,2.0].flatMap(v=>[-1.08,0,1.08].map(u=>[u,v])).concat([[-.51,2.32],[0,2.5],[.51,2.32]]);
// Origem entre os eixos traseiros do BRASA X6: o nariz avança 3,25 células.
const LONG=[[-.6,.78],[.43,.78],[1.2,.8],[1.9,.96],[2.86,.96]].flatMap(([v,u])=>[[-u,v],[u,v]]).concat([-1.22,-.6,0,.7,1.4,2.1,2.8,3.25].map(v=>[0,v]));
// MTZ Q4: quase duas células de largura e três e meia de comprimento.
const QUAD=[[0,0],[-.74,.5],[.74,.5],[-.74,-.5],[.74,-.5],[-.72,1.4],[.72,1.4],[-.72,-1.38],[.72,-1.38],[0,1.72],[0,-1.44]];
export function canTractorOccupy(world,x,z,yaw,agroBlockAt,medium=false){
 if(medium==='boreal')return !agroFootprintBlock(world,x,z,yaw,BOREAL_HULL,agroBlockAt);
 if(medium==='brasa')return !agroFootprintBlock(world,x,z,yaw,LONG,agroBlockAt);
 if(medium==='q4')return !agroFootprintBlock(world,x,z,yaw,QUAD,agroBlockAt);
 if(medium)return !agroFootprintBlock(world,x,z,yaw,DUALS,agroBlockAt);
 return !agroFootprintBlock(world,x,z,yaw,FOOTPRINT,agroBlockAt);
}
const COMBINE_FOOTPRINT=[[0,0],[-.63,-.88],[.63,-.88],[-.69,.58],[.69,.58],[-1.04,1.38],[1.04,1.38],[0,1.38]];
const PLANE_GROUND_FOOTPRINT=[[0,0],[-.48,0],[.48,0],[0,-.52],[0,.52]];
export function canCombineCross(w,x,z,yaw,trailerAt=open){
 return !agroFootprintBlock(w,x,z,yaw,COMBINE_FOOTPRINT,(i,px,pz)=>w.agroBlockAt(i)||trailerAt(px,pz));
}
export function canPlaneCrossGround(w,x,z){
 return !agroFootprintBlock(w,x,z,0,PLANE_GROUND_FOOTPRINT);
}
