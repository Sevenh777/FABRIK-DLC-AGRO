// Physical docking policy: no broad proximity snaps or reattachment just after releasing.
export const AUTO_HITCH_DISTANCE=.12,AUTO_HITCH_ANGLE=.10,AUTO_HITCH_SPEED=.24,AUTO_HITCH_REARM=.70;
export function hitchMatch(a,b){return !a||!b||![a.x,a.z,a.yaw,b.x,b.z,b.yaw].every(Number.isFinite)?{distance:Infinity,angle:Infinity}:{distance:Math.hypot(a.x-b.x,a.z-b.z),angle:Math.abs(Math.atan2(Math.sin(a.yaw-b.yaw),Math.cos(a.yaw-b.yaw)))};}
export function createAutoHitch({armed=false}={}){
 const held=new Set();let initialized=armed,braked=false;
 function update(candidates,speed=0,enabled=true,reversePose=null){
  for(const c of candidates){
   const {distance}=hitchMatch(c.pin,c.socket);
   if(!initialized&&distance<AUTO_HITCH_REARM)held.add(c.id);
   if(distance>=AUTO_HITCH_REARM)held.delete(c.id);
  }
  initialized=true;
  // Only a reverse approach can brake automatically. The hitch itself
  // still operates at rest. A rejected attempt must not stall the driver.
  const brake=reversePose&&speed<0;
  if(!enabled||!Number.isFinite(speed)||(!brake&&Math.abs(speed)>AUTO_HITCH_SPEED))return null;
  const ordered=candidates.map(c=>({...c,...hitchMatch(c.pin,c.socket)})).sort((a,b)=>a.distance-b.distance);
  for(const c of ordered){
   if(held.has(c.id)||!c.ready||c.distance>AUTO_HITCH_DISTANCE||c.angle>AUTO_HITCH_ANGLE)continue;
   if(brake)reversePose.speed=0;
   if(c.attach()){held.add(c.id);braked=!!brake;return c.id;}
   if(brake)reversePose.speed=speed;
  }
  return null;
 }
 // One held reverse command must not drive over the newly coupled tool.
 function driveInput(throttle){
  if(throttle>=0)braked=false;
  return braked?0:throttle;
 }
 return {update,driveInput,hold:id=>held.add(id),held:id=>held.has(id),
  reset(){held.clear();initialized=armed;braked=false;}};
}
export function rearCandidates(rack,p,ready,attach){
 return (rack?.ids??[]).map(id=>({id,pin:rack.pinFor(p),socket:rack.getPos(id,p),
  ready,attach:()=>{const status=rack.status(p,false);return status.ok&&status.id===id&&attach(id);}}));
}
