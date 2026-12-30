import * as T from 'three';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';
import {WHEEL_MACHINE,WHEEL_GEOMETRY as G,wheelPacketPoint} from './bucketwheel-001.js?v=001';
import {set7Badges,set7Identity} from './set7-brand-001.js?v=002';
const C={frame:0x69716b,steel:0x9ca59a,deck:0x4a514e,dark:0x303732,edge:0x838d83,track:0x393a35,shoe:0x655b44,rail:0xd9b04c,oxide:0x906241,cut:0xb5b3a2,glass:0x4c7785,shell:0xb0b0a1,black:0x202723,soil:0x825639,lamp:0xeedca8};
const M=Object.fromEntries(Object.entries(C).map(([k,v])=>[k,new T.MeshStandardMaterial({color:v,roughness:k==='glass'?.27:.82,metalness:['steel','cut','edge'].includes(k)?.37:.12,...(k==='glass'?{transparent:true,opacity:.50,depthWrite:false}:k==='lamp'?{emissive:0xffd790,emissiveIntensity:1.2}:{})})]));
const box=new T.BoxGeometry(1,1,1),cyl=new T.CylinderGeometry(.5,.5,1,10);
const axis=new T.Vector3(0,1,0),v1=new T.Vector3(),v2=new T.Vector3(),d=new T.Vector3(),o=new T.Object3D();
const matrix=new T.Matrix4(),local=new T.Matrix4();
function builder(group){
 const lists={};let transform=null;
 function add(g,k,x,y,z,sx,sy,sz,rx=0,ry=0,rz=0){
  o.position.set(x,y,z);o.rotation.set(rx,ry,rz);o.scale.set(sx,sy,sz);o.updateMatrix();
  matrix.copy(o.matrix);if(transform)matrix.premultiply(transform);
  (lists[k]??=[]).push(g.clone().applyMatrix4(matrix));
 }
 function bar(k,a,b,w=.10){
  v1.set(...a);v2.set(...b);d.subVectors(v2,v1);o.position.copy(v1).lerp(v2,.5);o.quaternion.setFromUnitVectors(axis,d.clone().normalize());o.scale.set(w,d.length(),w);o.updateMatrix();
  matrix.copy(o.matrix);if(transform)matrix.premultiply(transform);
  (lists[k]??=[]).push(box.clone().applyMatrix4(matrix));
 }
 function finish(panel=false){for(const [k,list] of Object.entries(lists)){const parts=list.map(g=>g.index?g.toNonIndexed():g),geom=mergeGeometries(parts);for(const g of new Set([...list,...parts]))g.dispose();const mesh=new T.Mesh(geom,M[k]);if(panel)mesh.userData.damagePanel=true;group.add(mesh);}}
 return {box:(...args)=>add(box,...args),roll:(k,x,y,z,r,w)=>add(cyl,k,x,y,z,r*2,w,r*2,0,0,Math.PI/2),bar,geo:add,finish,transform:m=>{transform=m;}};
}
function rail(b,x,z0,z1,y){for(let z=z0;z<=z1+.001;z+=1.25)b.bar('rail',[x,y,z],[x,y+.78,z],.075);for(const h of [.39,.78])b.bar('rail',[x,y+h,z0],[x,y+h,z1],.065);}
const TRACK_R=.72,TRACK_LINE=2.7,TRACK_LOOP=TRACK_LINE*2+2*Math.PI*TRACK_R,TRACK_COUNT=32;
function trackPoint(t,p){t=((t%TRACK_LOOP)+TRACK_LOOP)%TRACK_LOOP;if(t<TRACK_LINE){p.set(0,1.48,t-TRACK_LINE/2);return 0;}
 if((t-=TRACK_LINE)<Math.PI*TRACK_R){const a=t/TRACK_R;p.set(0,.76+TRACK_R*Math.cos(a),TRACK_LINE/2+TRACK_R*Math.sin(a));return a;}
 if((t-=Math.PI*TRACK_R)<TRACK_LINE){p.set(0,.04,TRACK_LINE/2-t);return Math.PI;}
 const a=Math.PI+(t-TRACK_LINE)/TRACK_R;p.set(0,.76+TRACK_R*Math.cos(a),-TRACK_LINE/2+TRACK_R*Math.sin(a));return a;}
