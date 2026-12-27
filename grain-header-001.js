// SET7 Cereal. Coordinates use the same drawing scale as the feederhouse.
import * as T from 'three';
const U=.0054,PI=Math.PI;
export const grainCut=Object.freeze({offset:365*U,halfWidth:327*U});
export const grainCompatible=crop=>crop==='wheat'||crop==='canola';
export const parkedHeader=({x,z,yaw})=>({x:x+1.35*Math.sin(yaw),z:z+1.35*Math.cos(yaw),yaw});
export function headerLocal(q,x,z){
 const s=Math.sin(q.yaw),c=Math.cos(q.yaw);
 return {side:(x-q.x)*c-(z-q.z)*s,front:(x-q.x)*s+(z-q.z)*c};
}
export function headerContains(q,x,z,r=0){
 if(!q)return false;
 const {side,front}=headerLocal(q,x,z);
 return Math.abs(side)<1.86+r&&front>-.04-r&&front<(Math.abs(side)>1.68 ? .94 : .78)+r;
}
export function headerApproach(q,p){
 const a=parkedHeader(p),{side,front}=headerLocal(q,a.x,a.z);
 return {gap:-front,aligned:Math.abs(side)<.145&&Math.cos(q.yaw-p.yaw)>.987};
}
export const headerFootprint=[-1.82,-1.35,-.9,-.45,0,.45,.9,1.35,1.82].flatMap(x=>[[x,1.4],[x,Math.abs(x)>1.7?2.23:1.99]]);

export function buildGrainHeader({box,cyl,beam,polygons,panel}){
 const frame=new T.Group(),auger=new T.Group(),reel=new T.Group(),knife=new T.Group(),bats=new T.Group();
 frame.name='combine_platform';auger.name='grain_screw';knife.name='grain_knife';reel.name='combine_reel';bats.name='grain_bats';
 frame.add(reel,auger,knife,bats);
 const B=(...a)=>box(frame,...a),L=(...a)=>beam(frame,...a);
 const shaft=(p,k,x,y,z,r,w,n=10)=>cyl(p,k,x,y,z,r,w,n,0,PI/2);
 // Floating table, open centre throat and side drive covers.
 B('forest',0,11,300,674,10,104);
 B('metal',0,16,336,663,4,48);
 B('green',0,19,259,666,9,24);
 B('black',0,39,252,95,34,5);
 B('leaf',0,75,252,676,7,10);
 for(const s of [-1,1]){
  B('green',s*194,45,254,276,57,7);
  B('deep',s*189,49,246,273,15,9);
  for(let i=0;i<5;i++)L('leaf',[s*(79+58*i),18,248],[s*(79+58*i),71,248],4);
  B('forest',s*54,56,246,8,53,15);
  B('gold',s*54,81,244,10,6,12);
  panel(frame,'green',s*334,18,[[241,13],[242,68],[281,68],[314,61],[359,21],[362,8],[267,5]]);
  panel(frame,'leaf',s*344,4,[[248,21],[250,60],[292,57],[332,23],[289,17]]);
  B('gold',s*347,42,272,2,4,40);
  shaft(frame,'deep',s*347,33,308,11,5);
  shaft(frame,'steel',s*351,33,308,4,4,6);
  panel(frame,'gold',s*334,14,[[328,10],[338,32],[378,20],[424,6],[420,3],[370,7]]);
  L('dark',[s*334,14,396],[s*334,6,424],5);
  L('green',[s*330,66,252],[s*330,94,313],10);
  L('green',[s*330,94,313],[s*330,94,367],9);
  L('dark',[s*331,42,280],[s*331,76,312],6);
  L('steel',[s*331,76,312],[s*331,92,330],4);
  shaft(frame,'rim',s*335,94,367,12,9);
  shaft(frame,'dark',s*341,94,367,5,5,6);
  B('red',s*332,66,242,15,6,4);
  // Opposite-handed flights feed the centre from both ends.
  const pt=(i,r)=>[s*(52+269*i/40),Math.cos(i*.59)*r,Math.sin(i*.59)*r];
  const flight=[];
  for(let i=0;i<40;i++){
   const a=pt(i,12),b=pt(i,27),c=pt(i+1,27),d=pt(i+1,12);
   flight.push([a,b,c],[a,c,d],[a,c,b],[a,d,c]);
  }
  polygons(auger,'leaf',flight);
 }
 auger.position.set(0,45,294);
 shaft(auger,'green',0,0,0,13,656,12);
 for(let i=-3;i<=3;i++)box(auger,'steel',i*13,0,0,2,42,3,i*.25);
 // Sliding sickle against fixed guards. The triangles face up.
 B('black',0,18,354,660,5,10);
 for(const [p,k,base,y,tip] of [[frame,'dark',357,17,375],[knife,'steel',351,21,368]]){
  const faces=[];
  for(let i=-32;i<=32;i++){
   const x=i*10;
   faces.push([[x-5,y,base],[x,y-2,tip],[x+5,y,base]]);
  }
  polygons(p,k,faces);
 }
 // Hexagonal reel spiders turn with the shaft. The tine bars follow the
 // same orbit but stay upright, like an eccentric pick-up reel.
 reel.position.set(0,94,367);bats.position.copy(reel.position);
 shaft(reel,'dark',0,0,0,6,667,10);
 const bars=[];
 for(let i=0;i<6;i++){
  const a=i*PI/3,y=46*Math.cos(a),z=46*Math.sin(a);
  for(const x of [-320,-108,108,320]){
   beam(reel,'black',[x,0,0],[x,y,z],3.5);
   beam(reel,'dark',[x,y,z],[x,46*Math.cos(a+PI/3),46*Math.sin(a+PI/3)],3);
  }
  const teeth=[];
  for(let j=-17;j<=17;j++){
   const x=j*18;
   const a=[x-1,y,z],b=[x+1,y,z],c=[x+.6,y-21,z-4],d=[x-.6,y-21,z-4];
   teeth.push([a,b,c],[a,c,d],[a,c,b],[a,d,c]);
  }
  box(bats,'dark',0,y,z,642,5,4);
  polygons(bats,'black',teeth);
  bars.push({a,y,z,count:36+teeth.length*3});
 }
 let phase=0,base=null;
 function rotate(dt,speed){
  phase=(phase+dt*Math.max(4,Math.abs(speed)*4.6))%(2*PI);
  reel.rotation.x=phase;auger.rotation.x=(auger.rotation.x+dt*13)%(2*PI);
  knife.position.x=4.8*Math.sin(phase*10);
  const mesh=bats.children[0],pos=mesh.geometry.attributes.position;
  if(!base){
   base=pos.array.slice();pos.setUsage(T.DynamicDrawUsage);
   mesh.geometry.boundingSphere=new T.Sphere(new T.Vector3(),340);
  }
  let j=0;
  for(const bar of bars){
   const dy=46*Math.cos(phase+bar.a)-bar.y,dz=46*Math.sin(phase+bar.a)-bar.z;
   for(const end=j+3*bar.count;j<end;j+=3){pos.array[j+1]=base[j+1]+dy;pos.array[j+2]=base[j+2]+dz;}
  }
  pos.needsUpdate=true;
 }
 return {frame,rotate};
}

export function grainWork(farm,id,x,z,dx,dz){
 if(!grainCompatible(farm.get(id)?.crop))return {changed:0};
 return farm.work(id,'harvest',x,z,dx,dz,grainCut);
}
