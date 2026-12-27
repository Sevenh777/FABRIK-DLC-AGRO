// Platform coordinates relative to the lift pins, +Z forward.
import * as T from 'three';
export const grainHeader={id:'grain',socket:.7,edge:1.38,halfWidth:1.06};
export function parkGrain({x,z,yaw}){
 return {x:x+.7*Math.sin(yaw),z:z+.7*Math.cos(yaw),yaw};
}
export function atHeader(q,x,z,pad=0){
 if(!q)return false;
 const s=Math.sin(q.yaw),c=Math.cos(q.yaw),dx=x-q.x,dz=z-q.z;
 return Math.abs(dx*c-dz*s)<1.08+pad&&Math.abs(dx*s+dz*c-.484)<.225+pad;
}
export function approach(q,p){
 const a=parkGrain(p),dx=q.x-a.x,dz=q.z-a.z,s=Math.sin(q.yaw),c=Math.cos(q.yaw);
 return {gap:dx*s+dz*c,aligned:Math.abs(dx*c-dz*s)<.14&&Math.cos(p.yaw-q.yaw)>.98};
}
export function buildGrainHeader({box,cyl,beam,polygons}){
 const platform=new T.Group(),reel=new T.Group(),knife=new T.Group(),auger=new T.Group();
 platform.name='combine_platform';reel.name='combine_reel';auger.name='grain_screw';knife.name='grain_knife';
 platform.add(reel,auger,knife);
 box(platform,'red',0,-.333,.47,2.14,.064,.447);
 box(platform,'red',0,-.18,.297,2.12,.29,.063);
 box(platform,'top',0,-.027,.298,2.15,.035,.08);
 box(platform,'black',0,-.294,.618,2.1,.022,.13);
 for(let i=-21;i<=21;i++){
  const x=i*.048;
  polygons(knife,'grey',[[[x-.023,-.28,.646],[x,-.28,.718],[x+.023,-.28,.646]]]);
 }
 for(const s of [-1,1]){
  box(platform,'red',s*1.038,-.202,.474,.069,.223,.374,.16);
  beam(platform,'gold',[s*1.033,-.181,.574],[s*1.047,-.321,.838],.065,.074);
  beam(platform,'black',[s*.998,-.064,.306],[s*.998,.085,.716],.048);
  cyl(platform,'gold',s*1.007,.085,.716,.054,.071,8,0,Math.PI/2);
  // Opposed helical flights feed the centre throat.
  const pt=(i,r)=>[s*(.129+.858*i/34),Math.cos(i*.55)*r,Math.sin(i*.55)*r];
  const faces=[];
  for(let i=0;i<34;i++){
   const a=pt(i,.053),b=pt(i,.119),c=pt(i+1,.119),d=pt(i+1,.053);
   faces.push([a,b,c],[a,c,d],[c,b,a],[d,c,a]);
  }
  polygons(auger,'top',faces);
 }
 auger.position.set(0,-.18,.449);
 cyl(auger,'ruby',0,0,0,.064,2,12,0,Math.PI/2);
 box(auger,'grey',0,0,0,.24,.187,.021);
 reel.position.set(0,.085,.716);
 cyl(reel,'black',0,0,0,.029,1.983,8,0,Math.PI/2);
 for(let i=0;i<6;i++){
  const a=i*Math.PI/3,y=Math.cos(a)*.176,z=Math.sin(a)*.176;
  for(const x of [-.96,0,.96]){
   beam(reel,'black',[x,0,0],[x,y,z],.018);
   beam(reel,'black',[x,y,z],[x,.176*Math.cos(a+Math.PI/3),.176*Math.sin(a+Math.PI/3)],.014);
  }
  box(reel,'black',0,y,z,1.95,.024,.018,a);
  for(let j=-7;j<=7;j++){
   const x=j*.129,a=[x-.006,y,z],b=[x+.006,y,z],c=[x,y*1.34,z*1.34],d=[x,y-z*.041,z+y*.041];
   polygons(reel,'black',[[a,b,c],[b,d,c],[d,a,c],[c,b,a],[c,d,b],[c,a,d]]);
  }
 }
 let phase=0;
 return {platform,step(dt,running){
  if(!running)return;
  phase+=dt*4.6;reel.rotation.x=phase;auger.rotation.x=-phase*2.1;knife.position.x=.023*Math.sin(phase*12);
 }};
}
