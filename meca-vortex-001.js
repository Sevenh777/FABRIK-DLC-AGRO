// SET7 V-01: purely fictional Sandbox effect. No real-world physics or equipment.
export const VORTEX=Object.freeze({charge:1.8,recoil:.55,speed:24,radius:2.65});
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
export function createVortexCharge(){
 let phase='idle',time=0,angle=0;
 return {begin(){if(phase!=='idle')return false;phase='charge';time=0;return true;},
  cancel(){phase='idle';time=0;},
  update(dt){dt=clamp(dt,0,.1);if(phase==='idle')return false;time+=dt;angle=(angle+dt*(phase==='charge'?4+34*clamp(time/VORTEX.charge,0,1):24))%(2*Math.PI);
   if(phase==='charge'&&time>=VORTEX.charge){phase='recoil';time=0;return true;}
   if(phase==='recoil'&&time>=VORTEX.recoil){phase='idle';time=0;}return false;},
  get phase(){return phase;},get angle(){return angle;},get busy(){return phase!=='idle';},
  get charge(){return phase==='charge'?clamp(time/VORTEX.charge,0,1):phase==='recoil'?1:0;},
  get brace(){return phase==='charge'?Math.min(1,time/.45):phase==='recoil'?1-clamp(time/VORTEX.recoil,0,1):0;}
 };
}
export function pointDistance(x,z,a,b){
 const dx=b.x-a.x,dz=b.z-a.z,t=clamp(((x-a.x)*dx+(z-a.z)*dz)/(dx*dx+dz*dz||1),0,1);
 return Math.hypot(x-a.x-t*dx,z-a.z-t*dz);
}
export function createVortexFlight(origin,yaw,W,H){
 const dx=Math.sin(yaw),dz=Math.cos(yaw);
 if(![origin.x,origin.z,yaw,W,H].every(Number.isFinite)||origin.x<0||origin.x>W-1||origin.z<0||origin.z>H-1)return null;
 const edge=(p,v,size)=>Math.abs(v)<1e-8?Infinity:((v>0?size-1:0)-p)/v;
 const length=Math.max(0,Math.min(edge(origin.x,dx,W),edge(origin.z,dz,H)));
 let progress=0,done=false;
 const at=d=>({x:origin.x+dx*d,z:origin.z+dz*d});
 return {yaw,length,get done(){return done;},get progress(){return progress;},at,step(dt){
  if(done)return null;const a=at(progress);progress=Math.min(length,progress+VORTEX.speed*clamp(dt,0,.1));const b=at(progress);
  done=progress>=length-1e-8;return {a,b,done};}};
}
// Small swept cell query, bounded by the visible effect. Never scan the whole map each frame.
export function sweptCells(a,b,W,H,r=VORTEX.radius){
 const cells=[];
 for(let z=Math.max(0,Math.floor(Math.min(a.z,b.z)-r));z<=Math.min(H-1,Math.ceil(Math.max(a.z,b.z)+r));z++)
 for(let x=Math.max(0,Math.floor(Math.min(a.x,b.x)-r));x<=Math.min(W-1,Math.ceil(Math.max(a.x,b.x)+r));x++)
 if(pointDistance(x,z,a,b)<=r)cells.push({x,z,id:z*W+x});
 return cells;
}
