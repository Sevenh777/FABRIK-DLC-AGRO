import * as T from 'three';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';
import {MINE_HAULER as S} from './mine-hauler-001.js';
const mat=(c,m=.16,r=.72)=>new T.MeshStandardMaterial({color:c,metalness:m,roughness:r,flatShading:true});
const gold=mat(0xd79a27),edge=mat(0xf0b535),dark=mat(0x252b2d,.35),steel=mat(0x78848a,.65),rubber=mat(0x232524,.05,.95),tread=mat(0x343735,.04,.96),glass=mat(0x224552,.45,.23),soil=mat(0x82542b,.01,1),lamp=mat(0xffedc1);
const red=mat(0x9c2525),rail=mat(0x24292a),inside=mat(0xb17920),black=mat(0x11191a);
const boxGeo=new T.BoxGeometry(1,1,1),cylGeo=new T.CylinderGeometry(1,1,1,20),bevelGeo=new T.CylinderGeometry(1,.94,1,24),v=new T.Vector3(),axis=new T.Vector3(0,1,0);
function box(g,x,y,z,w,h,d,m){const q=new T.Mesh(boxGeo,m);q.position.set(x,y,z);q.scale.set(w,h,d);g.add(q);return q;}
function cylinder(g,x,y,z,r,len,m,side=false){const q=new T.Mesh(cylGeo,m);q.position.set(x,y,z);q.scale.set(r,len,r);if(side)q.rotation.z=Math.PI/2;g.add(q);return q;}
function tube(g,a,b,r,m){const d=new T.Vector3(...b).sub(new T.Vector3(...a)),q=new T.Mesh(cylGeo,m);q.position.fromArray(a).addScaledVector(d,.5);q.quaternion.setFromUnitVectors(axis,d.clone().normalize());q.scale.set(r,d.length(),r);g.add(q);return q;}
function plate(g,ps,m){const verts=new Float32Array([...ps[0],...ps[1],...ps[2],...ps[0],...ps[2],...ps[3]]);const geo=new T.BufferGeometry();geo.setAttribute('position',new T.BufferAttribute(verts,3));geo.computeVertexNormals();const q=new T.Mesh(geo,m);g.add(q);return q;}
const panelMat=gold.clone();panelMat.side=T.DoubleSide;const innerMat=inside.clone();innerMat.side=T.DoubleSide;
function label(g,x,y,z,w,h,text,rotation=0){
 if(typeof document==='undefined')return;
 const cv=document.createElement('canvas');cv.width=512;cv.height=128;const c=cv.getContext('2d');if(!c)return;
 c.fillStyle='#1c2527';c.fillRect(0,0,512,128);c.fillStyle='#d54b38';c.fillRect(0,116,512,12);c.font='bold 70px sans-serif';c.textAlign='center';c.textBaseline='middle';c.fillStyle='#fff';c.fillText(text,256,59);
 const t=new T.CanvasTexture(cv);t.colorSpace=T.SRGBColorSpace;const q=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map:t}));q.position.set(x,y,z);q.rotation.y=rotation;g.add(q);
}
export function createMineHauler(scene){
 const root=new T.Group();root.name=S.name;root.userData={damagePolicy:"shell-only",brand:'SET7',vehicleName:S.name};scene.add(root);
 const truck=new T.Group();root.add(truck);
 // Chassis, axles and differential housings.
 box(truck,0,2.06,0,2.1,.66,9.15,dark);
 for(const x of [-1.02,1.02])box(truck,x,2.44,0,.30,.30,8.7,steel);
 for(const z of [S.front,S.rear]){cylinder(truck,0,1.56,z,.28,5.2,dark,true);cylinder(truck,0,1.56,z,.68,1.18,gold,true);}
 box(truck,0,2.75,2.5,5.6,.45,3.3,gold);box(truck,0,1.75,4.66,5.9,.45,.62,edge);
 box(truck,0,3.42,3.96,2.7,2.62,.55,dark);
 // Large black radiator and horizontal louvers under the driver's platform.
 for(let i=0;i<11;i++)box(truck,0,2.32+i*.20,4.26,2.56,.11,.10,steel);
 box(truck,0,4.39,3.15,6.12,.25,2.74,gold);
 for(const x of [-2.48,2.48]){box(truck,x,3.64,3.64,1.50,.26,2.35,dark);box(truck,x,3.79,4.62,1.39,.38,.25,gold);label(truck,x,3.79,4.76,1.26,.30,'H-797');}
 // Front steel stairs run diagonally from bumper to deck, above the tyre.
 for(let i=0;i<12;i++){const t=i/11,x=-1.46+t*2.35,y=1.98+t*2.44;box(truck,x,y,4.56,.34,.105,.58,edge);
  if(i%3===0)tube(truck,[x,y,4.85],[x,y+.76,4.85],.035,rail);}
 tube(truck,[-1.62,2.72,4.85],[1.06,5.16,4.85],.045,rail);tube(truck,[-1.64,1.92,4.27],[1.07,4.51,4.27],.08,gold);
 for(const x of [-2.95,-1.75,-.55,.68,2.95])tube(truck,[x,4.48,4.52],[x,5.28,4.52],.045,rail);
 for(const h of [4.84,5.28]){tube(truck,[-2.95,h,4.52],[-1.1,h,4.52],.045,rail);tube(truck,[1.08,h,4.52],[2.95,h,4.52],.045,rail);}
 // Cab offset on driver's right, windows recessed in heavy frames.
 const cab=new T.Group();cab.position.set(1.65,4.48,2.7);truck.add(cab);
 box(cab,0,.18,0,1.60,.36,1.55,gold);
 box(cab,0,1.50,0,1.8,.19,1.85,dark);
 const windows=new T.Group();cab.add(windows);
 box(windows,0,.92,.78,1.46,.95,.07,glass);box(windows,0,.92,-.77,1.46,.95,.07,glass);
 for(const x of [-.78,.78]){box(windows,x,.92,0,.07,.95,1.45,glass);for(const z of [-.79,.79])box(cab,x,.91,z,.095,1.20,.095,dark);}
 box(cab,0,.40,.71,1.47,.30,.15,gold);box(cab,0,.43,-.69,1.47,.42,.14,gold);
 box(cab,0,.48,-.18,.51,.30,.53,dark);box(cab,0,.85,-.39,.51,.72,.14,dark);box(cab,0,.68,.53,1.20,.25,.38,dark);
 const steering=cylinder(cab,-.25,.95,.36,.25,.07,black);steering.rotation.x=.6;
 for(const x of [-2.45,2.45]){tube(truck,[x,4.92,3.45],[x*1.30,4.92,3.88],.06,dark);box(truck,x*1.30,4.92,3.88,.17,.45,.30,dark);}
 // Overhead protective canopy at front, fixed (bed pivots independently).
 
 for(const x of [-2.78,2.78]){box(truck,x,3.95,4.79,.35,.21,.08,lamp);}
 for(const x of [-1.85,1.85]){box(truck,x,1.98,4.99,.42,.18,.10,lamp);box(truck,x,2.61,-4.59,.3,.22,.12,red);}
 // Six tyres, paired on the rear. Each tread is instanced, each wheel rolls.
 const wheels=[];
 for(const [z,front] of [[S.front,true],[S.rear,false]])for(const side of [-1,1]){
  const joint=new T.Group();joint.position.set(side*S.track,S.radius,z);truck.add(joint);
  const spin=new T.Group();joint.add(spin);wheels.push({joint,spin,front,side});
  const offsets=front?[0]:[-side*.48,side*.48];
  for(const off of offsets){const width=front?1.18:.82;
   const tire=new T.Mesh(bevelGeo,rubber);tire.rotation.z=Math.PI/2;tire.scale.set(S.radius,width,S.radius);tire.position.x=off;spin.add(tire);
   cylinder(spin,off+side*(width*.51),0,0,.87,.085,gold,true);
   cylinder(spin,off+side*(width*.59),0,0,.50,.14,dark,true);cylinder(spin,off+side*(width*.68),0,0,.32,.17,edge,true);
   const mesh=new T.InstancedMesh(boxGeo,tread,36),dummy=new T.Object3D();
   for(let j=0;j<36;j++){const a=j*2*Math.PI/36;dummy.position.set(off,Math.cos(a)*1.52,Math.sin(a)*1.52);dummy.rotation.set(a,0,(j%2?.10:-.10));dummy.scale.set(width*.94,.12,.23);dummy.updateMatrix();mesh.setMatrixAt(j,dummy.matrix);}
   spin.add(mesh);
  }
 }
 // Wide scoop-shaped open tipper. Mesh panels have tapered walls and ribs.
 const bed=new T.Group();bed.position.set(0,3.02,-4.75);truck.add(bed);
 box(bed,0,3.24,8.11,6.35,.28,3.25,edge);box(bed,0,3.22,9.74,5.94,.21,.07,dark);label(bed,0,3.22,9.787,3.85,.22,'S E T 7');
 for(const x of [-2.78,2.78])tube(bed,[x,2.40,6.25],[x,3.13,8.10],.18,gold);
 const bl=-2.36,br=2.36,tl=-3.10,tr=3.10,back=-.65,fore=6.25;
 box(bed,0,.30,2.80,4.73,.32,6.90,inside);
 plate(bed,[[bl,.38,back],[tl,2.48,-.78],[tl,2.48,fore],[bl,.38,fore]],panelMat);
 plate(bed,[[br,.38,fore],[tr,2.48,fore],[tr,2.48,-.78],[br,.38,back]],panelMat);
 plate(bed,[[bl,.38,fore],[tl,2.48,fore],[tr,2.48,fore],[br,.38,fore]],innerMat);
 // Open tail for gravity dumping, upward kick at the rear.
 plate(bed,[[bl,.38,back],[br,.38,back],[tr,.82,-.92],[tl,.82,-.92]],innerMat);
 for(const x of [tl,tr]){box(bed,x,2.48,2.74,.16,.19,7.08,edge);box(bed,x*.76,.41,2.80,.20,.20,6.90,dark);
  for(let j=0;j<4;j++){const z=.2+j*1.65;tube(bed,[x*.76,.41,z-.28],[x,2.40,z+.18],.115,edge);}
  label(bed,x*.97,1.81,4.75,1.46,.34,'H-797',Math.sign(x)*Math.PI/2);
 }
 box(bed,0,2.48,fore,6.24,.17,.18,edge);box(bed,0,2.42,fore-.1,5.9,.12,.17,gold);
 const mound=new T.Group();mound.position.y=.46;bed.add(mound);
 // One continuous irregular heap, not intersecting cylinders.
 const pv=[],pi=[],nx=8,nz=12;for(let j=0;j<=nz;j++)for(let i=0;i<=nx;i++){
  const u=i/nx,v=j/nz,shape=Math.pow(Math.max(0,Math.sin(Math.PI*u)*Math.sin(Math.PI*v)),.62);
  const h=.025+shape*(1.01+.14*Math.sin(i*2.21+j*.91)+.08*Math.cos(j*2.27-i*1.3));
  pv.push(-2.22+4.44*u,h,-.48+6.55*v);
  if(i<nx&&j<nz){const a=j*(nx+1)+i,b=a+nx+1;pi.push(a,b,a+1,a+1,b,b+1);}
 }
 const pileGeo=new T.BufferGeometry();pileGeo.setAttribute('position',new T.Float32BufferAttribute(pv,3));pileGeo.setIndex(pi);pileGeo.computeVertexNormals();mound.add(new T.Mesh(pileGeo,soil));
 const pistons=[];for(const x of [-1.72,1.72]){const base=[x,2.48,-1.36],shell=tube(truck,base,[x,3.4,.45],.24,dark),rod=tube(truck,base,[x,3.7,.50],.14,steel);pistons.push({x,base,shell,rod});}
 // Fantasy intake lives low in front. A covered conduit follows the left
 // side of the radiator, keeping the central staircase and cab accessible.
 const intake=new T.Group();intake.position.set(0,1.0,5.35);truck.add(intake);
 box(intake,0,.18,.36,4.95,.56,1.48,gold);box(intake,0,-.24,.97,4.82,.70,.19,black);
 for(const x of [-2.45,2.45])box(intake,x,-.02,.43,.26,1.18,1.48,edge);
 const roller=new T.Group();roller.position.set(0,-.19,.87);intake.add(roller);cylinder(roller,0,0,0,.35,4.55,dark,true);
 for(let i=0;i<8;i++){const a=i*Math.PI/4,q=box(roller,0,Math.cos(a)*.37,Math.sin(a)*.37,4.48,.13,.16,steel);q.rotation.x=a;}
 const path=[[0,1.4,5.45],[-2.72,1.95,5.02],[-2.72,3.25,4.72],[-2.72,5.55,4.55],[-2.35,5.70,1.82]];
 for(let i=1;i<path.length;i++){tube(truck,path[i-1],path[i],.33,dark);cylinder(truck,...path[i],.37,.34,gold);}
 const grains=new T.InstancedMesh(new T.IcosahedronGeometry(.16,0),soil,64);truck.add(grains);grains.count=0;grains.frustumCulled=false;
 // Batch static parts by material within their own articulation. No mesh
 // belonging to an animated joint ever gets merged into another parent.
 function batch(group,skip=[]){const lists=new Map();for(const q of [...group.children]){
  if(!q.isMesh||q.isInstancedMesh||skip.includes(q)||q.material.map)continue;
  q.updateMatrix();let g=q.geometry.clone().applyMatrix4(q.matrix);if(g.index){const orig=g;g=g.toNonIndexed();orig.dispose();}
  // Every source has position and normal; strip optional UV for compatible merging.
  g.deleteAttribute('uv');const a=lists.get(q.material)??[];a.push(g);lists.set(q.material,a);group.remove(q);
 }for(const [material,parts] of lists){const geo=mergeGeometries(parts);parts.forEach(g=>g.dispose());if(geo){const q=new T.Mesh(geo,material);q.userData.damagePanel=group===truck||group===bed;group.add(q);}}}
 batch(truck,pistons.flatMap(p=>[p.shell,p.rod]));batch(cab);batch(windows);batch(bed);batch(intake);batch(roller);for(const w of wheels)batch(w.spin);
 const tmp=new T.Object3D();let spin=0,anim=0;
 function render(p,process,travel=0,dt=0){
  root.position.set(p.x,p.ground??0,p.z);root.rotation.set(p.pitch??0,p.yaw,p.roll??0,'YXZ');
  spin-=travel/S.radius;anim+=dt;bed.rotation.x=-process.angle;roller.rotation.x=process.rotor;
  for(let i=0;i<wheels.length;i++){const {joint,spin:q,front}=wheels[i];joint.position.y=S.radius+(p.wheelLift?.[i]??0);joint.rotation.y=front?(p.steer??0):0;q.rotation.x=spin;}
  const f=process.amount/S.capacity;mound.visible=f>0;mound.scale.set(1,Math.max(.07,f*1.65),1);
  for(const {x,base,shell,rod} of pistons){const a=process.angle,z=4.55,y=.38,end=new T.Vector3(x,3.02+y*Math.cos(a)+z*Math.sin(a),-4.75+z*Math.cos(a)-y*Math.sin(a)),start=new T.Vector3(...base),d=end.clone().sub(start);
   for(const [q,t0,t1,r] of [[shell,0,.54,.24],[rod,.37,1,.14]]){q.position.copy(start).addScaledVector(d,(t0+t1)/2);q.quaternion.setFromUnitVectors(axis,d.clone().normalize());q.scale.set(r,d.length()*(t1-t0),r);}
  }
  const taking=process.intake&&process.flow>.01,dumping=process.angle>.38&&process.flow>.01;grains.count=taking?36:dumping?48:0;
  for(let i=0;i<grains.count;i++){const k=(i*.173+anim*(taking?2.4:1.65))%1,spread=Math.sin(i*19.2)*2.2;
   if(taking&&i<21)tmp.position.set(spread*(1-k),.25+1.02*k,6.95-1.25*k);
   else if(taking)tmp.position.set(-2.35+1.25*k+spread*.12,5.70-.85*k*k,1.82-1.75*k);
   else tmp.position.set(spread,3.54*(1-k*k),-5.35-2.1*k);
   tmp.rotation.set(i,anim*3,i*.7);tmp.scale.setScalar(.55+(i%5)*.11);tmp.updateMatrix();grains.setMatrixAt(i,tmp.matrix);}
  grains.instanceMatrix.needsUpdate=true;root.updateMatrixWorld(true);
 }
 return {root,bed,wheels,roller,grains,render,setInterior(on){windows.visible=!on;},eye(out){return out.set(1.65,5.67,3.08).applyMatrix4(root.matrixWorld);}};
}
