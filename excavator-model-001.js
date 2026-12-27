import {SET7_GLYPHS} from './set7-identity-001.js?v=004';
import {set7Identity} from './set7-brand-001.js?v=001';
import * as T from 'three';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';
import {BASE,BOOM,STICK,PARK,FRONT_PARK,FRONT_BUCKET_SCALE,BUCKET_DROP,BUCKET_SHELL,BUCKET_TEETH,BOOM_PROFILE,STICK_PROFILE,BUCKET_LINK,excavatorCurl,excavatorBucketLinkage} from './excavator-001.js?v=016';
import {MEGA_SCALE,MEGA_EXCAVATOR} from './mega-excavator-001.js?v=002';
const colors={yellow:0xedab24,bright:0xf7c74f,shadow:0xaa7521,dark:0x202326,track:0x333638,
 steel:0x636867,chrome:0xb8c2c8,glass:0x476776,cream:0xf3e7c9,white:0xffffff,red:0xbc3227};
const M=Object.fromEntries(Object.entries(colors).map(([k,color])=>[k,new T.MeshStandardMaterial({color,
 metalness:k==='chrome'?.7:k==='steel'?.38:.08,roughness:k==='glass'?.18:.78,
 ...(k==='glass'?{transparent:true,opacity:.38,depthWrite:false}:{})})]));
