import {criarFazendeiro} from './fazendeiro.js?v=002';
import * as T from 'three';
import {arrivalFrame,arrivalCamera,localPoint,doorstep,ARRIVAL_EXIT,ARRIVAL_SECONDS,CABIN} from './campaign-arrival-001.js?v=005';
import {makeCabinInterior,makeCabinShell} from './cabin-model-001.js?v=002';
import {createOldTruck,OLD_TRUCK_SEAT as SEAT,OLD_TRUCK_EXHAUST as PIPE} from './old-truck-001.js?v=001';

function grain(kind){
 const w=128,h=64,pixels=new Uint8Array(w*h*4);
 for(let y=0;y<h;y++)for(let x=0;x<w;x++){
  const v=Math.sin(x*12.9898+y*78.233)*43758.5453,noise=v-Math.floor(v);
  const stripes=kind==='cloth'?((x%4===0||y%4===0)?-13:0):
   13*Math.sin(y*1.9+Math.sin(x*.065)*2)+8*Math.sin(y*.63+Math.sin(x*.032)*4);
  const knot=kind==='wood'?30*Math.exp(-((x-36)**2/190+(y-33)**2/16)):0;
  const n=Math.max(100,Math.min(255,218+stripes+18*(noise-.5)-knot)),i=(y*w+x)*4;
  pixels[i]=pixels[i+1]=pixels[i+2]=n;pixels[i+3]=255;
 }
 const t=new T.DataTexture(pixels,w,h,T.RGBAFormat);t.colorSpace=T.SRGBColorSpace;t.wrapS=t.wrapT=T.RepeatWrapping;t.magFilter=T.LinearFilter;t.minFilter=T.LinearMipmapLinearFilter;t.generateMipmaps=true;t.needsUpdate=true;return t;
}

