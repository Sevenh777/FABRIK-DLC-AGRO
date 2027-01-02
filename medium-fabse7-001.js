import * as T from 'three';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';

// Dimensions in model units. Forward +Z, height +Y. The outer tire follows
// the same steering knuckle and hub as the inner tire of each dual.
export const UNIT=.014, LOCK=25*Math.PI/180, BASE=82*UNIT;
const pi=Math.PI,clamp=T.MathUtils.clamp;
const green=0x367d38,top=0x529642,shade=0x245832,edge=0x192328,black=0x161b1f,
 rubber=0x242729,tread=0x303437,yellow=0xf2bd23,ochre=0xc2890c,steel=0x566166,chrome=0xb8c2bf;
export function createMedium(scene,scale=1.03){
 const batches=new Map(),meshes=[];
 const solid=new T.MeshStandardMaterial({vertexColors:true,flatShading:true,roughness:.75,metalness:.09});
 const glass=new T.MeshStandardMaterial({color:0x8fc6c4,transparent:true,opacity:.29,depthWrite:false,roughness:.24,side:T.DoubleSide});
 const lamp=off=>new T.MeshBasicMaterial({color:off});
 const lamps={front:lamp(0xbac5bb),work:lamp(0x979d96),reverse:lamp(0xaab4ad),tail:lamp(0x661514),amber:lamp(0xa45410)};
 function group(parent,name,x=0,y=0,z=0){
  const g=new T.Group();g.name=name;g.position.set(x,y,z);parent.add(g);return g;
 }
 const root=group(scene,'Trator médio FABSE7'),frame=group(root,'chassi');
 root.scale.setScalar(scale);frame.scale.setScalar(UNIT);
 root.userData.brand='FABSE7';root.userData.vehicleName=root.name;
 function put(p,color,g,x=0,y=0,z=0,rx=0,ry=0,rz=0){
  if(g.index){const h=g.toNonIndexed();g.dispose();g=h;}
  g.deleteAttribute('uv');g.rotateX(rx).rotateY(ry).rotateZ(rz).translate(x,y,z);
  const m=color.isMaterial?color:solid;
  if(m===solid){
   const rgb=new T.Color(color),a=new Float32Array(g.attributes.position.count*3);
   for(let i=0;i<a.length;i+=3)rgb.toArray(a,i);
   g.setAttribute('color',new T.BufferAttribute(a,3));
  }
  if(!batches.has(p))batches.set(p,new Map());
  const batch=batches.get(p);
  if(!batch.has(m))batch.set(m,[]);
  batch.get(m).push(g);
 }
 const box=(p,c,x,y,z,w,h,d,...rot)=>put(p,c,new T.BoxGeometry(w,h,d),x,y,z,...rot);
 const cyl=(p,c,x,y,z,r,h,axis='y',n=12)=>put(p,c,new T.CylinderGeometry(r,r,h,n),x,y,z,axis==='z'?pi/2:0,0,axis==='x'?pi/2:0);
 const up=new T.Vector3(0,1,0);
 function rod(p,c,a,b,r){
  const A=new T.Vector3(...a),B=new T.Vector3(...b),v=B.clone().sub(A);
  put(p,c,new T.CylinderGeometry(r,r,v.length(),8).applyQuaternion(new T.Quaternion().setFromUnitVectors(up,v.normalize())),...A.lerp(B,.5).toArray());
 }
 // Eight-sided stations along the bonnet, cab and roof.
 function loft(p,c,...rows){
  const pos=[];let last;
  for(const [z,w,b,t,k] of rows){
   const ring=[[-w+k,b],[w-k,b],[w,b+k],[w,t-k],[w-k,t],[-w+k,t],[-w,t-k],[-w,b+k]].map(([x,y])=>[x,y,z]);
   if(last)for(let i=0;i<8;i++){const j=(i+1)%8;pos.push(...last[i],...last[j],...ring[i],...last[j],...ring[j],...ring[i]);}
   if(!last||z===rows.at(-1)[0])for(let i=1;i<7;i++)pos.push(...ring[0],...ring[last?i:i+1],...ring[last?i+1:i]);
   last=ring;
  }
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.computeVertexNormals();put(p,c,g);
 }
 function arch(p,x,y,z,r,w,length){
  for(let i=-6;i<=6;i++){
   const a=i*length/13;
   for(const [offset,c,h,lip] of [[0,edge,2.2,0],[1.6,green,1.3,.3]]){
    box(p,c,x,y+Math.cos(a)*(r+offset),z+Math.sin(a)*(r+offset),w+lip,h,2*(r+offset+1)*Math.tan(length/26)+.06,a);
   }
  }
 }
 const cabin=group(frame,'cabine suspensa'),axle=group(frame,'eixo oscilante',0,23.5,41);
 const drive=[];
 for(const front of [false,true]){
  const r=front?23.5:31,w=front?11:14,x=front?35:29;
  for(const s of [-1,1]){
   const hub=group(front?axle:frame,front?'manga de direção':'cubo traseiro',s*x,front?0:r,front?0:-41);
   const wheel=group(hub,'rodado duplo');
   drive.push({hub,wheel,s,r,front});
   if(front){
    arch(hub,0,0,0,r+1.9,w+2,2.08);
    rod(hub,steel,[-s*8,0,0],[-s*8,24,0],.84);
    rod(hub,edge,[-s*8,24,0],[0,25,0],.95);
   }
   else arch(frame,s*28.5,r,-41,r+2.4,18,2.36);
   cyl(wheel,ochre,s*(w+2)/2,0,0,r*.29,w+3,'x');
   for(const offset of [0,w+2.6]){
    const cx=s*offset,a=w/2,b=r-1.5,f=r*.55;
    const profile=[[f,-a+.4],[b-2.6,-a],[b,-a+2.6],[b,a-2.6],[b-2.6,a],[f,a-.4],[f,-a+.4]];
    put(wheel,rubber,new T.LatheGeometry(profile.map(([u,v])=>new T.Vector2(u,v)),24),cx,0,0,0,0,pi/2);
    for(let i=0;i<18;i++)for(const half of [-1,1]){
     const angle=(i+.09*half)*pi/9;
     const lug=new T.BoxGeometry(a*1.26,2.6,front?2.5:3.2);
     lug.rotateY(half*.62).translate(cx+half*a*.49,r-1.5,0).rotateX(angle);
     put(wheel,tread,lug);
    }
    cyl(wheel,ochre,cx,0,0,f+.1,w-2.4,'x',24);
    const face=cx+s*(a-.6);
    put(wheel,yellow,new T.TorusGeometry(f-.65,.95,6,24),face,0,0,0,pi/2);
    cyl(wheel,yellow,face-s*.85,0,0,f-1,1,'x',24);
    cyl(wheel,yellow,face,0,0,f*.58,2.1,'x',16);
    cyl(wheel,ochre,face+s*.9,0,0,f*.32,1,'x');
    cyl(wheel,yellow,face+s*1.6,0,0,f*.25,1.3,'x');
    for(let i=0;i<8;i++)cyl(wheel,steel,face+s*1.36,Math.cos(i*pi/4)*f*.45,Math.sin(i*pi/4)*f*.45,.76,.8,'x',6);
   }
  }
 }
 cyl(frame,shade,0,31,-41,6.8,58,'x');
 cyl(axle,shade,0,0,0,4.6,70,'x');
 cyl(axle,steel,0,0,0,5.6,15,'z');
 loft(frame,shade,[-62,12,21,48,3],[-28,13,17,48,3],[42,11,17,38,3],[68,13,17,38,2]);
 loft(frame,green,[-4,17,35,70,4],[13,16.8,34,69,4],[43,15,33,64,3],[64,14,22,57,2],[69,12,22,55,2]);
 loft(frame,edge,[65,14,22,55,2],[70,13.4,22,54,2],[72,12,23,53,2]);
 for(let x=-11;x<=11;x+=2)box(frame,black,x,37,72.2,.85,23,.7);
 cyl(frame,green,0,41,73,2.6,1,'z',6);cyl(frame,yellow,0,41,73.6,1.4,.4,'z',6);
 box(frame,green,0,20,71,23,6,13);
 for(let i=-5;i<=5;i++)box(frame,green,i*2.8,27,80,2.52,13,10);
 box(frame,shade,0,24,79,30,6,8);
 for(let i=-5;i<=5;i++)box(frame,top,i*2.8,27,85.05,1.08,12,.36);
 box(cabin,edge,0,54,-55,32,2,2);
 box(cabin,black,0,89,-52.3,32,2.2,2);
 const glyphs=['111100110100100','010101111101101','110101110101110','111100111001111','111100110100111','111001010010010'];
 for(const s of [-1,1]){
  box(frame,black,s*7,64.85,40,4.6,.85,10,-.164);
  for(const [a,b] of [[[17,64,-3],[16.8,63,13]],[[16.8,63,13],[15,59,43]],[[15,59,43],[14,54,65]]])
   rod(frame,yellow,[s*a[0],a[1],a[2]],[s*b[0],b[1],b[2]],1);
  const badge=group(frame,'FABSE7',s*16.65,59.3,16);
  badge.rotation.set(.116,s*pi/2,0,'XYZ');
  box(badge,edge,0,0,0,26,5.3,1.6);
  glyphs.forEach((bits,k)=>[...bits].forEach((bit,i)=>{
   if(bit==='1')box(badge,k===5?yellow:0xfff8e0,(k*4+i%3-11)*1.03,(2-Math.floor(i/3))*.78,.89,1.05,.79,.21);
  }));
  for(let i=0;i<3;i++)box(frame,edge,s*(15-.19*i),49,49+4*i,1.2,13,2,.26);
  box(frame,shade,s*15,44,20,3,15,30);
  for(let i=0;i<6;i++)box(frame,green,s*17,46,16+i*2.3,2,8,1.4);
  cyl(frame,steel,s*17,45,10,2.3,10);cyl(frame,black,s*17,49,10,2.6,1.4);
  rod(frame,steel,[s*17,51,12],[s*17,53,30],1);
  for(let i=0;i<3;i++)cyl(frame,lamps.front,s*(4+i*3.4),50,72.4,1.52,1.1,'z');
  cyl(frame,lamps.front,s*9,41,73,1.25,1,'z');
  box(frame,edge,s*16,33,-4,7,18,12);
  for(const z of [-10,2])rod(frame,steel,[s*20,15,z],[s*20,46,z],.85);
  for(const h of [16,24,32,40])box(frame,steel,s*21,h,-4,7,1.35,13);
  box(frame,shade,s*14,45,-30,5,7,36);
  for(const z of [-48,-11])cyl(frame,black,s*14,49,z,2.3,5);
 }
 // Exhaust stack, muffler and angled outlet
 cyl(frame,black,19,59,3,2.95,31);cyl(frame,edge,19,82,3,1.95,21);
 rod(frame,black,[19,91,3],[19,95,6],2);
 for(const h of [46,71])cyl(frame,steel,19,h,3,3.2,1.3);
 box(cabin,edge,0,50,-29,37,4,53);
 loft(cabin,glass,[-55,15,53,70,1],[-52,16,52.2,91,1],[-7,16,52.2,91,1],[-4.2,15,53,70,1]);
 loft(cabin,edge,[-59,18,90,94,1],[-54,21,90,94,1],[-4,21,90,94,1],[0,18,90,94,1]);
 loft(cabin,top,[-60,18,93,95,1],[-53,21.5,93,97,1],[-6,21.5,93,97,1],[1,18,93,95,1]);
 for(const s of [-1,1]){
  for(const z of [-54,-5])rod(cabin,edge,[16*s,51,z],[16*s,92,z===-54?-52:-7],1.85);
  box(cabin,black,16*s,70,-36,1.6,40,1.8);
  box(cabin,edge,16*s,61,-29,2,1.9,48);
  box(cabin,steel,17*s,65,-31,2.3,1.1,6);
  rod(cabin,black,[s*16,87,-8],[s*31,89,-3],1);
  box(cabin,edge,s*31,84,-3,6,10,3);
  box(cabin,chrome,s*31,84,-4.6,5,8,.35);
  box(frame,shade,s*27,60,-58,16,7,11);
  box(frame,edge,s*27,59,-64,14,6,1);
  box(frame,lamps.tail,s*26,60,-64.8,8.2,2.9,.9);
  box(frame,lamps.reverse,s*26,57.6,-64.8,6,1.45,.8);
  box(frame,lamps.amber,s*32,60,-64.8,2.7,3,.8);
  for(const x of [11,16])for(const z of [0,-59]){
   cyl(cabin,black,s*x,92,z,2.15,3,'z');
   cyl(cabin,z===0?lamps.front:lamps.work,s*x,92,z===0?1.6:-60.6,1.58,.6,'z');
  }
 }
 // Cab controls and seat
 box(cabin,black,0,56,-35,11,9,13);
 box(cabin,0x495046,0,62,-35,16,4,15);
 box(cabin,0x495046,0,70,-42,16,16,4,-.1);
 box(cabin,edge,0,65,-11,27,9,9);
 for(const s of [-1,1]){
  cyl(cabin,steel,s*3.1,66.8,-15.55,2.28,.54,'z',16);
  cyl(cabin,black,s*3.1,66.8,-15.86,1.95,.24,'z',16);
  for(let i=-3;i<=3;i++)box(cabin,chrome,s*3.1+1.52*Math.sin(i*.65),66.8+1.52*Math.cos(i*.65),-16,.17,.21,.12);
  rod(cabin,yellow,[s*3.1,66.8,-16.15],[s*3.1+.86,67.6,-16.15],.10);
  for(let j=0;j<3;j++)box(cabin,j===0?yellow:green,s*(7+j*1.5),67,-15.62,1,.52,.42);
 }
 box(cabin,black,-12,60,-26,4,9,14);
 rod(cabin,steel,[-12,64,-26],[-12,69,-24],.45);
 cyl(cabin,ochre,-12,69,-24,1.07,2.9);
 rod(cabin,black,[0,64,-10],[0,71,-19],1.3);
 const steering=group(cabin,'volante',0,71,-19);steering.rotation.x=.78;
 put(steering,black,new T.TorusGeometry(5.5,.72,6,18));
 box(steering,black,0,0,0,11,.9,1);
 cyl(steering,steel,0,0,0,1.45,1.5,'z');
 rod(cabin,black,[-12,90,-6],[7,72,-4],.56);
 rod(cabin,black,[10,90,-53],[-8,72,-55],.52);
 cyl(cabin,green,0,98,-26,3.7,2);cyl(cabin,yellow,0,99.5,-26,3,1.6);
 rod(cabin,edge,[-16,94,-46],[-19,99,-46],1);
 cyl(cabin,black,-19,99,-46,2.5,1.7);
 cyl(cabin,lamps.amber,-19,102,-46,2.1,4);
 rod(cabin,black,[15,95,-42],[16,109,-46],.29);
 // Three-point linkage. The tool socket stays between the two lower eyes.
 const lift=group(frame,'braços inferiores',0,26,-58);
 const socket=group(lift,'engate_3p',0,0,-19);
 const upper=group(frame,'terceiro ponto',0,42,-58);
 const links=[],latches=[];
 const towPin=group(frame,'pino de reboque',0,23,-71);
 box(frame,shade,0,35,-60,22,22,7);
 cyl(frame,black,0,28,-64,4.5,4,'z');cyl(frame,steel,0,28,-67,2.4,5,'z',8);
 box(frame,edge,0,20,-66,9,2,13);cyl(frame,chrome,0,22,-71,1.35,6);
 rod(upper,steel,[0,0,0],[0,0,-19],1.2);
 cyl(upper,green,0,0,-8,1.65,9,'z');
 cyl(upper,steel,0,0,-19,1.9,4,'x');
 for(const s of [-1,1]){
  box(frame,green,s*10,37,-62,4,16,5);
  for(let j=0;j<2;j++)cyl(frame,j?0xb63523:steel,s*(4+j*3),39,-65,1.13,3,'z');
  rod(frame,steel,[s*10,44,-63],[s*10,42,-67],1.55);
  box(lift,green,s*10,0,-9,3,3.2,19);
  cyl(lift,green,s*10,0,-19,2.5,3.4,'x');
  cyl(lift,chrome,s*10,0,-19,1.35,4,'x');
  const latch=group(lift,'trava do engate',s*10,1,-20);
  latches.push(latch);
  box(latch,green,0,1.45,0,3,3.1,1.5);
  box(latch,steel,0,3,.75,2.6,1,2.8);
  const link=group(frame,'cilindro hidráulico',s*10,42,-67);
  const piston=group(link,'haste cromada');
  cyl(link,shade,0,4,0,1.65,8);cyl(link,steel,0,7.6,0,1.86,1.1);
  cyl(piston,chrome,0,.5,0,.89,1);
  cyl(lift,steel,s*10,0,-13,1.4,4,'x');
  links.push({link,piston});
 }
 // Batch immutable surfaces by pivot and material, including tread blocks.
 for(const [p,materials] of batches)for(const [m,parts] of materials){
  const mesh=new T.Mesh(mergeGeometries(parts),m);p.add(mesh);meshes.push(mesh);
  for(const g of parts)g.dispose();
 }
 batches.clear();
 function beam(name,y,z,to){
  const light=new T.SpotLight(0xfff4d7,0,7,.57,.54,1.35);
  light.name=name;light.position.set(0,y,z);light.target.position.set(0,0,to);
  frame.add(light,light.target);light.visible=false;return light;
 }
 const headlights=beam('faróis',53,75,250),rear=beam('luz de trabalho',88,-65,-188);
 const state={brake:false,reverse:false,flash:false};
 let t=0,brakeHold=0,angle=.29,attached=false,lastSpeed=0;
 let bounce=0,velocity=0,previousHeight=null;
 const eye=new T.Vector3(0,82,-35);
 function animateHitch(dt,down){
  const target=down?-.48:attached ? .17 : .29;
  if(!dt)angle=target;
  angle+=clamp(target-angle,-dt*1.16,dt*1.16);
  for(const latch of latches){
   const goal=attached?1.22:0;
   if(!dt)latch.rotation.x=goal;
   latch.rotation.x+=clamp(goal-latch.rotation.x,-dt*3,dt*3);
  }
  lift.rotation.x=angle;
  socket.rotation.x=-angle;
  // Parallel links keep the upper pin 16 units above the lower eyes.
  upper.rotation.x=angle;
  const dy=13*Math.sin(angle)-16,dz=9-13*Math.cos(angle);
  for(const {link,piston} of links){
   link.rotation.x=Math.atan2(dz,dy);
   piston.position.y=7;piston.scale.y=Math.hypot(dy,dz)-7;
  }
 }
 function render({x,z,yaw=0,ground=0,pitch=0,roll=0,dt=0,steer=0,speed=0,travel=0,
  occupied=false,braking=false,lights=0,warning=true,down=false,contacts=null,bellyLift=0}){
  dt=clamp(dt,0,.1);
  const unit=UNIT*scale;
  // The rigid rear axle sets the body roll. The front axle tilts about
  // the longitudinal pivot according to the difference between tracks.
  let twist=0;
  if(contacts){
   const [fl,fr,rl,rr]=contacts;
   const rearAngle=clamp(Math.atan2(rr-rl,74*unit),-.45,.45);
   const frontAngle=clamp(Math.atan2(fr-fl,84*unit),-.45,.45);
   twist=clamp(frontAngle-rearAngle,-.21,.21);
   roll=rearAngle;
   pitch=clamp(-Math.atan2(fl+fr-rl-rr,2*BASE*scale),-.48,.48);
   const extra=Math.max(0,Math.abs(fr-fl)/2-Math.abs(Math.tan(roll+twist))*42*unit);
   ground=(fl+fr+rl+rr)*.25+extra+bellyLift;
  }
  root.position.set(x,ground+.027,z);
  root.rotation.set(pitch,yaw,roll,'YXZ');
  axle.rotation.z=twist;
  // Spring and damper at the cab mounts, driven by actual terrain input.
  if(previousHeight===null||!dt||Math.abs(ground-previousHeight)>.32){velocity=bounce=0;}
  else{
   bounce=clamp(bounce-(ground-previousHeight)/unit,-1.4,1.4);
   for(let left=dt;left>0;left-=.01){
    const h=Math.min(.01,left);
    velocity-=(180*bounce+18*velocity)*h;
    bounce+=velocity*h;
   }
  }
  previousHeight=ground;cabin.position.y=bounce;
  steer=clamp(steer,-LOCK,LOCK);
  steering.rotation.z=steer*3.8;
  const curvature=Math.tan(steer)/82;
  for(const w of drive){
   const ratio=1-w.s*(w.front?35:29)*curvature;
   w.hub.rotation.y=w.front?clamp(Math.atan(Math.tan(steer)/ratio),-LOCK,LOCK):0;
   w.wheel.rotation.x+=travel*ratio/(unit*w.r*Math.cos(w.hub.rotation.y));
  }
  animateHitch(dt,down);
  t+=dt;
  brakeHold=occupied&&(braking||Math.abs(lastSpeed)-Math.abs(speed)>.04) ? .3 :Math.max(0,brakeHold-dt);
  lastSpeed=speed;
  state.brake=occupied&&brakeHold>1e-6;
  state.reverse=occupied&&speed<-.035;
  state.flash=occupied&&warning&&t%.82<.36;
  const on=occupied&&lights>0,work=occupied&&lights===2;
  lamps.front.color.setHex(on?0xfffee2:0xaebbb8);
  lamps.tail.color.setHex(state.brake?0xff2011:on?0xc51c12:0x641710);
  lamps.reverse.color.setHex(state.reverse?0xffffff:0x838e8d);
  lamps.work.color.setHex(work?0xfffcd8:0x879390);
  lamps.amber.color.setHex(state.flash?0xffc21a:0x92440b);
  headlights.visible=on;headlights.intensity=on?12:0;
  rear.visible=work||state.reverse;rear.intensity=work?10:state.reverse?5:0;
 }
 return {root,render,axle,cabin,drive,lamps,state,socket,lift,
  eye:out=>cabin.localToWorld(out.copy(eye)),
  towPoint:out=>towPin.getWorldPosition(out),
  setInterior(value){glass.opacity=value ? .045 : .29;},
  // Future implements mount here after aligning their own hitch origin.
  setAttached(value){attached=!!value;},
  dispose(){root.removeFromParent();for(const m of meshes)m.geometry.dispose();
   for(const m of [solid,glass,...Object.values(lamps)])m.dispose();headlights.dispose();rear.dispose();}
 };
}
