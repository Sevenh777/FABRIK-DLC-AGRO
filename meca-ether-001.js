// SET7 Núcleo do Éter: fictional accelerated local gameplay clock.
// It never changes the global simulation clock or other vehicles.
export const ETHER=Object.freeze({charge:.65,active:15,cooldown:8,maxRate:4,ramp:.35});
const clamp=(n,a,b)=>Math.max(a,Math.min(b,n));
export function createEtherBoost(){
 let phase='ready',time=0,visualTime=0;
 return {begin(){if(phase!=='ready')return false;phase='charge';time=0;return true;},
  cancel(){phase='ready';time=0;visualTime=0;},
  update(dt,enabled=true){
   if(!enabled){this.cancel();return 1;}
   let left=clamp(dt,0,.1);visualTime+=left;
   while(left>1e-8&&phase!=='ready'){
    const limit=phase==='charge'?ETHER.charge:phase==='active'?ETHER.active:ETHER.cooldown;
    const take=Math.min(left,limit-time);left-=take;time+=take;
    if(time>=limit-1e-8){phase=phase==='charge'?'active':phase==='active'?'cooldown':'ready';time=0;}
   }
   return this.rate;
  },
  get phase(){return phase;},get visualTime(){return visualTime;},
  get rate(){if(phase!=='active')return 1;const ramp=clamp(Math.min(time,ETHER.active-time)/ETHER.ramp,0,1);return 1+(ETHER.maxRate-1)*ramp;},
  get remaining(){return phase==='active'?Math.max(0,ETHER.active-time):phase==='cooldown'?Math.max(0,ETHER.cooldown-time):phase==='charge'?Math.max(0,ETHER.charge-time):0;},
  get fraction(){return phase==='charge'?clamp(time/ETHER.charge,0,1):phase==='active'?clamp((ETHER.active-time)/ETHER.active,0,1):phase==='cooldown'?clamp(time/ETHER.cooldown,0,1):1;}
 };
}