export function makeCampaignHome(scene,site){
 const root=new T.Group(),inside=new T.Group(),wood=grain('wood'),cloth=grain('cloth');

 // A casca fica na raiz; os móveis mantêm as medidas de sempre, só que sobre o piso elevado.
 root.name='Casa da primeira safra';root.position.set(site.x,.025,site.z);root.rotation.y=site.yaw;scene.add(root);
 inside.name='Interior da cabana';inside.position.y=CABIN.floor-.038;root.add(inside);
 const finish=(o={})=>new T.MeshStandardMaterial({color:0xffffff,vertexColors:true,roughness:.93,...o});
 const surface={wood:finish({map:wood}),cloth:finish({map:cloth}),plain:finish({metalness:.06}),tin:finish({roughness:.72,metalness:.18,side:T.DoubleSide})};
 const room=makeCabinInterior(inside,surface);root.userData.setKit=room.setKit;root.userData.inside=inside;root.userData.grain=wood;
 // De longe não se enxerga o que há dentro: os móveis só são desenhados perto da casa.
 root.userData.setNear=near=>{inside.visible=near;};
 // Cascalho sob o caminhão, preso ao nível do terreno.
 const gravel=new T.Mesh(new T.BoxGeometry(3.6,.024,1.63),new T.MeshStandardMaterial({color:0x8d7c69,roughness:.95}));
 gravel.name='Cascalho';gravel.position.set(-2.65,.002,2.62);root.add(gravel);
 Object.assign(root.userData,makeCabinShell(root,surface));
 root.userData.setNight=(night,indoors)=>{room.setLamp(night);root.userData.setWindows(indoors?0:night);};
 return root;
}
export function makeArrivalScene(scene,site,farmer=criarFazendeiro()){
 const truck=createOldTruck(scene);
 let actor=farmer.root,animated=false;
 scene.add(actor);
 const smooth=(t,a,b)=>T.MathUtils.smoothstep(t,a,b),mix=T.MathUtils.lerp;
 let lastTime=0,lastStep=0,lastTurn=0;
 const wheel=truck.root.getObjectByName('Volante'),axis=new T.Vector3(),turn=new T.Quaternion(),frame=new T.Quaternion(),before=new T.Vector3();
 const rim={D:new T.Vector3(),E:new T.Vector3()};
 // O modelo novo só entra com o motorista ainda sentado; depois disso a cena termina com quem começou.
 function setActor(next){
  if(animated||lastTime>=ARRIVAL_EXIT-.6)return false;
  actor.removeFromParent();actor.visible=false;farmer=next;actor=next.root;animated=true;scene.add(actor);
  farmer.sit(1);farmer.update(0,0,0,false,false);return true;
 }
 function arrive(t,f){
  actor.visible=!f.done;
  if(f.done){actor.rotation.set(0,0,0);if(animated)farmer.sit(0);return;}
  // Sai pela esquerda, contorna a porta aberta e só então olha para trás.
  const exit=smooth(t,ARRIVAL_EXIT-.32,ARRIVAL_EXIT+.61);
  const stand=smooth(t,ARRIVAL_EXIT+.12,ARRIVAL_EXIT+.67);
  const step=smooth(t,ARRIVAL_EXIT+.48,ARRIVAL_EXIT+2.32);
  // O banco fica rente à coluna de trás: ele se adianta um pouco para passar pelo vão da porta.
  const c=Math.cos(f.yaw),s=Math.sin(f.yaw),along=SEAT.z+.07*exit;
  const seatX=f.x+SEAT.x*c+along*s,seatZ=f.z-SEAT.x*s+along*c;
  const x=mix(seatX,doorstep.x,step);
  const z=mix(seatZ+1.29*exit,doorstep.z,step)+.31*Math.sin(step*Math.PI);
  const a=localPoint(site,x,z);
  const dt=Math.min(.11,Math.max(0,t-lastTime));
  const heading=site.yaw+mix(f.yaw,0,exit)+mix(0,1.76,smooth(step,0,.32))+2.31*f.lookBack;
  if(animated){
   before.copy(actor.position);
   actor.position.set(a.x,mix(SEAT.y+.027+f.bob,.014,stand),a.z);
   // Anda o que o corpo realmente avançou; girar para olhar o caminhão pede dois passos curtos.
   const walked=step>0&&dt?Math.hypot(a.x-before.x,a.z-before.z)+Math.abs(f.lookBack-lastTurn)*.35:0;
   farmer.sit(1-smooth(t,ARRIVAL_EXIT-.40,ARRIVAL_EXIT+.30),1-smooth(t,ARRIVAL_EXIT-.04,ARRIVAL_EXIT+.62));
   farmer.update(dt,walked,heading,false,false);
   lastTime=t;lastStep=step;lastTurn=f.lookBack;
   actor.rotation.set(f.rattle*.37,heading,f.rattle,'YXZ');
   const grip=1-smooth(t,ARRIVAL_EXIT-.62,ARRIVAL_EXIT-.25);
   if(grip>0){
    // Mãos às nove e às três: acompanham o aro até certo ponto e deixam o volante correr no resto.
    const spin=T.MathUtils.clamp(wheel.rotation.z,-.7,.7);
    truck.root.updateMatrixWorld(true);wheel.getWorldQuaternion(frame);axis.set(0,0,1).applyQuaternion(frame);turn.setFromAxisAngle(axis,spin);
    for(const [k,s] of [['D',-1],['E',1]]){const q=spin-wheel.rotation.z;wheel.localToWorld(rim[k].set(s*.097*Math.cos(q),s*.097*Math.sin(q),-.012));}
    farmer.hold(rim,turn,grip);
   }
   return;
  }
  const {chest,head,limbs}=farmer.joints;
  const distance=Math.abs(step-lastStep)*2.06+Math.abs(f.lookBack-lastTurn)*.74;
  farmer.update(dt,dt?distance:0,heading,false,false);
  lastTime=t;lastStep=step;lastTurn=f.lookBack;
  actor.position.set(a.x,mix(SEAT.y+.027+f.bob,.014,stand),a.z);
  actor.rotation.set(f.rattle*.37,heading,f.rattle,'YXZ');
  const seated=1-stand,grip=1-smooth(t,ARRIVAL_EXIT-.57,ARRIVAL_EXIT+.02);
  chest.rotation.x+=.19*seated+.27*Math.sin(Math.PI*stand);
  head.rotation.x-=.16*seated;
  head.rotation.y-=.65*Math.sin(exit*Math.PI);
  for(const {s,thigh,leg,foot,arm,hand} of limbs){
   const bent=1-smooth(t,ARRIVAL_EXIT+(s<0?-.04:.23),ARRIVAL_EXIT+(s<0?.53:.76));
   thigh.rotation.x=mix(thigh.rotation.x,-1.49,bent);
   leg.rotation.x=mix(leg.rotation.x,1.29,bent);
   foot.rotation.x=mix(foot.rotation.x,.20,bent);
   arm.rotation.x=mix(arm.rotation.x,-1.37+s*.56*f.steer,grip);
   arm.rotation.z=mix(arm.rotation.z,-s*.08,grip);
   hand.rotation.x=mix(hand.rotation.x,-.69,grip);
  }
 }
 // A tiny fixed pool of faceted puffs. No per-frame creation or particle physics.
 const smokeSlots=12,smoke=new T.InstancedMesh(new T.IcosahedronGeometry(1,0),
  new T.MeshBasicMaterial({color:0x606764,transparent:true,opacity:.34,depthWrite:false}),smokeSlots);
 smoke.name='Fumaça do escapamento';smoke.frustumCulled=false;scene.add(smoke);
 const puff=new T.Object3D(),aim=new T.Vector3();
 let previous=null;
 function exhaust(t){
  let count=0;
  const interval=.32,latest=Math.floor(t/interval);
  for(let j=0;j<smokeSlots;j++){
   const birth=(latest-j)*interval,age=t-birth;
   if(birth<-.9||age>2.68)break; // Start with a little smoke already in the air.
   const e=arrivalFrame(Math.max(0,birth));if(e.motor<.06)continue;
   const c=Math.cos(e.yaw),s=Math.sin(e.yaw);
   const q=localPoint(site,e.x+PIPE.x*c+PIPE.z*s-.12*age,e.z-PIPE.x*s+PIPE.z*c+.17*age);
   const hard=.7+.3*Math.sin((latest-j)*2.24),life=age/2.68;
   const size=(.09+.43*life)*hard*e.motor*(1-life**3);
   puff.position.set(q.x,PIPE.y+.015+age*(.37+.14*hard)+.055*Math.sin(age*3.2),q.z);
   puff.rotation.set(age*.62,age*.25+j*.44,hard*.33);
   puff.scale.set(size*1.35,size*.88,size);puff.updateMatrix();
   smoke.setMatrixAt(count++,puff.matrix);
  }
  smoke.visible=count>0;smoke.count=count;
  if(count)smoke.instanceMatrix.needsUpdate=true;
 }
 return {truck,setActor,render(t,camera){
  const f=arrivalFrame(t),q=localPoint(site,f.x,f.z);
  const travel=previous===null?0:Math.hypot(q.x-previous.x,q.z-previous.z);previous=q;
  truck.render({...q,yaw:site.yaw+f.yaw,roll:f.rattle,pitch:f.rattle*.37,ground:f.bob,steer:f.steer},travel,0);
  truck.setBreakdown(f);
  arrive(t,f);
  exhaust(t);
  if(!camera)return;
  const frame=arrivalCamera(f,camera.aspect);
  const pos=localPoint(site,frame.x,frame.z),look=localPoint(site,frame.lookX,frame.lookZ);
  camera.position.set(pos.x,frame.y,pos.z);
  aim.set(look.x,frame.lookY,look.z);camera.lookAt(aim);
 },park(){this.render(ARRIVAL_SECONDS);},walkStart(){
  return {...localPoint(site,doorstep.x,doorstep.z),yaw:-site.yaw+.255,pitch:-.08};
 }};
}
