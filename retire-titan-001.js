// Migration only. The withdrawn Sandbox prototype has no runtime entity.
// Transfer its physical soil parcels to the existing loose-soil system
// before the normal save loader sees them, so excavated volume is retained.
export function retireTitan(save,world,spawn){
 if(!save)return save;
 const id='megaExcavator',old=save.fleetPos?.[id];
 if(save.earth?.version===2&&Array.isArray(save.earth[id])){
  const position=p=>p&&Number.isFinite(p.x)&&Number.isFinite(p.z)&&world.idx(Math.round(p.x),Math.round(p.z))>=0;
  const p=position(old)?old:position(spawn)?spawn:{x:world.W/2,z:world.H/2};
  const clamp=(n,limit)=>Math.max(0,Math.min(limit-1,n));
  const loose=Array.isArray(save.earth.loose)?save.earth.loose:[];
  for(const [i,g] of save.earth[id].slice(0,864).entries()){
   if(!Array.isArray(g)||g.length!==7||!g.slice(0,6).every(Number.isFinite))continue;
   const x=clamp(p.x+((i%17)/16-.5)*3,world.W);
   const z=clamp(p.z+((Math.floor(i/17)%17)/16-.5)*3,world.H);
   loose.push([x,.20+Math.floor(i/289)*.12,z,0,0,0,0]);
  }
  save.earth.loose=loose;delete save.earth[id];
 }
 if(save.fleetPos)delete save.fleetPos[id];
 if(Array.isArray(save.fleetDamage))save.fleetDamage=save.fleetDamage.filter(r=>r?.[0]!==id);
 return save;
}
