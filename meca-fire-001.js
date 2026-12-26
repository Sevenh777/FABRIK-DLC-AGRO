// JFB-01 is a fictional, game-only visual ability. Its radius is in map cells.
export const FIRE_JUMP=Object.freeze({charge:1.65,settle:.24,gravity:10.8,vertical:12.9,forward:4.8,recover:1.22});
export const FIRE_RING=Object.freeze({radius:22,duration:2.1,craterRadius:3.5});
export function createFireRing(origin,W,H){
 if(![origin.x,origin.z,W,H].every(Number.isFinite)||origin.x<0||origin.x>W-1||origin.z<0||origin.z>H-1)return null;
 let radius=0,first=true,done=false;
 return {origin,get done(){return done;},get radius(){return radius;},step(dt){
  if(done)return null;
  const before=radius;radius=Math.min(FIRE_RING.radius,radius+Math.max(0,Math.min(dt,.1))*FIRE_RING.radius/FIRE_RING.duration);if(radius>=FIRE_RING.radius-1e-8)radius=FIRE_RING.radius;
  const cells=[];
  for(let z=Math.max(0,Math.floor(origin.z-radius));z<=Math.min(H-1,Math.ceil(origin.z+radius));z++)
   for(let x=Math.max(0,Math.floor(origin.x-radius));x<=Math.min(W-1,Math.ceil(origin.x+radius));x++){
    const d=Math.hypot(x-origin.x,z-origin.z);if(d<=radius&&(first||d>before))cells.push({x,z,id:z*W+x});
   }
  const initial=first;first=false;done=radius>=FIRE_RING.radius-1e-8;
  return {before,radius,cells,done,contact(x,z,pad=0){const d=Math.hypot(x-origin.x,z-origin.z);return d<=radius+pad&&(initial||d+pad>before);}};
 }};
}