const TITAN={...M,yellow:new T.MeshStandardMaterial({color:0xc93e21,roughness:.72,metalness:.18}),bright:new T.MeshStandardMaterial({color:0xed5b2a,roughness:.68,metalness:.13}),shadow:new T.MeshStandardMaterial({color:0x8b301d,roughness:.83}),cream:new T.MeshStandardMaterial({color:0xf2ce65,roughness:.6})};
const box=new T.BoxGeometry(1,1,1),cyl=new T.CylinderGeometry(.5,.5,1,12);
const axis=new T.Vector3(0,1,0),a=new T.Vector3(),b=new T.Vector3(),diff=new T.Vector3(),obj=new T.Object3D();
function build(group,skin=M){
 const pieces={};
 function put(g,k,x=0,y=0,z=0,sx=1,sy=1,sz=1,rx=0,ry=0,rz=0){
  obj.position.set(x,y,z);obj.rotation.set(rx,ry,rz);obj.scale.set(sx,sy,sz);obj.updateMatrix();
  (pieces[k]??=[]).push(g.clone().applyMatrix4(obj.matrix));
 }
 const block=(k,x,y,z,w,h,d,rx=0,ry=0,rz=0)=>put(box,k,x,y,z,w,h,d,rx,ry,rz);
 const roll=(k,x,y,z,d,l)=>put(cyl,k,x,y,z,d,l,d,0,0,Math.PI/2);
 function link(k,p,q,r){
  a.set(...p);b.set(...q);diff.subVectors(b,a);
  obj.position.copy(a).lerp(b,.5);obj.scale.set(r,diff.length(),r);
  obj.quaternion.setFromUnitVectors(axis,diff.normalize());obj.updateMatrix();
  (pieces[k]??=[]).push(cyl.clone().applyMatrix4(obj.matrix));
 }
 function profile(k,points,width,x=0){
  const shape=new T.Shape();points.forEach(([z,y],i)=>i?shape.lineTo(-z,y):shape.moveTo(-z,y));
  shape.closePath();const g=new T.ExtrudeGeometry(shape,{steps:1,depth:width,bevelEnabled:false});
  g.rotateY(Math.PI/2);g.translate(x-width*.5,0,0);
  const indexed=mergeGeometries([g]); // Extruded geometry is nonindexed, like other batch parts after conversion.
  (pieces[k]??=[]).push(indexed);g.dispose();
 }
 function hose(k,pts,r=.025){
  const curve=new T.CatmullRomCurve3(pts.map(p=>new T.Vector3(...p)));
  (pieces[k]??=[]).push(new T.TubeGeometry(curve,12,r,5,false));
 }
 function finish(panel=false){
  for(const [k,list] of Object.entries(pieces)){
   const parts=list.map(g=>g.index?g.toNonIndexed():g);
   const geo=mergeGeometries(parts);for(const g of new Set([...parts,...list]))g.dispose();
   const mesh=new T.Mesh(geo,skin[k]);if(panel)mesh.userData.damagePanel=true;group.add(mesh);
  }
 }
 return {block,roll,put,link,profile,hose,finish};
}
const glyphs=SET7_GLYPHS;
function label(b,x,y,z,dir,s){
 b.block('dark',x,y,z,.025,s*6.2,s*16);
 for(let j=0;j<4;j++)glyphs[j].split(' ').forEach((row,i)=>[...row].forEach((on,k)=>{
  if(on==='1')b.block('white',x+dir*.016,y+(2-i)*s,z+dir*(7-4*j-k)*s,.014,s*1.02,s*1.02);
 }));
}
const TRACK_LEN=2.22,R=.30,TRACK_LOOP=2*TRACK_LEN+Math.PI*2*R;
const N=39;
function trackPoint(p,out){
 p=((p%TRACK_LOOP)+TRACK_LOOP)%TRACK_LOOP;
 if(p<TRACK_LEN){out.set(0,.63,p-TRACK_LEN*.5);return 0;}
 if((p-=TRACK_LEN)<Math.PI*R){const t=p/R;out.set(0,.33+R*Math.cos(t),TRACK_LEN*.5+R*Math.sin(t));return t;}
 if((p-=Math.PI*R)<TRACK_LEN){out.set(0,.03,TRACK_LEN*.5-p);return Math.PI;}
 const t=Math.PI+(p-TRACK_LEN)/R;out.set(0,.33+R*Math.cos(t),-TRACK_LEN*.5+R*Math.sin(t));return t;
}
function makeTrack(root,x,skin=M){
 const group=new T.Group();group.position.x=x;root.add(group);
 const f=build(group,skin);f.block('dark',0,.34,0,.452,.429,2.32);
 f.block('track',0,.348,0,.482,.279,1.93);
 for(const z of [-1.11,-.78,-.48,-.18,.18,.48,.78,1.11]){
  const end=Math.abs(z)>1;
  f.roll('track',0,end?.33:.235,z,end?.577:.38,.48);f.roll('steel',Math.sign(x)*.25,end?.33:.235,z,end?.23:.105,.032);
 }
 for(let i=-5;i<=5;i++)f.block('steel',Math.sign(x)*.249,.365,i*.162,.026,.054,.091);
 f.finish();
 const pads=new T.InstancedMesh(box,skin.track,N),ridges=new T.InstancedMesh(box,skin.dark,N*2),p=new T.Vector3();
 pads.instanceMatrix.setUsage(T.DynamicDrawUsage);ridges.instanceMatrix.setUsage(T.DynamicDrawUsage);group.add(pads,ridges);
 for(const m of [pads,ridges])m.boundingSphere=new T.Sphere(new T.Vector3(0,.33,0),1.58);
 let last=NaN;
 function update(offset){
  if(offset===last)return;last=offset;
  for(let i=0;i<N;i++){
   const q=trackPoint(i*TRACK_LOOP/N+offset,p);obj.rotation.set(q,0,0);
   obj.position.copy(p);obj.scale.set(.54,.065,.124);obj.updateMatrix();pads.setMatrixAt(i,obj.matrix);
   for(let j=0;j<2;j++){
    obj.position.set((j-.5)*.275,p.y+Math.cos(q)*.038,p.z+Math.sin(q)*.038);
    obj.scale.set(.237,.023,.043);obj.updateMatrix();ridges.setMatrixAt(i*2+j,obj.matrix);
   }
  }
  pads.instanceMatrix.needsUpdate=ridges.instanceMatrix.needsUpdate=true;
 }
 update(0);return update;
}
function hydraulic(group,skin=M){
 const base=new T.Mesh(cyl,skin.dark),rod=new T.Mesh(cyl,skin.chrome);group.add(base,rod);
 const mid=new T.Vector3();
 function span(o,a,b,r){diff.subVectors(b,a);o.position.copy(a).lerp(b,.5);o.scale.set(r,diff.length(),r);o.quaternion.setFromUnitVectors(axis,diff.normalize());}
 return (start,end,r)=>{mid.copy(start).lerp(end,.57);span(base,start,mid,r);span(rod,mid,end,r*.52);};
}
function bucketShell(shape,skin=M,titan=false){
 const b=build(shape,skin);
 b.profile('yellow',BUCKET_SHELL,1.01);
 for(const s of [-1,1])b.profile('bright',[[-.16,.41],[-.18,.27],[-.127,.075],[-.04,-.015],[.414,-.016],[.31,.075],[.06,.28],[-.026,.44]],.057,s*.514);
 b.block('dark',0,.379,-.104,.98,.077,.096);
 b.block('steel',0,.021,.398,1.08,.053,.082);
 for(let i=-2;i<=2;i++)b.profile('steel',BUCKET_TEETH,.112,i*.191);
 // The two coupling ears physically join the hinge pin to the bucket shell.
 for(const s of [-1,1])b.profile('steel',[[-.16,.475],[.052,.475],[.064,.405],[-.047,.30],[-.15,.33]],.088,s*.205);
 if(titan){
  // Heavy reinforcing ribs follow the heel; the cutting edge and opening
  // stay unchanged so physical and visual contact still coincide.
  for(const x of [-.42,-.23,0,.23,.42]){
   b.profile('shadow',[[-.18,.37],[-.22,.21],[-.16,.02],[-.065,-.052],[.26,-.05],[.26,-.023],[-.05,-.012],[-.137,.08],[-.17,.26]],.035,x);
  }
  b.block('steel',0,.394,-.11,1.04,.11,.08);
  b.block('steel',0,.018,.398,1.07,.071,.092);
 }
 b.roll('chrome',0,.43,0,.106,.48);b.roll('steel',0,BUCKET_LINK.lugY,BUCKET_LINK.lugZ,.095,.49);b.finish();
}
export function createBatExcavator(scene,{titan=false}={}){
 const skin=titan?TITAN:M,make=g=>build(g,skin);
 const root=new T.Group(),upper=new T.Group(),boom=new T.Group(),stick=new T.Group(),hinge=new T.Group(),bucket=new T.Group(),glass=new T.Group();
 root.name=titan?MEGA_EXCAVATOR.name:'Escavadeira SET7';set7Identity(root,'excavator');if(titan){root.userData.vehicleName=MEGA_EXCAVATOR.name;root.scale.setScalar(MEGA_SCALE);}root.userData.damagePolicy='shell-only';root.rotation.order='YXZ';scene.add(root);root.add(upper);upper.add(boom,glass);
 boom.position.set(BASE.x,BASE.y,BASE.z);boom.add(stick);stick.position.z=BOOM;stick.add(hinge);hinge.position.z=STICK;
 hinge.add(bucket);bucket.position.set(0,-BUCKET_DROP*(titan?FRONT_BUCKET_SCALE:1),0);
 // TITAN is a front mining shovel; its mouth faces away from the boom.
 // The smaller excavator remains a rear-curl bucket.
 bucket.rotation.y=titan?0:Math.PI;if(titan)bucket.scale.set(1.28,FRONT_BUCKET_SCALE,FRONT_BUCKET_SCALE);bucketShell(bucket,skin,titan);
 const left=makeTrack(root,-.84,skin),right=makeTrack(root,.84,skin);
 const u=make(root),body=make(upper),shell=make(upper),j1=make(boom),j2=make(stick),gl=make(glass);
 const lowerAccess=new T.Group(),upperAccess=new T.Group();
 if(titan){
  lowerAccess.name='TITAN · acesso inferior fixo';upperAccess.name='TITAN · escadas da cabine';
  root.add(lowerAccess);upper.add(upperAccess);
  const access=make(lowerAccess);
  // Fixed landing is entirely above the rotating track pads. The central
  // access ladder uses the open gap between the two crawler assemblies.
  access.block('steel',0,.714,1.07,2.16,.035,.42);
  for(let i=0;i<9;i++){const t=i/8;access.block('steel',0,.07+t*.625,1.50-t*.32,.34,.025,.085);}
  for(const x of [-.17,.17]){
   access.link('cream',[x,.075,1.53],[x,.71,1.16],.032);
   access.link('cream',[x,.28,1.53],[x,.72,1.16],.024);
   for(const t of [0,.45,.9])access.link('cream',[x,.075+t*.625,1.53-t*.37],[x,.28+t*.44,1.53-t*.37],.028);
  }
  access.finish();
 }
 u.block('dark',0,.34,0,1.67,.35,1.35);u.put(cyl,'steel',0,.666,0,1.31,.158,1.31);u.finish();
 if(!titan){
 shell.profile('yellow',[[-1.53,.77],[-1.56,1.05],[-1.39,1.55],[-1.19,1.64],[-.27,1.59],[.10,1.45],[.23,.91],[.015,.76]],1.87);
 shell.profile('shadow',[[-1.54,.77],[-1.56,.9],[.19,.9],[.2,.76]],1.92);shell.block('dark',0,1.63,-.85,1.8,.074,1.12);
 body.block('dark',.46,.88,.52,.48,.30,.71);
 for(const s of [-1,1]){
  for(let i=0;i<6;i++)shell.block('shadow',s*.943,1.06+i*.074,-.94,.026,.018,.7);
  shell.block('red',s*.7,.98,-1.576,.19,.095,.034);
  label(shell,s*.958,1.48,-.58,s,.025);
 }
 }
 const cabX=-.465;
 if(!titan){
 body.block('dark',cabX,.92,.318,.84,.17,1.03);body.block('dark',cabX,2.085,.309,.846,.095,1.052);
 for(const x of [cabX-.408,cabX+.408]){
  body.link('dark',[x,.985,.815],[x,2.05,.691],.078);
  body.link('dark',[x,.985,-.166],[x,2.05,-.203],.082);
  body.link('dark',[x,.985,.245],[x,2.05,.219],.057);
  body.link('dark',[x,1.21,-.177],[x,1.21,.799],.055);
  gl.block('glass',x,1.514,.304,.018,1.04,.891,-.06);
 }
 gl.block('glass',cabX,1.526,.751,.785,1.055,.021,-.116);
 gl.block('glass',cabX,1.52,-.183,.785,1.055,.021,-.034);
 body.block('dark',cabX,1.207,.211,.34,.12,.31);
 body.block('dark',cabX,1.405,.037,.35,.38,.108,-.14);
 body.block('steel',cabX-.235,1.277,.297,.107,.093,.365);
 body.link('dark',[cabX-.235,1.30,.4],[cabX-.232,1.48,.464],.045);
 body.link('dark',[cabX+.235,1.31,.4],[cabX+.24,1.46,.462],.045);
 body.block('cream',cabX,2.046,.849,.22,.065,.065);
 body.block('steel',-.72,.813,.611,.45,.054,.162);
 body.link('dark',[.575,1.63,-1.02],[.575,1.85,-1.083],.095);
 body.link('steel',[.49,1.63,-.55],[.49,1.75,-.55],.058);
 }
 else{
  // Dedicated mining superstructure, not a giant copy of the compact cab.
  shell.profile('yellow',[[-1.56,.91],[-1.56,1.62],[-1.34,1.80],[-.48,1.80],[.10,1.51],[.25,.90]],1.92);
  shell.block('dark',0,1.73,-.98,1.97,.075,1.03);
  shell.block('shadow',0,.86,-.68,2.14,.22,1.72);
  body.block('dark',0,.80,0,1.20,.25,1.16);
  for(const side of [-1,1]){
   const x=side*.982;
   for(let i=0;i<9;i++)shell.block('dark',x,1.24+i*.044,-1.15,.025,.022,.48);
   shell.block('shadow',x,1.37,-.57,.028,.56,.35);
   shell.block('steel',x+side*.019,1.36,-.66,.025,.24,.037);
   // Service doors, bolted louver panels and full-length walkway.
   body.block('steel',side*1.015,1.72,-.66,.27,.052,1.72);
   body.block('dark',side*1.015,1.735,-.66,.25,.023,1.65);
   const railX=side*1.145;
   for(const z of [-1.49,-1.05,-.61,-.17,.17])
    body.link('cream',[railX,1.74,z],[railX,2.02,z],.027);
   for(const y of [1.88,2.02])body.link('cream',[railX,y,-1.49],[railX,y,.17],.025);
   // The boarding flight rotates with the upper body, but ends above both
   // tracks and the fixed landing. No lower stair ever sweeps through a track.
   const stairs=make(upperAccess);
   for(let i=0;i<9;i++){
    const t=i/8,y=.81+t*.91,z=1.00-t*.82;
    stairs.block('steel',side*1.0,y,z,.26,.026,.10);
   }
   for(const q of [-.125,.125]){
    const a=side*1.0+q;
    stairs.link('cream',[a,.81,1.00],[a,1.73,.18],.036);
    stairs.link('cream',[a,1.07,1.00],[a,1.99,.18],.024);
    for(const t of [0,.33,.67,1])stairs.link('cream',[a,.81+t*.92,1.00-t*.82],[a,1.07+t*.92,1.00-t*.82],.024);
   }
   stairs.finish();
   for(const z of [-1.31,-.91,-.52])body.block('steel',side*.77,1.84,z,.25,.06,.24);
   label(shell,side*.991,1.56,-.50,side,.027);
   const glyph=['101 101 010 101 101','111 101 111 001 111','111 101 101 101 111'];
   const digits=[0,1,2,2,2];shell.block('dark',x+side*.017,1.14,-.49,.025,.14,.48);
   digits.forEach((g,j)=>glyph[g].split(' ').forEach((row,i)=>[...row].forEach((on,k)=>{
    if(on==='1')shell.block('white',x+side*.033,1.14+(2-i)*.020,-.49+side*(9-4*j-k)*.02,.014,.020,.020);
   })));
  }
  for(const y of [1.88,2.02])body.link('cream',[-1.145,y,-1.49],[1.145,y,-1.49],.025);
  for(const x of [-.75,-.25,.25,.75])body.link('cream',[x,1.74,-1.49],[x,2.02,-1.49],.027);
  // High, boxy black operator's tower, with a glazed view over the boom.
  const cx=-.55,cz=-.30;
  body.block('dark',cx,1.82,cz,.82,.13,.91);
  body.block('dark',cx,2.50,cz,.91,.092,1.02);
  for(const x of [cx-.40,cx+.40])for(const z of [cz-.43,cz+.43])body.block('dark',x,2.15,z,.058,.65,.058);
  for(const x of [cx-.40,cx+.40]){
   gl.block('glass',x,2.19,cz,.022,.56,.81);
   body.block('shadow',x,1.91,cz,.041,.14,.83);
  }
  gl.block('glass',cx,2.19,cz+.43,.76,.56,.022);
  gl.block('glass',cx,2.19,cz-.43,.76,.56,.022);
  body.block('dark',cx,1.98,cz-.08,.30,.12,.27);
  body.block('dark',cx,2.12,cz-.19,.34,.30,.09);
  body.block('steel',cx-.25,2.02,cz+.07,.12,.10,.33);
  body.block('steel',cx+.25,2.02,cz+.07,.12,.10,.33);
  body.block('dark',cx,2.00,cz+.36,.68,.11,.14);
  body.block('shadow',.5,2.00,-1.1,.40,.4,.51);
  for(const x of [.36,.65])body.link('dark',[x,2.12,-1.10],[x,2.39,-1.10],.13);
  body.block('steel',.5,2.34,-1.10,.47,.045,.48);
  body.block('dark',0,1.12,-1.575,1.48,.30,.045);
  for(let i=-6;i<=6;i++)body.block('steel',i*.103,1.12,-1.605,.018,.22,.029);
 }
 body.roll('dark',BASE.x,BASE.y,BASE.z,.255,.43);body.finish();shell.finish(true);gl.finish();
 j1.profile('yellow',BOOM_PROFILE,.365);
 j1.hose('dark',[[.191,.151,.10],[.201,.229,.56],[.208,.16,1.22],[.211,.13,1.73],[.20,-.012,1.88]]);
 for(const side of [-1,1])label(j1,side*.193,.092,1.142,side,.034);
 if(titan){for(const side of [-1,1]){j1.profile('shadow',[[.12,-.13],[.38,.23],[1.57,.11],[1.83,.07],[1.56,-.03],[.38,-.05]],.07,side*.184);j1.hose('dark',[[side*.24,.13,.06],[side*.25,.28,.58],[side*.25,.13,1.37],[side*.22,.02,1.86]],.034);}}
 j1.roll('steel',0,0,0,.195,.415);j1.roll('steel',0,0,BOOM,.205,.431);j1.finish();
 j2.profile('yellow',STICK_PROFILE,.263);
 j2.hose('dark',[[.148,-.041,-.04],[.196,-.20,.067],[.156,-.145,.28],[.148,-.091,.69],[.148,-.109,1.29]],.022);
 j2.roll('chrome',0,0,0,.163,.322);j2.roll('chrome',0,0,STICK,.184,.342);j2.roll('steel',0,BUCKET_LINK.pivotY,BUCKET_LINK.pivotZ,.12,.42);j2.finish();
 const arms=[hydraulic(upper,skin),hydraulic(boom,skin),titan?null:hydraulic(stick,skin)],dual=titan?hydraulic(upper,skin):null,s=new T.Vector3(),e=new T.Vector3(),local=new T.Vector3(),eye=new T.Vector3(titan?-.55:cabX,titan?2.21:1.675,titan?-.20:.36);
 const rocker=new T.InstancedMesh(cyl,M.steel,2),link=new T.InstancedMesh(cyl,M.dark,2);
 rocker.name='Balancim da concha';link.name='Biela da concha';
 for(const m of [rocker,link]){m.instanceMatrix.setUsage(T.DynamicDrawUsage);m.frustumCulled=false;stick.add(m);}
 const coupling={rocker,link};
 const frontCylinders=titan?[-1,1].map(()=>hydraulic(stick,skin)):[];
 if(titan){rocker.visible=false;link.visible=false;}
 function linkSpan(mesh,i,x,a,b,r){s.set(x,a.y,a.z);e.set(x,b.y,b.z);diff.subVectors(e,s);obj.position.copy(s).lerp(e,.5);obj.scale.set(r,diff.length(),r);obj.quaternion.setFromUnitVectors(axis,diff.normalize());obj.updateMatrix();mesh.setMatrixAt(i,obj.matrix);}
 function remote(parent,child,x,y,z,out){
  child.localToWorld(out.set(x,y,z));parent.worldToLocal(out);return out;
 }
 const lamps=new T.Group(),lampMat=new T.MeshStandardMaterial({color:0xffe9b7,emissive:0xffca80,emissiveIntensity:1.4,roughness:.45});
 const lampGlow=titan?new T.SpotLight(0xffdfb2,180,30,.7,.6,1.6):null;
 if(titan){
  upper.add(lamps);
  for(const x of [-.83,.83])for(const z of [-1.43,.16]){
   const m=new T.Mesh(box,lampMat);m.position.set(x,1.79,z);m.scale.set(.13,.08,.055);lamps.add(m);
  }
  for(const x of [-.84,-.28]){const m=new T.Mesh(box,lampMat);m.position.set(x,2.46,.21);m.scale.set(.18,.065,.044);lamps.add(m);}
  lampGlow.position.set(-.52,2.43,.20);lampGlow.target.position.set(0,.15,3.50);upper.add(lampGlow,lampGlow.target);lampGlow.castShadow=false;lampGlow.visible=false;
 }
 function render(p,arm=titan?FRONT_PARK:PARK,travel={left:0,right:0}){
  root.position.set(p.x,p.ground??0,p.z);root.rotation.set(p.pitch??0,p.yaw,p.roll??0,'YXZ');
  upper.rotation.y=arm.swing;boom.rotation.x=arm.boom;stick.rotation.x=arm.stick;hinge.rotation.x=(titan?arm.tilt:-arm.tilt)-arm.boom-arm.stick;
  root.updateMatrixWorld(true);
  arms[0](s.set(.424,1.02,.37),remote(upper,boom,.215,.212,.707,e),titan?.18:.133);
  if(dual)dual(s.set(-.044,1.02,.37),remote(upper,boom,-.215,.212,.707,e),.18);
  arms[1](s.set(-.219,.206,.44),remote(boom,stick,-.17,.123,.27,e),.101);
  if(titan){
   // Twin real pivot-to-pivot cylinders on the outer faces of the stick.
   // Both piston ends follow their corresponding bucket attachment.
   for(let i=0;i<2;i++){const x=i?1:-1;
    frontCylinders[i](s.set(x*.224,.16,.34),remote(stick,bucket,x*.195,BUCKET_LINK.lugY,BUCKET_LINK.lugZ,e),.14);
   }
  }else{
   const linkage=excavatorBucketLinkage(excavatorCurl(arm));
   for(let i=0;i<2;i++){const x=(i?1:-1)*.15;linkSpan(rocker,i,x,linkage.a,linkage.b,.102);linkSpan(link,i,x,linkage.b,linkage.c,.085);}
   rocker.instanceMatrix.needsUpdate=link.instanceMatrix.needsUpdate=true;
   arms[2](s.set(0,.18,.31),e.set(0,linkage.b.y,linkage.b.z),.108);
  }
  left(travel.left);right(travel.right);
 }
 return {root,upper,boom,stick,hinge,coupling,lowerAccess,upperAccess,bucketFrame:bucket,render,setLights(on,active=false){if(titan){lampMat.emissiveIntensity=on?2.1:0;lampGlow.visible=!!on&&active;}},setInterior(on){glass.visible=!on;},
  eye(out){return upper.localToWorld(out.copy(eye));},bucketLip(out){return bucket.localToWorld(out.set(0,0,.43));},
  centerWorld(out){return bucket.localToWorld(out.copy(local.set(0,.19,.12)));}};
}
