// SET7 TITAN: Sandbox-only mining excavator. All measurements are in the
// same FABRIK cells as the conventional excavator.
import {excavatorTip,excavatorCurl,excavatorFits} from './excavator-001.js?v=016';
import {soilContacts} from './soil-contact-001.js?v=004';
export const MEGA_SCALE=3.6,MEGA_CAPACITY=864;
export const MEGA_EXCAVATOR=Object.freeze({name:'Megaescavadeira SET7 TITAN X-9000',width:1.17*MEGA_SCALE,nose:1.59*MEGA_SCALE,tail:1.62*MEGA_SCALE});
export const isExcavator=id=>id==='excavator'||id==='megaExcavator';
export function megaEdge(p,arm){
 p={...p,frontShovel:true};
 const points=[];
 for(const x of [-.382,-.191,0,.191,.382])points.push(excavatorTip(p,arm,p.ground??0,x*1.28,.526,.001));
 // Sample the entire, nearly four-cell-wide cutting lip and floor, not
 // just the central tooth. Every sample uses the actual articulated pose.
 for(let i=0;i<=22;i++){
  const x=(-.51+1.02*i/22)*1.28;
  points.push(excavatorTip(p,arm,p.ground??0,x,.438,-.022));
  points.push(excavatorTip(p,arm,p.ground??0,x,.25,-.028));
 }
 return points;
}
export function megaDig(earth,p,from,to,{manual=false,pressure=false,limit=manual?100:42}={}){
 if(!manual&&!pressure)return {gained:0,contact:false,reason:'idle'};
 if(to.tilt>.58&&excavatorCurl(to,true)>excavatorCurl(from,true)+.002)return {gained:0,contact:false,reason:'open'};
 if(earth.megaExcavator.length>=MEGA_CAPACITY)return {gained:0,contact:true,reason:'full'};
 const protect=(x,z)=>{
  const a=x-p.x,b=z-p.z,c=Math.cos(p.yaw),s=Math.sin(p.yaw);
  return Math.abs(a*c-b*s)<MEGA_EXCAVATOR.width+.15&&Math.abs(a*s+b*c)<MEGA_EXCAVATOR.nose+.15;
 };
 const contacts=soilContacts(earth.height,megaEdge(p,from),megaEdge(p,to),{margin:.35,ignore:protect,resolution:earth.resolution});
 if(!contacts.length)return {gained:0,contact:false,reason:'air'};
 let gained=0;
 // At most one batch per contact, spread across the full swept edge.
 // Only actual soil below the edge can be cut; never dig under the tracks.
 for(let pass=0;pass<3&&gained<limit;pass++){
  let any=false;
  for(const q of contacts){
   if(gained>=limit)break;
   const gap=earth.height(q.x,q.z)-q.y;
   if(gap<-.13)continue;
   const n=earth.cut(q.x,q.z,Math.min(4,limit-gained,Math.max(1,Math.ceil((gap+.13)*8))),'megaExcavator',(x,z)=>!protect(x,z),true);
   if(n){gained+=n;any=true;}
  }
  if(!any)break;
 }
 if(gained)earth.settleTerrain(2200);
 return {gained,contact:true,reason:gained?'cut':'noBite'};
}
export function megaFits(p,clear){
 if(!excavatorFits(p,clear,MEGA_SCALE))return false;
 // Continuous, dense footprint avoids the large machine skipping small
 // buildings, vehicles or trees between ordinary samples.
 const c=Math.cos(p.yaw),s=Math.sin(p.yaw);
 for(let i=0;i<=12;i++)for(let j=0;j<=16;j++){
  const u=MEGA_EXCAVATOR.width*(i/6-1),v=-MEGA_EXCAVATOR.tail+(MEGA_EXCAVATOR.nose+MEGA_EXCAVATOR.tail)*j/16;
  if(!clear(p.x+u*c+v*s,p.z-u*s+v*c))return false;
 }
 return true;
}
