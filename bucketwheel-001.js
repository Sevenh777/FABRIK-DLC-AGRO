// SET7 GOLIATH R-01 — mining bucket-wheel excavator, Sandbox only.
// World units are Agro cells. The model and its swept soil contacts share
// this geometry; the boom doesn't teleport material or manufacture soil.
export const WHEEL_MACHINE=Object.freeze({name:'SET7 GOLIATH R-01',width:4.25,nose:5.15,tail:5.15});
export const WHEEL_GEOMETRY=Object.freeze({pivotY:6.15,pivotZ:1.25,length:16.7,radius:3.75,halfWidth:1.42,rearZ:-11.2,rearY:5.35});
export const WHEEL_PARK=Object.freeze({swing:0,tilt:-.035});
export const WHEEL_DURATION=6.5,WHEEL_CAPACITY=1800;
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),norm=a=>Math.atan2(Math.sin(a),Math.cos(a));
const finite=Number.isFinite;
export function wheelArm(raw){return {swing:finite(raw?.swing)?norm(raw.swing):0,tilt:finite(raw?.tilt)?clamp(raw.tilt,-.38,.59):WHEEL_PARK.tilt};}
export function wheelLocal(arm,x,y,z){
 const {pivotY,pivotZ}=WHEEL_GEOMETRY,c=Math.cos(arm.tilt),s=Math.sin(arm.tilt);
 return {x,y:pivotY+y*c-z*s,z:pivotZ+y*s+z*c};
}
export function wheelWorld(p,arm,q){
 const c=Math.cos(arm.swing),s=Math.sin(arm.swing),rx=p.pitch??0,rz=p.roll??0,cy=Math.cos(p.yaw),sy=Math.sin(p.yaw);
 const bx=q.x*c+q.z*s,bz=q.z*c-q.x*s;
 const x=bx*Math.cos(rz)-q.y*Math.sin(rz),ry=q.y*Math.cos(rz)+bx*Math.sin(rz);
 const y=ry*Math.cos(rx)-bz*Math.sin(rx),z=ry*Math.sin(rx)+bz*Math.cos(rx);
 return {x:p.x+x*cy+z*sy,y:(p.ground??0)+y,z:p.z-x*sy+z*cy};
}
export function wheelEdge(p,arm){
 const g=WHEEL_GEOMETRY,points=[];
 // Sweep envelope of the rotating buckets: actual radius and width,
 // including the front working face, not an arbitrary circle on the map.
 // Keep the arc sample separation below one fine terrain parcel kernel,
 // so alternating teeth cannot leave isolated missed strips.
 for(let i=0;i<=24;i++)for(let j=0;j<=12;j++){
  const a=-.70+2.0*i/24,x=g.halfWidth*(j/6-1);
  points.push(wheelWorld(p,arm,wheelLocal(arm,x,-g.radius*Math.cos(a),g.length+g.radius*Math.sin(a))));
 }
 return points;
}
export function wheelGap(p,arm,height){
 let gap=Infinity;for(const q of wheelEdge(p,arm))gap=Math.min(gap,q.y-height(q.x,q.z));return gap;
}
export function wheelDischarge(p,arm){return wheelWorld(p,arm,{x:0,y:WHEEL_GEOMETRY.rearY,z:WHEEL_GEOMETRY.rearZ});}
const lerp=(a,b,t)=>({x:a.x+(b.x-a.x)*t,y:a.y+(b.y-a.y)*t,z:a.z+(b.z-a.z)*t});
export function wheelPacketPoint(arm,t,spread=0){
 const g=WHEEL_GEOMETRY,at=(x,y,z)=>wheelLocal(arm,x,y,z);
 const pickup=at(spread,0,g.length),drop=at(spread,1.05,g.length-1.25),transfer=at(spread,1.05,.05);
 if(t<.20){const a=Math.PI*1.21*t/.20;return at(spread,-(g.radius-.42)*Math.cos(a),g.length+(g.radius-.42)*Math.sin(a));}
 const end=at(spread,-(g.radius-.42)*Math.cos(Math.PI*1.21),g.length+(g.radius-.42)*Math.sin(Math.PI*1.21));
 if(t<.28)return lerp(end,drop,(t-.20)/.08);
 if(t<.67)return lerp(drop,transfer,(t-.28)/.39);
 const rearIn={x:spread,y:4.30,z:-.75},rearOut={x:spread,y:g.rearY,z:g.rearZ};
 if(t<.75)return lerp(transfer,rearIn,(t-.67)/.08);
 if(t<.92)return lerp(rearIn,rearOut,(t-.75)/.17);
 return lerp(rearOut,{x:spread*1.9,y:.22,z:g.rearZ-.7},(t-.92)/.08);
}
export function wheelGround(p,height){
 const c=Math.cos(p.yaw),s=Math.sin(p.yaw),h=(x,z)=>height(p.x+x*c+z*s,p.z-x*s+z*c);
 const a=h(-2.7,3.15),b=h(2.7,3.15),d=h(-2.7,-3.15),e=h(2.7,-3.15);
 return {ground:(a+b+d+e)*.25,pitch:clamp(-Math.atan2((a+b-d-e)*.5,6.3),-.20,.20),roll:clamp(Math.atan2((b+e-a-d)*.5,5.4),-.20,.20)};
}
export function wheelFits(p,clear){
 const c=Math.cos(p.yaw),s=Math.sin(p.yaw);
 for(let i=0;i<=10;i++)for(let j=0;j<=12;j++){
  const x=WHEEL_MACHINE.width*(i/5-1),z=WHEEL_MACHINE.nose*(j/6-1);
  if(!clear(p.x+x*c+z*s,p.z-x*s+z*c))return false;
 }
 return true;
}
export function createWheelDrive(pose,clear){
 const p={...pose,speed:0,steer:0},travel={left:0,right:0};let l=0,r=0;
 const approach=(n,w,dt)=>n+clamp(w-n,-dt*1.4,dt*1.4);
 return {pose:p,travel,stop(){l=r=p.speed=p.steer=0;},update(dt,forward,steer){
  // Forward/turn joystick is mapped to differential crawlers.
  dt=clamp(dt,0,.055);l=approach(l,clamp(forward-steer,-1,1)*1.12,dt);r=approach(r,clamp(forward+steer,-1,1)*1.12,dt);
  const dist=(l+r)*dt*.5,turn=(l-r)*dt/5.4,dir=p.yaw+turn*.5;
  if(Math.abs(dist)+Math.abs(turn)<1e-8){p.speed=p.steer=0;return;}
  const q={x:p.x+Math.sin(dir)*dist,z:p.z+Math.cos(dir)*dist,yaw:norm(p.yaw+turn)};
  if(!clear(q,p)){l=r=p.speed=p.steer=0;return;}
  Object.assign(p,q);p.speed=(l+r)*.5;p.steer=turn/Math.max(dt,.001);travel.left+=l*dt;travel.right+=r*dt;
 }};
}
// Each packet is a counted set of existing granular parcels. Transport is
// deterministic, capacity-limited and persisted. Blocking the discharge
// backs up the conveyor instead of losing or fabricating any soil.
export function createWheelProcess(raw){
 const packets=[];for(const v of raw?.packets??[]){
  if(!Array.isArray(v)||v.length!==3||!Number.isInteger(v[0])||v[0]<1||!finite(v[1])||!finite(v[2]))continue;
  const room=WHEEL_CAPACITY-packets.reduce((n,p)=>n+p.n,0);if(room<=0)break;packets.push({n:Math.min(room,v[0]),t:clamp(v[1],0,1),spread:clamp(v[2],-.8,.8)});
 }
 let enabled=false,phase=0,belt=0,credit=0,serial=0,notice='',lastCut=0,lastDump=0;
 const load=()=>packets.reduce((n,q)=>n+q.n,0);
 return {packets,get enabled(){return enabled;},get phase(){return phase;},get belt(){return belt;},get notice(){return notice;},get lastCut(){return lastCut;},get lastDump(){return lastDump;},get amount(){return load();},
  toggle(){enabled=!enabled;credit=0;return enabled;},stop(){enabled=false;credit=0;},snapshot(){return {packets:packets.map(p=>[p.n,p.t,p.spread])};},
  step(dt,p,arm,earth,{protect=()=>false,canCut=true}={}){
   dt=clamp(dt,0,.08);lastCut=lastDump=0;notice='';
   if(enabled)phase=(phase-dt*.83)%(Math.PI*2);
   if(enabled||packets.length)belt=(belt+dt*4.1)%1000;
   // Finished packets descend through the rear chute; if the ground is
   // occupied, remain at its end, visibly waiting for free space.
   for(let i=0;i<packets.length;){
    const q=packets[i];q.t=Math.min(1,q.t+dt/WHEEL_DURATION);
    if(q.t<1){i++;continue;}
    const out=wheelWorld(p,arm,wheelPacketPoint(arm,1,q.spread));
    const n=earth.wheelDeposit(out.x,out.z,q.n,protect,serial++);q.n-=n;lastDump+=n;
    if(!q.n)packets.splice(i,1);else{notice='Saída bloqueada · gire a lança para liberar a traseira';i++;}
   }
   if(lastDump)earth.settleTerrain(1800);
   if(!enabled||!canCut)return;
   const room=WHEEL_CAPACITY-load();if(room<=0){credit=0;notice='Esteira cheia · aguarde o descarte';return;}
   credit=Math.min(48,credit+dt*225);
   if(credit<22)return;
   const budget=Math.min(room,Math.floor(credit));credit-=budget;
   const candidates=wheelEdge(p,arm).map(q=>({...q,gap:earth.height(q.x,q.z)-q.y})).filter(q=>q.gap>=-.055&&!protect(q.x,q.z)&&earth.allowed(Math.round(q.x),Math.round(q.z))).sort((a,b)=>b.gap-a.gap);
   if(!candidates.length){notice||='Baixe a roda até tocar a terra';return;}
   let gained=0;
   // Spread the budget over contacted edge samples; only dig where the
   // tooth envelope is still touching following each removal.
   for(let pass=0;pass<4&&gained<budget;pass++){
    let any=false;for(const q of candidates){if(gained>=budget)break;
     const gap=earth.height(q.x,q.z)-q.y;if(gap<-.055)continue;
     const n=earth.wheelCut(q.x,q.z,Math.min(5,budget-gained,Math.max(1,Math.ceil((gap+.055)*6))),protect);
     if(n){gained+=n;any=true;}
    }if(!any)break;
   }
   if(gained){earth.settleTerrain(2200);lastCut=gained;packets.push({n:gained,t:0,spread:(serial++%7-3)*.22});}
   else notice||='Solo fora do alcance ou protegido';
  }
 };
}