function track(root,x,z){
 const group=new T.Group();group.position.set(x,0,z);root.add(group);group.name='Carro de esteira';
 const b=builder(group);b.box('dark',0,.76,0,1.66,.84,2.92);b.box('deck',0,.90,0,1.73,.32,2.6);
 for(const z of [-1.35,-.92,-.46,0,.46,.92,1.35]){const end=Math.abs(z)>1.3;b.roll('track',0,end?.76:.49,z,end?.68:.43,1.70);b.roll('steel',Math.sign(x)*.855,end?.76:.49,z,end?.25:.15,.07);}
 b.finish();
 const pads=new T.InstancedMesh(box,M.shoe,TRACK_COUNT),ribs=new T.InstancedMesh(box,M.track,TRACK_COUNT*2);group.add(pads,ribs);const p=new T.Vector3();
 for(const m of [pads,ribs]){m.frustumCulled=false;m.instanceMatrix.setUsage(T.DynamicDrawUsage);}
 let previous=NaN;
 function update(travel){if(previous===travel)return;previous=travel;for(let i=0;i<TRACK_COUNT;i++){const a=trackPoint(i*TRACK_LOOP/TRACK_COUNT+travel,p);o.position.copy(p);o.rotation.set(a,0,0);o.scale.set(1.85,.12,.292);o.updateMatrix();pads.setMatrixAt(i,o.matrix);for(let j=0;j<2;j++){o.position.set((j-.5)*.91,p.y+.079*Math.cos(a),p.z+.079*Math.sin(a));o.scale.set(.80,.055,.125);o.updateMatrix();ribs.setMatrixAt(i*2+j,o.matrix);}}pads.instanceMatrix.needsUpdate=ribs.instanceMatrix.needsUpdate=true;}
 update(0);return update;
}
function truss(b,x,z0,z1,y0,y1,depth,segments){
 for(const s of [-1,1]){const a=s*x;
  b.bar('steel',[a,y0-depth*.5,z0],[a,y1-depth*.5,z1],.18);b.bar('steel',[a,y0+depth*.5,z0],[a,y1+depth*.5,z1],.16);
  for(let i=0;i<=segments;i++){const t=i/segments,z=z0+(z1-z0)*t,y=y0+(y1-y0)*t;
   b.bar('frame',[a,y-depth*.5,z],[a,y+depth*.5,z],.13);
   if(i<segments){const t2=(i+1)/segments,zz=z0+(z1-z0)*t2,yy=y0+(y1-y0)*t2;
    b.bar('edge',[a,y+(i%2?1:-1)*depth*.5,z],[a,yy+(i%2?-1:1)*depth*.5,zz],.12);
    b.bar('frame',[-x,y-depth*.5,z],[x,yy-depth*.5,zz],.095);
   }
   if(s===1){for(const h of [-depth*.5,depth*.5])b.bar('steel',[-x,y+h,z],[x,y+h,z],.13);}
  }
 }
}
function movingBelt(group,z0,z1,y0,y1,width){
 const b=builder(group),z=(z0+z1)*.5,y=(y0+y1)*.5,dy=y1-y0,dz=z1-z0,a=-Math.atan2(dy,dz),length=Math.hypot(dy,dz);
 b.box('black',0,y-.065,z,width,.12,length,a);
 for(const x of [-width*.55,width*.55])b.bar('edge',[x,y0+.035,z0],[x,y1+.035,z1],.13);
 for(let i=0;i<=Math.ceil(length/.78);i++){const t=i/Math.ceil(length/.78);b.roll('deck',0,y0+dy*t-.16,z0+dz*t,.145,width+.12);}
 b.finish();
 const n=Math.ceil(length/.48),mesh=new T.InstancedMesh(box,M.deck,n);mesh.instanceMatrix.setUsage(T.DynamicDrawUsage);mesh.frustumCulled=false;group.add(mesh);
 return progress=>{for(let i=0;i<n;i++){const t=(((i/n-progress/length)%1)+1)%1;o.position.set(0,y0+dy*t+.028,z0+dz*t);o.rotation.set(a,0,0);o.scale.set(width*.95,.043,.085);o.updateMatrix();mesh.setMatrixAt(i,o.matrix);}mesh.instanceMatrix.needsUpdate=true;};
}
function hoist(group,b){
 const m=new T.Mesh(cyl,M.black);group.add(m);m.name='Cabo de suspensão';
 return (a,end)=>{v1.copy(a);v2.copy(end);d.subVectors(v2,v1);m.position.copy(v1).lerp(v2,.5);m.scale.set(b,d.length(),b);m.quaternion.setFromUnitVectors(axis,d.normalize());};
}
export function createBucketWheel(scene){
 const root=new T.Group(),upper=new T.Group(),boom=new T.Group(),wheel=new T.Group(),glass=new T.Group();
 root.name=WHEEL_MACHINE.name;root.rotation.order='YXZ';root.userData.damagePolicy='shell-only';set7Identity(root,'bucketwheel');root.userData.vehicleName=WHEEL_MACHINE.name;scene.add(root);root.add(upper);upper.add(boom,glass);
 boom.position.set(0,G.pivotY,G.pivotZ);boom.add(wheel);wheel.position.set(0,0,G.length);wheel.name='Roda escavadora · 14 caçambas';
 const tracks=[track(root,-2.8,-2.55),track(root,-2.8,2.55),track(root,2.8,-2.55),track(root,2.8,2.55)];
 const base=builder(root),body=builder(upper),shell=builder(upper),window=builder(glass),arm=builder(boom),rotor=builder(wheel);
 base.box('dark',0,1.37,0,6.65,1.20,7.34);base.box('steel',0,2.02,0,7.6,.38,9.30);
 base.geo(cyl,'dark',0,2.31,0,5.95,.54,5.95);base.finish();
 shell.geo(cyl,'shell',0,2.71,0,6.65,.45,6.65);shell.box('shell',0,3.28,-1.8,6.35,1.1,4.0);shell.box('dark',0,3.91,-2.3,6.8,.24,3.1);
 for(const s of [-1,1]){
  shell.box('deck',s*3.18,3.19,-1.55,.055,.72,2.55);
  for(let i=0;i<10;i++)shell.box('dark',s*3.22,3.18,-2.65+i*.21,.035,.51,.08);
 }
 shell.finish(true);
 body.box('deck',0,3.01,0,7.9,.22,8.55);
 for(const x of [-3.86,3.86])rail(body,x,-4.12,4.05,3.14);
 for(const z of [-4.14,4.16]){for(const x of [-3.8,-2.5,-1.25,-.52,.52,1.25,2.5,3.8])body.bar('rail',[x,3.14,z],[x,3.92,z],.075);
  for(const y of [3.53,3.92]){body.bar('rail',[-3.8,y,z],[-.52,y,z],.065);body.bar('rail',[.52,y,z],[3.8,y,z],.065);if(z<0)body.bar('rail',[-.52,y,z],[.52,y,z],.065);}
 }
 // Upper access bottoms above fixed stair and crawler tracks for every slew angle.
 for(let i=0;i<6;i++){const t=i/5;body.box('steel',0,2.44+.58*t,4.85-.67*t,.91,.07,.212);}
 for(const x of [-.51,.51]){body.bar('rail',[x,2.44,4.85],[x,3.14,4.16],.08);body.bar('rail',[x,3.11,4.85],[x,3.81,4.16],.068);}

 // A fixed lower ladder within the open centre of the front track frames.
 // The upper revolving access deck remains entirely above the track envelope.
 const ladder=builder(root);for(let i=0;i<10;i++){const t=i/9;ladder.box('steel',0,.15+2.05*t,5.02-1.05*t,.90,.08,.27);}
 for(const x of [-.52,.52])ladder.bar('rail',[x,.12,5.12],[x,2.18,3.94],.105);
 ladder.box('deck',0,2.20,4.05,1.2,.09,.65);ladder.finish();
 // Tower: tall open lattice frames, cross bracing and cable drums.
 for(const side of [-1,1]){
  const x=side*1.65;
  body.bar('frame',[x,3.25,-3.3],[x,13.2,-1.85],.35);
  body.bar('steel',[x,3.25,.12],[x*.82,13.2,-.78],.27);
  for(let i=0;i<5;i++){const t=i/5,tt=(i+1)/5,y=3.25+9.95*t,yy=3.25+9.95*tt;
   const za=-3.3+1.45*t,zb=.12-.90*t,za2=-3.3+1.45*tt,zb2=.12-.90*tt;
   body.bar('edge',[x,y,za],[x,y,zb],.19);
   body.bar('frame',[x,y,za],[x*.9,yy,zb2],.17);body.bar('frame',[x,y,zb],[x,yy,za2],.14);
   body.bar('steel',[-1.65,y,za],[1.65,yy,za2],.12);
  }
 }
 body.box('deck',0,13.20,-1.35,4.0,.34,2.2);body.box('dark',0,13.60,-1.38,3.15,.55,1.35);
 for(const x of [-1.88,1.88])rail(body,x,-2.42,-.32,13.39);
 body.roll('dark',0,13.56,-1.10,.50,3.38);body.roll('steel',0,13.56,-1.10,.34,3.52);
 body.box('deck',0,8.55,-2.1,3.76,.21,2.1);rail(body,-1.84,-3.05,-1.05,8.70);rail(body,1.84,-3.05,-1.05,8.70);
 // Operator's elevated cab and service stairs, beside (never inside) the boom.
 const cx=-2.55,cz=2.65;
 body.box('deck',cx,4.68,cz,2.15,.25,2.35);body.box('dark',cx,6.03,cz,2.24,.17,2.44);
 body.box('shell',cx,4.98,cz,2.04,.38,2.22);
 for(const x of [cx-.98,cx+.98])for(const z of [cz-1.08,cz+1.08])body.bar('dark',[x,5.14,z],[x,5.95,z],.11);
 for(const x of [cx-.99,cx+.99])window.box('glass',x,5.54,cz,.035,.81,2.08);
 for(const z of [cz-1.09,cz+1.09])window.box('glass',cx,5.54,z,1.91,.81,.035);
 body.box('dark',cx,5.24,cz-.35,.78,.20,.72);body.box('dark',cx,5.57,cz-.64,.82,.62,.16);body.box('edge',cx,5.24,cz+.72,1.52,.22,.35);
 body.box('deck',-3.48,4.68,1.35,.68,.17,1.05);
 for(let i=0;i<10;i++){const t=i/9;body.box('steel',-3.48,3.14+1.46*t,-.50+1.45*t,.75,.08,.23);}
 for(const x of [-3.86,-3.10]){body.bar('rail',[x,3.14,-.55],[x,4.67,1.0],.095);body.bar('rail',[x,3.82,-.55],[x,5.35,1.0],.070);}
 body.roll('steel',0,G.pivotY,G.pivotZ,.45,3.95);
 // Rear conveyor truss anchored above the counterweight.
 truss(body,1.30,-.75,G.rearZ,4.08,G.rearY-.20,1.36,6);
 for(const x of [-1.12,1.12])body.bar('steel',[x,3.34,-3.65],[x,4.85,-8.15],.24);
 body.box('shell',0,3.52,-4.25,4.45,.70,1.12);body.box('dark',0,G.rearY-.52,G.rearZ,.98,1.05,.64);
 body.finish();window.finish();
 set7Badges(upper,[-1,1].map(s=>({x:s*3.235,y:3.62,z:-2.35,width:1.26,yaw:s*Math.PI/2})));
 const rearBelt=movingBelt(upper,G.rearZ,-.75,G.rearY,4.30,1.83);
 // Front boom is a true open steel truss; the outer fork supports the
 // bucket wheel at its axle while keeping the belt within the central gap.
 truss(arm,1.78,.05,G.length-.25,0,0,1.92,10);
 for(const x of [-1.78,1.78]){arm.bar('steel',[x,.92,G.length-2.8],[x,0,G.length],.31);arm.bar('steel',[x,-.92,G.length-2.8],[x,0,G.length],.31);}
 arm.roll('dark',0,0,G.length,.49,4.04);arm.roll('steel',0,0,0,.38,3.85);
 arm.box('deck',0,.25,G.length-1.40,2.15,.26,2.0);
 for(const x of [-1.83,1.83])rail(arm,x,.25,G.length-3.3,.98);
 arm.finish();
 const frontBelt=movingBelt(boom,.05,G.length-1.25,1.05,1.05,1.83);
 // Wheel has two open ribs, hub, and fourteen outward-facing steel buckets.
 const torus=new T.TorusGeometry(3.05,.17,6,36);
 for(const s of [-1,1]){
  rotor.geo(torus,'steel',s*1.32,0,0,1,1,1,0,Math.PI/2);
  rotor.geo(new T.TorusGeometry(2.55,.10,5,32),'frame',s*1.32,0,0,1,1,1,0,Math.PI/2);
  for(let i=0;i<14;i++){const a=i*Math.PI*2/14;rotor.bar('frame',[s*1.32,0,0],[s*1.32,Math.cos(a)*3.03,Math.sin(a)*3.03],.22);const next=a+.20;rotor.bar('edge',[s*1.32,Math.cos(a)*2.10,Math.sin(a)*2.10],[s*1.32,Math.cos(next)*3.03,Math.sin(next)*3.03],.12);}
 }
 rotor.roll('dark',0,0,0,.65,2.98);rotor.roll('steel',0,0,0,.34,3.10);
 for(let i=0;i<14;i++){
  local.makeRotationX(-i*Math.PI*2/14);rotor.transform(local);
  // Each bucket is a hollow scoop, not a solid tooth or saw blade.
  rotor.box('oxide',0,-3.49,.06,2.82,.22,1.05,-.055);
  rotor.box('steel',0,-3.18,-.51,2.82,.66,.15,-.15);
  for(const s of [-1,1]){
   rotor.box('oxide',s*1.35,-3.22,.03,.14,.61,1.03,-.07);
   rotor.bar('cut',[s*1.35,-3.47,-.37],[s*1.35,-3.50,.61],.10);
  }
  rotor.box('cut',0,-3.56,.59,2.86,.16,.24);
  for(let j=0;j<7;j++)rotor.box('cut',(j-3)*.39,-3.59,.75,.24,.17,.26,-.08);
 }
 rotor.transform(null);rotor.finish();torus.dispose();
 const ropes=[hoist(upper,.085),hoist(upper,.085)],endpoint=new T.Vector3(),anchor=new T.Vector3();
 const packets=new T.InstancedMesh(new T.IcosahedronGeometry(1,0),M.soil,160);packets.name='Terra real em trânsito';packets.count=0;packets.frustumCulled=false;packets.instanceMatrix.setUsage(T.DynamicDrawUsage);upper.add(packets);
 const lamps=new T.Mesh(box,M.lamp);lamps.position.set(cx,5.94,cz+1.14);lamps.scale.set(1.32,.12,.12);upper.add(lamps);
 let lastBelt=NaN;
 function render(p,arm,process,travel={left:0,right:0}){
  root.position.set(p.x,p.ground??0,p.z);root.rotation.set(p.pitch??0,p.yaw,p.roll??0,'YXZ');upper.rotation.y=arm.swing;boom.rotation.x=arm.tilt;wheel.rotation.x=process.phase;
  root.updateMatrixWorld(true);
  for(let i=0;i<2;i++){const s=i?1:-1;anchor.set(s*1.18,13.45,-1.1);boom.localToWorld(endpoint.set(s*1.76,1.05,G.length-3.1));upper.worldToLocal(endpoint);ropes[i](anchor,endpoint);}
  tracks[0](travel.left);tracks[1](travel.left);tracks[2](travel.right);tracks[3](travel.right);
  if(process.belt!==lastBelt){frontBelt(process.belt);rearBelt(process.belt);lastBelt=process.belt;}
  let n=0;for(const packet of process.packets){if(n>=160)break;const pt=wheelPacketPoint(arm,packet.t,packet.spread),size=Math.min(.63,.10+Math.cbrt(packet.n)*.09);
   o.position.set(pt.x,pt.y+.09,pt.z);o.rotation.set(.3+n*.18,n*.5,n*.7);o.scale.set(size*1.35,size*.80,size);o.updateMatrix();packets.setMatrixAt(n++,o.matrix);}
  packets.count=n;if(n)packets.instanceMatrix.needsUpdate=true;
 }
 return {root,upper,boom,wheel,packets,render,setInterior(on){glass.visible=!on;},eye(out){return upper.localToWorld(out.set(cx,5.72,cz+.52));}};
}
