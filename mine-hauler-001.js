// Fictional SET7 mining hauler. All quantities are existing granular parcels;
// the intake transfers only displaced soil, never untouched ground.
export const MINE_HAULER=Object.freeze({name:'SET7 MAMMOTH H-797',width:3.45,nose:6.35,tail:5.6,capacity:10000,front:2.75,rear:-2.85,radius:1.55,track:2.48});
export const MINE_DUMP_ANGLE=1.02;
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
// Top-hinged tailgate opens progressively with the bed, retaining its pose on power loss.
export function mineGateAngle(angle){const t=clamp((angle-.10)/.68,0,1);return 2.35*t*t*(3-2*t);}
export function minePoint(p,x,z){const c=Math.cos(p.yaw),s=Math.sin(p.yaw);return {x:p.x+x*c+z*s,z:p.z-x*s+z*c};}
export function mineGround(p,height){
 const g=MINE_HAULER,h=(u,v)=>{const q=minePoint(p,u,v);return height(q.x,q.z);};
 const a=h(-g.track,g.front),b=h(g.track,g.front),c=h(-g.track,g.rear),d=h(g.track,g.rear);
 const pitch=clamp(-Math.atan2((a+b-c-d)/2,g.front-g.rear),-.34,.34),roll=clamp(Math.atan2((b+d-a-c)/2,g.track*2),-.34,.34);
 const ground=(a+b+c+d)/4;
 return {ground,pitch,roll,wheelLift:[a,b,c,d].map((h,i)=>clamp(h-ground-((i<2?g.front:g.rear)*-Math.sin(pitch)+(i%2?g.track:-g.track)*Math.sin(roll)),-.25,.25))};
}
export function mineFits(p,clear){
 const g=MINE_HAULER;
 for(let z=-g.tail;z<=g.nose+.01;z+=(g.nose+g.tail)/12)for(let x=-g.width;x<=g.width+.01;x+=g.width/4){const q=minePoint(p,x,z);if(!clear(q.x,q.z))return false;}
 return true;
}
export function createMineHauler(raw={}){
 const cap=MINE_HAULER.capacity;
 let amount=clamp(Number.isSafeInteger(raw?.amount)?raw.amount:0,0,cap),intake=false,dumping=false,angle=0,rotor=0,flow=0,serial=0,credit=0,lastIn=0,lastOut=0;
 return {get amount(){return amount;},get intake(){return intake;},get dumping(){return dumping;},get angle(){return angle;},get rotor(){return rotor;},get flow(){return flow;},get lastIn(){return lastIn;},get lastOut(){return lastOut;},
  snapshot:()=>({amount}),stop(){intake=dumping=false;credit=0;flow=0;},
  toggleIntake(){if(dumping||angle>.04)return false;intake=!intake;credit=0;return intake;},
  toggleDump(speed=0){if(Math.abs(speed)>.23||!amount&&!dumping)return false;dumping=!dumping;intake=false;credit=0;return dumping;},
  get locked(){return dumping||angle>.07;},
  step(dt,p,earth,{protect=()=>false,enabled=true}={}){
   dt=clamp(dt,0,.10);lastIn=lastOut=0;flow=Math.max(0,flow-dt*3);
   if(!enabled){intake=dumping=false;credit=0;return;}
   angle+=clamp((dumping?MINE_DUMP_ANGLE:0)-angle,-dt*.43,dt*.43);
   if(dumping&&angle>.40&&mineGateAngle(angle)>.55){
    credit=Math.min(96,credit+dt*(180+angle*220));
    if(credit>=12&&amount){
     const out=minePoint(p,0,-6.65),n=earth.wheelDeposit(out.x,out.z,Math.min(amount,Math.floor(credit)),protect,serial++);
     credit-=Math.min(amount,Math.floor(credit));amount-=n;lastOut=n;if(n){flow=1;earth.settleTerrain(1800);}
    }
    if(!amount){dumping=false;credit=0;}
    return;
   }
   if(!intake||angle>.03||amount===cap)return;
   rotor=(rotor+dt*9)%(2*Math.PI);credit=Math.min(72,credit+dt*240);
   if(credit<16)return;
   const budget=Math.min(cap-amount,Math.floor(credit));credit-=budget;
   // Wide suction mouth: collect evenly over the actual front opening,
   // with the inlet within reach of the mound, not arbitrary distant soil.
   let gained=0;
   for(let pass=0;pass<3&&gained<budget;pass++)for(let i=0;i<9&&gained<budget;i++){
    const u=(i-4)*.58,v=5.72+(pass%2)*.43,q=minePoint(p,u,v);
    const h=earth.height(q.x,q.z),inlet=(p.ground??earth.height(p.x,p.z))+.70-v*Math.sin(p.pitch??0)+u*Math.sin(p.roll??0);
    if(h<inlet-1.5||h>inlet+2.0||protect(q.x,q.z))continue;
    gained+=earth.mineCollect(q.x,q.z,Math.min(8,budget-gained),protect);
   }
   amount+=gained;lastIn=gained;if(gained){flow=1;earth.settleTerrain(2200);}
  }
 };
}
