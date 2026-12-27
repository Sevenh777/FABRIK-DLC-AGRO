import {buildGrainHeader} from './grain-header-001.js?v=001';
import {set7Identity,set7Sides,bakeSet7Badge} from './set7-brand-001.js?v=001';
import * as T from 'three';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';

const C={red:0x10833a,ruby:0x124729,top:0x24a748,ivory:0x188537,trim:0xffca14,grey:0x687575,black:0x273333,
 tread:0x292d2e,tire:0x191d20,rim:0xffbd05,glass:0xa3c5ce,gold:0xffd521,grain:0xdab661,lamp:0xffd595,signal:0xd66736};
export const COMBINE_EYE=Object.freeze([-.13,1.911,.22]);

export function createAgroCombine(scene,dock=null){
 const root=new T.Group(),steering=new T.Group(),arm=new T.Group();
 root.name='agro_combine';set7Identity(root,'combine');scene.add(root);
 const batches=new Map(),meshes=[],shared=new T.MeshStandardMaterial({vertexColors:true,flatShading:true,roughness:.82,metalness:.065});
 const glass=new T.MeshStandardMaterial({color:C.glass,transparent:true,opacity:.17,depthWrite:false,side:T.DoubleSide,roughness:.22});
 const wheat=new T.MeshStandardMaterial({color:C.grain,flatShading:true,roughness:.96});
 const axis=new T.Vector3(0,1,0),tint=new T.Color(),origin=new T.Vector3(),end=new T.Vector3(),eye=new T.Vector3(...COMBINE_EYE);
 let angle=-.31,roll=0,armYaw=0;
 const add=(p,key,g,x=0,y=0,z=0,rx=0,ry=0,rz=0)=>{
  if(g.index){const u=g.toNonIndexed();g.dispose();g=u;}
  g.rotateX(rx).rotateY(ry).rotateZ(rz).translate(x,y,z);
  if(key!=='glass'){
   tint.setHex(C[key]);const v=new Float32Array(g.attributes.position.count*3);
   for(let i=0;i<v.length;i+=3){v[i]=tint.r;v[i+1]=tint.g;v[i+2]=tint.b;}
   g.setAttribute('color',new T.BufferAttribute(v,3));
  }
  if(!batches.has(p))batches.set(p,[[],[]]);
  batches.get(p)[key==='glass'?1:0].push(g);
 };
 const box=(p,k,x,y,z,w,h,d,rx=0,ry=0,rz=0)=>add(p,k,new T.BoxGeometry(w,h,d),x,y,z,rx,ry,rz);
 const cyl=(p,k,x,y,z,r,l,n=10,rx=0,rz=0)=>add(p,k,new T.CylinderGeometry(r,r,l,n),x,y,z,rx,0,rz);
 function beam(p,k,a,b,w,d=w){
  const u=new T.Vector3(...a),v=new T.Vector3(...b),D=v.clone().sub(u),g=new T.BoxGeometry(w,D.length(),d);
  g.applyQuaternion(new T.Quaternion().setFromUnitVectors(axis,D.normalize()));u.lerp(v,.5);add(p,k,g,u.x,u.y,u.z);
 }
 function polygons(p,k,tri){
  const g=new T.BufferGeometry(),v=tri.flat(2);
  g.setAttribute('position',new T.Float32BufferAttribute(v,3));
  g.setAttribute('uv',new T.Float32BufferAttribute(Array.from({length:v.length/3},(_,i)=>i%3===0?[0,0]:i%3===1?[1,0]:[1,1]).flat(),2));
  g.computeVertexNormals();add(p,k,g);
 }
 function bevelBody(y,z,w,h,d,k){
  const row=e=>[[-w*.5,y,e],[w*.5,y,e],[w*.5,y+h-.12,e],[w*.5-.13,y+h,e],[-w*.5+.13,y+h,e],[-w*.5,y+h-.12,e]];
  const A=row(z+d*.5),B=row(z-d*.5),out=[];
  for(let i=1;i<5;i++){out.push([A[0],A[i],A[i+1]],[B[0],B[i+1],B[i]]);}
  for(let i=0;i<6;i++){const j=(i+1)%6;out.push([A[i],B[i],B[j]],[A[i],B[j],A[j]]);}
  polygons(root,k,out);
 }
 // Threshing body, contrasting panels, engine rear and service ladder.
 box(root,'black',0,.489,-.15,1.02,.29,1.98);
 bevelBody(.59,-.535,1.26,.92,1.32,'red');
 box(root,'ruby',0,.615,-1.20,1.19,.307,.073);
 box(root,'black',0,1.125,-1.207,.91,.317,.025);
 for(let i=0;i<6;i++)box(root,'grey',0,1.002+i*.045,-1.229,.86,.015,.016);
 for(const s of [-1,1]){
  box(root,'red',s*.65,.981,-.444,.072,.464,1.18);
  box(root,'top',s*.697,1.282,-.412,.042,.149,1.51);
  box(root,'trim',s*.703,1.26,-.412,.044,.057,1.52);
  box(root,'black',s*.713,1.109,-.679,.031,.146,.535);
  for(let i=0;i<10;i++)box(root,'top',s*.731,1.108,-.899+i*.049,.012,.132,.016,-.22);
  box(root,'signal',s*.49,.708,-1.259,.126,.072,.041);
  box(root,'black',s*.587,.69,.519,.25,.062,.637);
 }
 // Ladder clears the front cleats. Raised hopper wings surround an open bin.
 for(let i=0;i<6;i++)box(root,'top',-.866,.225+i*.158,-.143,.21,.032,.201);
 for(const s of [-1,1]){
  beam(root,'red',[-.955,.192,-.143+s*.11],[-.955,1.39,-.143+s*.11],.027);
  beam(root,'red',[-.955,1.39,-.143+s*.11],[-.638,1.44,.26+s*.11],.026);
  box(root,'ruby',s*.541,1.648,-.509,.039,.338,1.15);
  box(root,'ivory',0,1.648,-.509+s*.551,1.075,.338,.041);
  box(root,'red',s*.634,1.969,-.509,.034,.411,1.19,0,0,-s*.51);
  box(root,'top',s*.731,2.147,-.509,.038,.025,1.20);
  box(root,'ruby',0,1.954,-.509+s*.566,1.10,.334,.025);
  for(const z of [-.96,-.073])beam(root,'black',[s*.56,1.61,z],[s*.688,2.053,z],.023);
  box(root,'ruby',s*.679,.942,-.456,.035,.355,1.32);
 }
 cyl(root,'signal',-.782,1.164,.144,.049,.234,8);
 cyl(root,'grey',-.782,1.18,.144,.051,.064,7);
 box(root,'black',-.782,1.299,.144,.051,.04,.102);
 box(root,'red',-.678,1.067,.348,.428,.047,.502);
 for(const side of [-1,1]){
  box(root,'black',side*.49,.413,-.599,.051,.166,.57);
  box(root,'ruby',side*.607,.713,-.886,.16,.044,.608);
  beam(root,'black',[side*.32,.739,.48],[side*.31,.332,.931],.066);
  beam(root,'grey',[side*.32,.456,.771],[side*.315,.297,.984],.038);
 }
 box(root,'black',0,.613,-1.27,.812,.151,.14);
 box(root,'red',0,.715,-1.313,.93,.052,.229,.22);
 const grain=new T.Mesh(new T.CylinderGeometry(.29,.72,.138,4).rotateY(Math.PI/4),wheat);
 grain.position.z=-.509;grain.name='tank_fill';grain.visible=false;root.add(grain);meshes.push(grain);
 // Panoramic cabin, wheel and side console.
 const A=[[-.46,1.10,.078],[.37,1.10,.078],[.37,1.10,.858],[-.46,1.10,.858]];
 const B=[[-.426,2.119,.118],[.331,2.119,.118],[.331,2.119,.722],[-.426,2.119,.722]];
 box(root,'black',-.046,1.095,.43,.894,.089,.894);
 for(let i=0;i<4;i++){const j=(i+1)%4;beam(root,'black',A[i],B[i],.046);beam(root,'black',B[i],B[j],.045);
  polygons(root,'glass',[[A[i],A[j],B[j]],[A[i],B[j],B[i]]]);}
 box(root,'ivory',-.046,2.157,.408,.974,.094,.826);box(root,'top',-.046,2.21,.38,.55,.031,.53);
 box(root,'red',-.046,1.115,.89,.844,.102,.045);
 for(const x of [-.356,.28])box(root,'lamp',x,1.125,.917,.073,.044,.021);
 beam(root,'grey',[-.78,1.12,.41],[-.78,1.56,.41],.024);
 beam(root,'grey',[-.78,1.56,.41],[-.78,1.56,.06],.024);
 beam(root,'grey',[-.78,1.56,.06],[-.78,1.12,.06],.024);
 cyl(root,'black',.349,2.242,.041,.057,.037,8);
 box(root,'black',-.138,1.236,.243,.164,.252,.159);
 beam(root,'black',[-.131,1.17,.725],[-.131,1.716,.662],.047);
 box(root,'black',.202,1.48,.47,.088,.613,.085);
 box(root,'black',.246,1.728,.574,.168,.124,.031,-.18);
 box(root,'trim',.246,1.733,.553,.137,.088,.01,-.18);
 box(root,'grey',-.139,1.373,.245,.252,.107,.281);box(root,'grey',-.139,1.578,.119,.255,.325,.074,-.12);
 box(root,'black',-.113,1.48,.745,.555,.085,.173,-.18);
 box(root,'grey',.187,1.57,.511,.159,.132,.322,-.10);box(root,'gold',.176,1.652,.52,.077,.012,.104);
 beam(root,'black',[.214,1.61,.436],[.232,1.776,.491],.034);
 const column=new T.Group();column.position.set(-.131,1.707,.667);column.rotation.x=.72;root.add(column);column.add(steering);steering.name='combine_steering_wheel';
 add(steering,'black',new T.TorusGeometry(.14,.015,5,16),0,0,0,Math.PI/2);
 cyl(steering,'grey',0,0,0,.036,.023,8);
 for(let i=0;i<3;i++){const a=i*Math.PI*2/3;beam(steering,'black',[0,0,0],[Math.sin(a)*.134,0,Math.cos(a)*.134],.016);}
 for(const s of [-1,1]){beam(root,'black',[s*.397,2.02,.64],[s*.63,2.018,.794],.024);box(root,'black',s*.63,1.939,.794,.072,.147,.048);}
 beam(root,'black',[.287,2.006,.739],[.145,1.517,.833],.013,.012);
 // Larger front-drive axle, smaller rear-steering axle.
 const wheels=[];
 for(const [rear,r,width,x,z] of [[false,.458,.28,.556,.459],[true,.282,.20,.483,-.871]])for(const side of [-1,1]){
  const pivot=new T.Group(),wheel=new T.Group();pivot.position.set(side*x,r,z);pivot.add(wheel);root.add(pivot);
  pivot.name=rear?'combine_rear_steering':'combine_front_axle';wheel.name='combine_wheel_roll';wheels.push({pivot,wheel,r,rear,side});
  const profile=[[-width*.5,r*.545],[-width*.5,r*.78],[-width*.39,r*.939],[width*.39,r*.939],[width*.5,r*.78],[width*.5,r*.545]];
  add(wheel,'tire',new T.LatheGeometry(profile.map(([u,v])=>new T.Vector2(v,u)),16),0,0,0,0,0,Math.PI*.5);
  for(let i=0;i<(rear?12:14);i++)for(const s of [-1,1]){
   const a=i*2*Math.PI/(rear?12:14)+s*.076;
   const g=new T.BoxGeometry(width*.60,r*.13,r*.23).rotateY(s*.47).translate(width*s*.235,r*.925,0).rotateX(a);add(wheel,'tread',g);
  }
  cyl(wheel,'rim',0,0,0,r*.582,width*1.037,12,0,Math.PI/2);
  cyl(wheel,'gold',side*width*.565,0,0,r*.27,.059,10,0,Math.PI/2);
  for(let i=0;i<6;i++){const a=i*2*Math.PI/6;cyl(wheel,'black',side*width*.71,r*.36*Math.cos(a),r*.36*Math.sin(a),r*.041,.018,5,0,Math.PI/2);}
 }
 const header=buildGrainHeader({box,cyl,beam,polygons}),{platform}=header;
 const lift=new T.Group();root.add(lift);lift.position.set(0,.414,.70);lift.add(platform);
 box(root,'grey',0,.42,.794,.607,.29,.326,.28);
 for(const s of [-1,1])cyl(root,'black',s*.264,.324,.936,.046,.093,8,0,Math.PI/2);
 root.add(arm);arm.position.set(-.656,1.64,-.212);arm.name='unload_pipe';
 cyl(arm,'ruby',0,-.356,0,.061,.79,8);
 cyl(arm,'red',0,.068,-.634,.071,1.275,10,Math.PI/2-.108);
 for(const z of [-.23,-.78,-1.18])cyl(arm,'ruby',0,-.108*z,z,.076,.027,10,Math.PI/2-.108);
 box(arm,'black',0,.068,-1.278,.138,.189,.139,.24);
 const lights=[];
 function lens(kind,x,y,z,w,h,d){
  const list=batches.get(root)[0],start=list.reduce((sum,g)=>sum+g.attributes.position.count,0);
  box(root,'black',x,y,z,w,h,d);lights.push({kind,start});
 }
 for(const side of [-1,1]){
  box(root,'black',side*.317,2.148,.83,.305,.096,.045);
  for(let j=0;j<3;j++)lens('front',side*(.217+j*.1),2.152,.863,.076,.061,.026);
  lens('reverse',side*.349,.708,-1.26,.108,.069,.043);
  lens('stop',side*.488,.708,-1.282,.112,.059,.023);
  for(const z of [-1.253,.919])lens('hazard',side*(z<0?.59:.396),1.13,z,.071,.052,.047);
 }
 lens('beacon',.349,2.278,.041,.088,.095,.088);
 const head=new T.SpotLight(0xfff2cb,0,7,.63,.53,1.3);
 head.position.set(0,2.16,.89);head.target.position.set(0,0,4.25);root.add(head,head.target);
 const straw=new T.InstancedMesh(new T.BoxGeometry(.012,.014,.096),wheat,30);
 const bit=new T.Object3D();straw.name='chopped_straw';straw.frustumCulled=false;straw.visible=false;root.add(straw);meshes.push(straw);
 let time=0,tail=0,last='',level=0,discharge=0;
 const pad=new T.Group();scene.add(pad);
 const signal=new T.Mesh(new T.RingGeometry(.42,.48,22).rotateX(-Math.PI/2),new T.MeshBasicMaterial({color:0xa1f07d}));
 box(pad,'grey',0,0,0,1,.035,1);
 for(const i of [-1,1]){box(pad,'gold',i*.49,.022,0,.037,.014,1);box(pad,'gold',0,.022,i*.49,1,.014,.037);}
 for(let i=-4;i<=4;i++)box(pad,'black',0,.024,i*.084,.79,.011,.031);
 signal.position.y=.048;pad.add(signal);
 function setDock(next){
  dock=next;pad.visible=!!dock;signal.visible=false;
  if(dock){pad.position.set(dock.centerX,.039,dock.centerZ);pad.scale.set(dock.width-.12,1,dock.depth-.12);}
 }
 setDock(dock);
 const flow=new T.InstancedMesh(new T.TetrahedronGeometry(.024),wheat,45);flow.name='grain_stream';flow.frustumCulled=false;flow.visible=false;scene.add(flow);meshes.push(flow);
 for(const [p,sets] of batches)sets.forEach((a,i)=>{
  if(!a.length)return;const m=new T.Mesh(mergeGeometries(a),i?glass:shared);a.forEach(g=>g.dispose());m.renderOrder=i?3:0;p.add(m);meshes.push(m);
 });
 const body=bakeSet7Badge(meshes.find(m=>m.parent===root&&m.material===shared),set7Sides(root,{x:.699,y:.916,z:-.408,width:.427,height:.115}));
 function park(q){
  if(!q){lift.add(platform);platform.position.set(0,0,0);platform.rotation.set(0,0,0);return;}
  scene.add(platform);platform.position.set(q.x,.366+(q.ground??0),q.z);platform.rotation.set(q.pitch||0,q.yaw,q.roll||0,'YXZ');
 }
 function render({x,z,lightsOn=false,hazard=false,beacon=false,braking=false,speed=0,cut=false,pipe=false,yaw=0,steer=0,travel=0,dt=.016,down=false,working=false,load=0,unloading=false,unloadTo=null,ground=0,pitch=0,roll:gradeRoll=0}){
  root.position.set(x,.027+ground,z);root.rotation.set(pitch,yaw,gradeRoll,'YXZ');roll+=travel;
  for(const w of wheels){w.pivot.rotation.y=w.rear?-steer*(1+w.side*steer*.16):0;w.wheel.rotation.x=roll/w.r;}
  steering.rotation.y=-steer*3.6;
  time+=dt;
  angle+=((down?0:-.31)-angle)*Math.min(1,dt*8);lift.rotation.x=angle;
  header.step(dt,working&&platform.parent===lift);
  tail=cut ? .38 : Math.max(0,tail-dt);straw.visible=tail>0;
  if(tail)for(let i=0;i<30;i++){
   const t=(i/30+time*2.2)%1;
   bit.position.set(Math.sin(31*i)*(.27+t*.39),.59+.17*t-.722*t*t,-1.33-t*(.64+.32*Math.cos(i)));
   bit.rotation.set(7*t,i,9*t);bit.updateMatrix();straw.setMatrixAt(i,bit.matrix);
  }
  if(tail)straw.instanceMatrix.needsUpdate=true;
  if(unloading){
   discharge+=dt;
   if(discharge>.31)level=Math.max(load,level-dt*2.05);
  }else{discharge=0;level=Math.max(0,Math.min(1,load));}
  grain.visible=level>0;grain.position.y=1.512+level*.535;
  grain.scale.x=grain.scale.z=.66+.34*Math.min(1,level*6);
  const blink=hazard&&time%1<.5,flash=beacon&&time%.52<.23,reverse=speed<-.035;
  const signature=+lightsOn|blink<<1|flash<<2|reverse<<3|braking<<4;
  if(last!==signature){
   last=signature;head.visible=lightsOn;head.intensity=lightsOn?10:0;
   const rgb={front:lightsOn?[5,4.7,3.7]:[.49,.54,.52],reverse:reverse?[5,5,5]:[.39,.38,.36],
    hazard:blink?[6,1.25,.01]:[.43,.105,.01],beacon:flash?[8,2,.02]:[.6,.16,.01],stop:braking?[6,.015,.01]:[.49,.008,.005]};
   const attr=body.geometry.attributes.color;
   for(const {kind,start} of lights)for(let j=start;j<start+36;j++)attr.setXYZ(j,...rgb[kind]);
   attr.needsUpdate=true;
  }
  let aim=pipe?1.58:0,extension=1;
  const target=unloadTo??dock;
  const deliveryHeight=unloadTo?.height??.087;
  if(unloading&&target){
   const point=root.worldToLocal(end.set(target.centerX,deliveryHeight,target.centerZ));
   const dx=point.x-arm.position.x,dz=point.z-arm.position.z;
   aim=Math.atan2(-dx,-dz);
   extension=Math.min(2.5,Math.max(.59,Math.hypot(dx,dz)/1.28));
  }
  // Lift the elbow above the bin before crossing to the far side.
  const across=aim<0||aim>2.8;
  const liftPipe=across||armYaw<-.01||armYaw>2.8;
  const y=liftPipe?2.35:1.64;
  arm.position.y+=Math.sign(y-arm.position.y)*Math.min(Math.abs(y-arm.position.y),dt*5.9);
  const wind=across&&arm.position.y<2.31?0:Math.min(1,dt*15);
  armYaw+=(aim-armYaw)*wind;arm.rotation.y=armYaw;
  arm.scale.z+=(extension-arm.scale.z)*wind;
  flow.visible=!!target&&unloading&&discharge>.31;
  if(flow.visible){
   arm.localToWorld(origin.set(0,-.02,-1.294));end.set(target.centerX,deliveryHeight,target.centerZ);
   for(let i=0;i<flow.count;i++){
    const t=(i/flow.count+discharge*1.9)%1;
    bit.position.lerpVectors(origin,end,t*t);bit.position.x+=.02*Math.sin(i*15);bit.position.z+=.02*Math.cos(i*11);
    bit.rotation.set(t*7,i,t);bit.updateMatrix();flow.setMatrixAt(i,bit.matrix);
   }
   flow.instanceMatrix.needsUpdate=true;
  }
 }
 return {root,park,render,setDock,setDockReady:ok=>{if(signal)signal.visible=ok;},eye:out=>root.localToWorld(out.copy(eye)),setInterior:on=>{glass.opacity=on?.08:.17;},
  stats:{batches:meshes.length,triangles:meshes.reduce((sum,m)=>sum+(m.isInstancedMesh?m.count:1)*(m.geometry.index?.count??m.geometry.attributes.position.count)/3,0)},
  dispose(){flow.dispose();straw.dispose();platform.removeFromParent();root.removeFromParent();flow.removeFromParent();pad?.removeFromParent();for(const m of meshes)m.geometry.dispose();for(const m of [shared,glass,wheat])m.dispose();if(signal){signal.geometry.dispose();signal.material.dispose();}}};
}
