import {runningGear} from './combine-running-001.js?v=001';
import {set7Identity,set7Sides,bakeSet7Badge} from './set7-brand-001.js?v=001';
import * as T from 'three';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';

// SET7. Dimensions below follow the side elevation, in drawing units.
// +Z points at the feeder. The complete model uses just one conversion to cells.
const U=.0054,PI=Math.PI;
const C={green:0x397837,leaf:0x528f43,edge:0x78a951,deep:0x224c2c,forest:0x183922,
 dark:0x192122,black:0x101719,metal:0x505757,steel:0x9baca2,seat:0x887e65,
 tread:0x2a2c2b,tire:0x1b1e1f,rim:0xe5ae21,gold:0xffd341,glass:0x69888a,
 grain:0xdab661,red:0xbb2820,grey:0x687575};
export const COMBINE_EYE=Object.freeze([0,224*U,143*U]);

export function createAgroCombine(scene,dock=null,headerFactory=null){
 const root=new T.Group(),shell=new T.Group(),steering=new T.Group(),arm=new T.Group();
 shell.scale.setScalar(U);root.add(shell);shell.name='SET7 S · chassis';
 root.name='agro_combine';set7Identity(root,'combine');scene.add(root);
 const batches=new Map(),meshes=[],shared=new T.MeshStandardMaterial({vertexColors:true,flatShading:true,roughness:.82,metalness:.065});
 const glass=new T.MeshStandardMaterial({color:C.glass,transparent:true,opacity:.42,depthWrite:false,side:T.DoubleSide,roughness:.22});
 const wheat=new T.MeshStandardMaterial({color:C.grain,flatShading:true,roughness:.96});
 const axis=new T.Vector3(0,1,0),tint=new T.Color(),origin=new T.Vector3(),end=new T.Vector3(),eye=new T.Vector3(...COMBINE_EYE);
 let armYaw=0,aligned=false;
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
 const B=(k,...a)=>box(shell,k,...a),L=(k,...a)=>beam(shell,k,...a),D=(k,...a)=>cyl(shell,k,...a);
 // Polygon in the side elevation, extruded across the width.
 function panel(p,k,x,w,points){
  const shape=new T.Shape(points.map(([z,y])=>new T.Vector2(-z,y)));
  add(p,k,new T.ExtrudeGeometry(shape,{depth:w,bevelEnabled:false,steps:1}),x-w/2,0,0,0,PI/2);
 }
 function quad(k,a,b,c,d){
  polygons(shell,k,[[a,b,c],[a,c,d],[c,b,a],[d,c,a]]);
 }
 function deck(k,y,h,outline){
  const shape=new T.Shape(outline.map(([x,z])=>new T.Vector2(x,-z)));
  add(shell,k,new T.ExtrudeGeometry(shape,{depth:h,bevelEnabled:false}),0,y,0,-PI/2);
 }
 const lights=[];
 function lens(kind,x,y,z,w,h,d){
  const start=batches.get(shell)[0].reduce((n,g)=>n+g.attributes.position.count,0);
  B('black',x,y,z,w,h,d);lights.push({kind,start});
 }
 // Backbone, transmission housings and rear straw spreader.
 B('forest',0,83,-33,115,48,342);
 B('deep',0,66,-32,136,44,98);
 D('dark',0,65,80,13,274,9,0,PI/2);
 const axle=new T.Group();axle.name='oscillating_rear_axle';shell.add(axle);
 axle.position.set(0,50,-154);cyl(axle,'dark',0,0,0,11,207,8,0,PI/2);
 panel(shell,'deep',0,141,[[-277,132],[-255,78],[-219,65],[-155,106],[56,103],[95,134]]);
 B('black',0,81,-249,133,41,20);
 for(const s of [-1,1]){
  L('deep',[65*s,110,-249],[65*s,73,-270],6);
  L('metal',[59*s,58,-208],[57*s,77,-268],4);
 }
 B('green',0,82,-266,155,4,62,.08);
 B('dark',0,72,-282,145,15,15);
 for(let i=-4;i<=4;i++)B('metal',i*16,72,-287,2,14,13,0,i*.065);
 // Curved lower edge formed by a short sequence of straight folds over each axle.
 const skirt=[[109,219],[109,147],[87,144],[59,141],[37,132],[12,113],[-16,94],[-31,91],[-56,101],[-90,119],[-126,130],[-160,133],[-188,128],[-213,115],[-254,120],[-273,136],[-278,202],[-269,219]];
 panel(shell,'green',0,192,skirt);
 deck('leaf',208,9,[[-93,106],[93,106],[97,-245],[86,-281],[-86,-281],[-97,-245]]);
 for(const s of [-1,1]){
  const x=s*97;
  panel(shell,'leaf',x,2,[[103,215],[-76,215],[-76,181],[102,155]]);
  panel(shell,'leaf',x,2,[[-79,215],[-263,215],[-263,188],[-79,181]]);
  panel(shell,'deep',x,2.3,[[104,151],[-67,174],[-248,184],[-251,169],[-67,161],[104,147]]);
  panel(shell,'gold',x,3,[[102,150],[-70,171],[-248,181],[-249,172],[-70,164],[102,148]]);
  B('deep',x,164,-77,3,108,1.6);
  for(const z of [-68,-86])D('metal',s*99,122,z,1.7,2,5,0,PI/2);
  B('deep',s*70,70,-39,9,52,78);
  B('green',s*75,70,-37,3,43,66);
  B('forest',s*77,70,-39,3,44,2);
  L('forest',[s*52,73,-139],[s*61,46,-157],7);
 }
 // Tail hatch, crease, recessed lights and exhaust.
 B('green',0,164,-276,159,102,8);
 B('green',0,218,-271,78,23,18);
 B('deep',0,222,-281,14,10,5);
 lens('beacon',0,222,-285,8,8,5);
 B('deep',0,165,-281,170,2,2);
 B('forest',0,159,-284,31,28,6);
 B('gold',0,159,-288,22,3,2);
 for(const s of [-1,1]){
  B('forest',s*69,129,-282,28,12,5);
  lens('stop',s*69,129,-286,21,7,4);
  lens('hazard',s*69,145,-283,18,5,4);
  lens('reverse',s*60,108,-270,13,5,6);
  L('deep',[s*82,128,-265],[s*135,132,-289],2);
  L('deep',[s*135,132,-289],[s*135,149,-289],2);
  B('gold',s*135,151,-289,12,7,6);
 }
 B('deep',0,228,-149,168,21,113);
 B('green',0,241,-149,153,5,112);
 B('black',-46,245,-157,55,4,99);
 for(let j=0;j<10;j++)B('metal',-46,248,-201+10*j,51,2,4);
 B('forest',0,222,-233,120,14,56);
 D('dark',-51,231,-232,11,35,10);D('metal',-51,250,-232,7,12,9);
 L('metal',[-51,253,-232],[-70,260,-251],11);
 D('black',-70,260,-252,5,5,8,PI/2);
 // Tank throat, folding side extensions and black gussets with inspection windows.
 B('deep',0,229,0,163,33,191);
 B('forest',0,249,0,141,7,140);
 D('deep',0,258,0,16,17,8);
 B('gold',0,268,0,23,4,23);
 for(const s of [-1,1])for(const t of [-1,1])L('metal',[s*12,264,t*11],[s*64,259,t*62],2.5);
 for(const s of [-1,1]){
  B('green',s*88,237,0,16,44,186);
  B('leaf',s*95,257,0,5,4,194);
  B('green',0,250,s*88,173,23,9);
  L('deep',[s*46,225,-268],[s*46,242,-194],5);
  quad('deep',[s*62,242,-58],[s*62,242,58],[s*88,265,87],[s*88,265,-87]);
  quad('green',[-62,242,s*58],[62,242,s*58],[88,265,s*87],[-88,265,s*87]);
  B('green',s*116,291,0,4,85,161,0,0,-s*.77);
  B('leaf',s*145,321,0,5,4,163);
  B('leaf',0,283,s*93,91,42,4,s*.28);
  for(const t of [-1,1]){
   const a=[s*45,261,t*85],b=[s*87,262,t*81],c=[s*132,302,t*81],d=[s*45,302,t*99];
   quad('dark',a,b,c,d);
   B('metal',s*83,284,t*94,19,11,2,t*.27,s*t*.19);
   L('forest',[s*50,247,t*58],[s*98,267,t*63],3);
  }
 }
 const grain=new T.Mesh(new T.CylinderGeometry(55,89,21,4).rotateY(PI/4),wheat);
 grain.name='tank_fill';grain.visible=false;shell.add(grain);meshes.push(grain);
 // Panoramic cab, tapered windscreen with narrow corner panes.
 const base=[[-52,107],[52,107],[62,127],[62,173],[51,186],[-51,186],[-62,173],[-62,127]];
 const roof=[[-54,99],[54,99],[64,114],[64,192],[53,207],[-53,207],[-64,192],[-64,114]];
 B('forest',0,118,131,104,36,81);
 deck('forest',132,8,base);deck('green',139,12,base);
 deck('dark',245,8,roof);deck('green',253,8,roof.map(([x,z])=>[x*1.12,z+3]));
 deck('leaf',261,4,roof.map(([x,z])=>[x*.91,z*.77+37]));
 for(const s of [-1,1]){
  L('green',[s*45,265,132],[s*45,265,170],1.7);
  L('green',[s*45,265,170],[s*21,265,187],1.7);
  L('green',[s*21,265,187],[0,265,187],1.7);
  B('deep',s*18,245,-161,1.5,1.5,75);
  L('green',[s*133,308,-62],[s*133,308,62],2);
 }
 B('deep',0,245,-200,34,1.5,1.5);
 B('green',0,246,-161,33,2,75);
 const corners=(a,y)=>a.map(([x,z])=>[x,y,z]),lo=corners(base,151),hi=corners(roof,245);
 for(let i=0;i<8;i++){
  const j=(i+1)%8;
  polygons(shell,'glass',[[lo[i],lo[j],hi[j]],[lo[i],hi[j],hi[i]]]);
  L('dark',lo[i],hi[i],i===4||i===5?3:4);
  L('dark',lo[i],lo[j],3);
 }
 L('black',[44,244,208],[-20,187,197],1.6);
 L('black',[-37,176,193],[0,202,200],1.5);
 B('black',0,251,209,120,11,6);
 for(const s of [-1,1]){
  B('deep',s*55,196,106,5,91,5);
  L('deep',[s*62,145,129],[s*63,112,81],6);
 }
 for(const s of [-1,1]){
  for(let i=0;i<4;i++)lens('front',s*(21+i*9),252,213,6,5,3);
  lens('front',s*45,144,188,12,5,3);
  D('dark',s*79,259,122,6,6,8);
  lens('beacon',s*79,266,122,8,10,8);
  L('black',[s*52,245,175],[s*111,242,179],3);
  L('black',[s*111,242,179],[s*113,215,179],3);
  B('dark',s*114,223,179,13,26,9);
  B('steel',s*114,223,174,10,21,2);
  // Safety rails and front signals.
  B('green',s*83,140,146,44,8,77);
  for(const z of [113,178])L('green',[s*99,143,z],[s*99,212,z],2.5);
  L('green',[s*99,212,113],[s*99,212,178],2.5);
  L('green',[s*99,179,113],[s*99,179,178],2.5);
  L('green',[s*99,212,178],[s*72,212,178],2.5);
  L('green',[s*72,212,178],[s*72,142,178],2.5);
  L('green',[s*84,136,179],[s*147,143,182],2.5);
  L('green',[s*147,143,182],[s*147,158,182],2);
  lens('hazard',s*147,159,182,13,7,7);
 }
 D('gold',0,266,207,9,9);D('green',0,260,207,10,5);
 B('forest',0,163,127,29,26,24);B('seat',0,178,128,36,8,34);
 B('seat',0,197,112,34,38,8,-.09);B('dark',0,221,108,21,10,8);
 L('metal',[0,150,166],[0,193,161],6);
 steering.position.set(0,195,161);steering.rotation.x=.47;shell.add(steering);
 add(steering,'dark',new T.TorusGeometry(13,1.6,4,14),0,0,0,PI/2);
 for(let i=0;i<3;i++)beam(steering,'metal',[0,0,0],[12*Math.cos(i*2.094),0,12*Math.sin(i*2.094)],2);
 B('dark',-32,173,145,19,37,41);B('seat',-32,193,144,19,4,41);
 L('black',[-32,194,152],[-30,207,154],3);
 B('dark',-39,207,170,19,14,4);B('edge',-39,207,167,15,10,1);
 // Outboard boarding ladder sits in front of the dual tires.
 B('green',125,140,133,60,7,41);
 for(const z of [116,151]){
  L('green',[111,143,z],[121,205,z],3);L('green',[121,205,z],[154,205,z],3);
  L('green',[154,205,z],[166,137,z],3);
  L('green',[169,153,z],[188,99,z],3);
  L('green',[188,99,z],[188,83,z],3);
  L('green',[188,83,z],[176,80,z],3);
  L('deep',[168,136,z],[183,27,z],5);
 }
 for(let i=0;i<6;i++)B(i<2?'dark':'green',181-i*2.5,28+19*i,133,13,3,39);
 L('green',[169,153,116],[169,153,151],3);
 D('red',181,129,154,5,27,8);D('steel',181,129,154,5.2,5,8);B('dark',181,145,154,6,4,8);
 // Integrated feederhouse, bare quick coupler and visible drive roller.
 const lift=new T.Group(),coupler=new T.Group();
 lift.name='feeder_lift';lift.position.set(0,90,83);
 coupler.position.set(0,-90,-83);lift.add(coupler);shell.add(lift);
 const kit={box,cyl,beam,polygons,panel};
 let header=headerFactory?.(kit);
 if(header)coupler.add(header.frame);
 const raised=-.219;
 lift.rotation.x=header?raised:0;
 function park(q){
  if(!header)return;
  const f=header.frame;
  if(q){
   scene.add(f);f.scale.setScalar(U);
   f.rotation.set(q.pitch||0,q.yaw,q.roll||0,'YXZ');
   f.position.set(q.x,q.ground||0,q.z);
   f.translateZ(-250*U);
  }else{
   coupler.add(f);f.scale.setScalar(1);f.position.set(0,0,0);f.rotation.set(0,0,0);
  }
  lift.rotation.x=0;
 }
 panel(coupler,'green',0,112,[[83,72],[88,118],[154,110],[222,101],[240,58],[211,51]]);
 for(const s of [-1,1]){
  beam(coupler,'deep',[s*45,62,83],[s*45,39,149],7);
  beam(coupler,'steel',[s*45,39,149],[s*45,60,215],5);
  cyl(coupler,'forest',s*58,67,217,11,7,10,0,PI/2);
  cyl(coupler,'metal',s*62,67,217,5,3,8,0,PI/2);
  box(coupler,'green',s*55,72,239,10,58,11,-.07);
  box(coupler,'gold',s*36,106,203,8,2,10,.135);
 }
 box(coupler,'dark',0,72,242,100,38,6);
 box(coupler,'leaf',0,97,241,116,8,9);box(coupler,'deep',0,48,243,116,8,10);
 box(coupler,'forest',0,48,149,99,13,13);
 cyl(coupler,'metal',0,71,248,9,87,10,0,PI/2);
 for(const x of [-42,-16,16,42])cyl(coupler,'black',x,71,248,10,3,8,0,PI/2);
 // Paired front tires share an axle. Only the rear knuckles steer.
 const wheels=[];
 for(const [i,w] of runningGear.entries()){
  const {u,v,r:radius,w:width}=w,side=Math.sign(u),rear=i>=4;
  const pivot=new T.Group(),wheel=new T.Group(),r=radius/U,h=width/(2*U);
  pivot.position.set(u/U,r,v/U);shell.add(pivot);pivot.add(wheel);
  pivot.name=rear?'combine_rear_steering':'combine_front_axle';wheel.name='combine_wheel_roll';
  wheels.push({pivot,wheel,radius,rear,side,u,v});
  const profile=[[.51,-1],[.78,-1],[.938,-.78],[.938,.78],[.78,1],[.51,1]];
  add(wheel,'tire',new T.LatheGeometry(profile.map(([a,b])=>new T.Vector2(a*r,b*h)),16),0,0,0,0,0,PI/2);
  // One open underside per lug. No hidden tread faces inside the carcass.
  const lugs=[];
  const n=rear?11:14;
  for(let j=0;j<n;j++)for(const s of [-1,1]){
   const a=j*2*PI/n+s*.028;
   const point=(x,b,y)=>{const t=a+x*.17+b*.065;return [s*h*x,r*y*Math.cos(t),r*y*Math.sin(t)];};
   const ring=y=>[point(.01,-1,y),point(.91,-1,y),point(.91,1,y),point(.01,1,y)];
   const lower=ring(.905),upper=ring(.998);
   const face=(a,b,c,d)=>lugs.push(s===1?[a,c,b]:[a,b,c],s===1?[a,d,c]:[a,c,d]);
   face(...upper);
   for(const f of [0,2]){const m=f+1;face(lower[f],lower[m],upper[m],upper[f]);}
   face(lower[1],lower[2],upper[2],upper[1]);
  }
  polygons(wheel,'tread',lugs);
  cyl(wheel,'rim',0,0,0,r*.554,h*1.95,14,0,PI/2);
  if(i>=2){
   cyl(wheel,'gold',side*h*.989,0,0,r*.433,2,12,0,PI/2);
   cyl(wheel,'rim',side*(h+2),0,0,r*.215,6,10,0,PI/2);
   // Low-relief fasteners, four exposed facets rather than capped cylinders.
   const nuts=[];
   for(let j=0;j<8;j++){
    const y=r*.301*Math.cos(j*PI/4),z=r*.301*Math.sin(j*PI/4);
    const pt=a=>[side*(h+1.1),y+r*.036*Math.cos(a),z+r*.036*Math.sin(a)];
    for(let i=0;i<4;i++)nuts.push([[side*(h+2.6),y,z],pt(side*i*PI/2),pt(side*(i+1)*PI/2)]);
   }
   polygons(wheel,'steel',nuts);
  }
 }
 // Auger hinge is on the ladder side. The black beak travels with the sleeve.
 const sleeve=new T.Group();
 shell.add(arm);arm.add(sleeve);arm.position.set(105,232,19);
 arm.name='unload_pipe';sleeve.name='unload_sleeve';
 D('deep',105,220,19,13,29,10);B('green',91,222,19,18,28,26);
 cyl(arm,'green',0,3,-100,12,207,10,PI/2-.03);
 for(const z of [-21,-134,-200])cyl(arm,'leaf',0,-.03*z,z,13,5,10,PI/2-.03);
 cyl(sleeve,'green',0,-3,103,10.8,207,10,PI/2-.03);
 cyl(sleeve,'deep',0,0,4,12,5,10,PI/2);
 panel(sleeve,'dark',0,23,[[2,17],[-11,14],[-26,2],[-38,-25],[-19,-25],[-1,-6]]);
 const head=new T.SpotLight(0xfff3d6,0,7,.67,.58,1.4);
 head.position.set(0,1.36,1.17);head.target.position.set(0,0,4.1);head.visible=false;
 root.add(head,head.target);
 const bit=new T.Object3D();
 let time=0,last='',level=0,discharge=0,reach=335;
 sleeve.position.set(0,4,-reach);
 const straw=header?new T.InstancedMesh(new T.BoxGeometry(.014,.011,.105),wheat,28):null;
 let tail=0;
 if(straw){straw.name='chopped_straw';straw.visible=false;straw.frustumCulled=false;root.add(straw);meshes.push(straw);}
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
 function bake(){
  for(const [p,sets] of batches)sets.forEach((a,i)=>{
   if(!a.length)return;
   const m=new T.Mesh(mergeGeometries(a),i?glass:shared);
   a.forEach(g=>g.dispose());m.renderOrder=i?3:0;p.add(m);meshes.push(m);
  });
  batches.clear();
  header?.init?.();
 }
 bake();
 // Só a plataforma apoiada é substituída. A cabine e o tubo mantêm seus pivôs.
 function exchange(factory,q){
  if(!q||!header||header.frame.parent!==scene)return false;
  header.frame.traverse(m=>{
   if(!m.isMesh)return;
   meshes.splice(meshes.indexOf(m),1);
   m.geometry.dispose();
  });
  header.frame.removeFromParent();
  header=factory(kit);bake();park(q);
  return true;
 }
 // The shared badge generator offsets its lettering in cells, not drawing units.
 const badge=set7Sides(shell,{x:100*U,y:192*U,z:55*U,width:46*U,height:12*U});
 badge.geometry.scale(1/U,1/U,1/U);
 const body=bakeSet7Badge(meshes.find(m=>m.parent===shell&&m.material===shared),badge);
 function render({x,z,down=false,working=false,cut=false,lightsOn=false,hazard=false,beacon=false,braking=false,speed=0,pipe=false,yaw=0,steer=0,travel=0,dt=.016,load=0,unloading=false,aimOnly=false,unloadTo=null,ground=0,pitch=0,roll=0,contacts}){
  root.position.set(x,ground,z);root.rotation.set(pitch,yaw,roll,'YXZ');
  const cp=Math.cos(pitch),cr=Math.cos(roll);
  for(let i=0;i<wheels.length;i++){
   const {pivot,wheel,rear,side,u,v,radius}=wheels[i];
   const steerAngle=rear?-steer*(1+side*steer*.16):0;
   pivot.rotation.y=steerAngle;
   const off=u*Math.sin(roll)*cp-v*Math.sin(pitch);
   const delta=contacts?(contacts[i]-ground-off+radius*(1-cr*cp))/(cr*cp):0;
   pivot.position.y=(radius+T.MathUtils.clamp(delta,-.16,.14))/U;
   wheel.rotation.x+=travel*(1-u*Math.tan(steer)/1.264)/(radius*Math.cos(steerAngle));
  }
  const left=wheels[4].pivot.position.y,right=wheels[5].pivot.position.y;
  axle.position.y=(left+right)/2;
  axle.rotation.z=Math.atan2(right-left,204);
  wheels[4].pivot.rotation.z=wheels[5].pivot.rotation.z=axle.rotation.z;
  steering.rotation.y=-steer*3.6;
  dt=T.MathUtils.clamp(dt,0,.1);time+=dt;
  if(header){
   const mounted=header.frame.parent===coupler;
   const aim=mounted&&!down?raised:0;
   lift.rotation.x+=T.MathUtils.clamp(aim-lift.rotation.x,-dt*.48,dt*.48);
   if(working&&mounted&&down)header.rotate(dt,speed);
   tail=cut&&mounted ? .42:Math.max(0,tail-dt);
   straw.visible=tail>0;
   if(straw.visible){
    for(let i=0;i<straw.count;i++){
     const t=(time*2.2+i/straw.count)%1;
     bit.position.set(Math.sin(37*i)*(.29+.46*t),.39+.20*t-.56*t*t,-1.58-(.84+.21*Math.sin(i))*t);
     bit.rotation.set(9*t,i,7*t);bit.updateMatrix();straw.setMatrixAt(i,bit.matrix);
    }
    straw.instanceMatrix.needsUpdate=true;
   }
  }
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
  const target=unloadTo??dock;
  const deliveryHeight=unloadTo?.height??.087;
  let aim=pipe?PI/2:0,length=335;
  if(unloading&&target){
   const point=shell.worldToLocal(end.set(target.centerX,deliveryHeight,target.centerZ));
   const dx=point.x-arm.position.x,dz=point.z-arm.position.z;
   aim=T.MathUtils.clamp(Math.atan2(Math.max(0,dx),-dz),0,2.15);
   length=T.MathUtils.clamp(Math.hypot(dx,dz)-28,213,393);
  }
  // Rate limits apply during stutters, target changes, and folding on exit.
  armYaw+=T.MathUtils.clamp(aim-armYaw,-dt*1.06,dt*1.06);
  reach+=T.MathUtils.clamp(length-reach,-dt*104,dt*104);
  arm.rotation.y=-armYaw;sleeve.position.set(0,reach*.03,-reach);
  aligned=Math.abs(aim-armYaw)<.015&&Math.abs(reach-length)<2;
  flow.visible=!!target&&unloading&&!aimOnly&&aligned;
  if(flow.visible){
   discharge+=dt;
   sleeve.localToWorld(origin.set(0,-25,-28));end.set(target.centerX,deliveryHeight,target.centerZ);
   for(let i=0;i<flow.count;i++){
    const t=(i/flow.count+discharge*1.9)%1;
    bit.position.lerpVectors(origin,end,t*t);bit.position.x+=.02*Math.sin(i*15);bit.position.z+=.02*Math.cos(i*11);
    bit.rotation.set(t*7,i,t);bit.updateMatrix();flow.setMatrixAt(i,bit.matrix);
   }
   flow.instanceMatrix.needsUpdate=true;
   level=Math.max(load,level-dt*1.1);
  }else if(!unloading){discharge=0;level=T.MathUtils.clamp(load,0,1);}
  grain.visible=level>0;grain.position.y=251+level*35;
  grain.scale.x=grain.scale.z=.94+.25*level;
 }
 return {root,render,park,exchange,get lowered(){return !!header&&header.frame.parent===coupler&&lift.rotation.x===0;},get aligned(){return aligned;},setDock,setDockReady:ok=>{if(signal)signal.visible=ok;},eye:out=>root.localToWorld(out.copy(eye)),setInterior:on=>{glass.opacity=on ? .08 : .42;},
  get stats(){return {batches:meshes.length,triangles:meshes.reduce((sum,m)=>sum+(m.isInstancedMesh?m.count:1)*(m.geometry.index?.count??m.geometry.attributes.position.count)/3,0)};},
  dispose(){header?.frame.removeFromParent();straw?.dispose();flow.dispose();root.removeFromParent();flow.removeFromParent();pad?.removeFromParent();for(const m of meshes)m.geometry.dispose();for(const m of [shared,glass,wheat])m.dispose();if(signal){signal.geometry.dispose();signal.material.dispose();}}};
}
// Choose the closest point to the centre that the swivel and sleeve can reach.
export function dischargePoint(p,target){
 if(!target)return null;
 const s=Math.sin(p.yaw),c=Math.cos(p.yaw);
 const a=Math.max(0,(target.width||0)*.5-.09),b=Math.max(0,(target.depth||0)*.5-.09);
 const x=target.centerX-p.x,z=target.centerZ-p.z;
 let best=null,cost=Infinity;
 for(const i of [0,-.5,.5,-1,1])for(const j of [0,-.5,.5,-1,1]){
  const dx=x+i*a,dz=z+j*b;
  const side=dx*c-dz*s-105*U,forward=dx*s+dz*c-19*U;
  const angle=Math.atan2(side,-forward),r=Math.hypot(side,forward)/U;
  if(angle<0||angle>2.15||r<241||r>421)continue;
  const d=i*i+j*j;
  if(d<cost){cost=d;best={centerX:p.x+dx,centerZ:p.z+dz,height:target.height};}
  if(!cost)return best;
 }
 return best;
}
