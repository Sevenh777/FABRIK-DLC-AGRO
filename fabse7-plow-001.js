import * as T from 'three';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';
import {createAutoHitch,hitchMatch,AUTO_HITCH_DISTANCE,AUTO_HITCH_ANGLE} from './auto-hitch-001.js?v=002';
import {UNIT} from './medium-fabse7-001.js?v=002';

// CAD coordinates relative to the two lower eyes. +Z faces the tractor.
const HALF=76, TIP=37, DEPTH=19.2, LOW=-.48, HIGH=.17;
const reach=angle=>58+19*Math.cos(angle);
const unit=UNIT*1.03;
const clamp=T.MathUtils.clamp;
export function plowPin(p,angle=HIGH){
 const d=reach(angle)*unit;
 return {x:p.x-d*Math.sin(p.yaw),z:p.z-d*Math.cos(p.yaw),yaw:p.yaw};
}
function world(p,x,z){
 return {x:p.x+unit*(x*Math.cos(p.yaw)+z*Math.sin(p.yaw)),z:p.z+unit*(z*Math.cos(p.yaw)-x*Math.sin(p.yaw))};
}
export function coversPlow(pin,x,z,pad=0){
 if(!pin)return false;
 const a=x-pin.x,b=z-pin.z,c=Math.cos(pin.yaw),s=Math.sin(pin.yaw);
 const u=Math.abs(a*c-b*s),v=-(a*s+b*c);
 return v>=-pad&&v<=52*unit+pad&&u<=(v<13*unit-pad?15:80)*unit+pad;
}
export function footprint(pin,blocked){
 for(const z of [-15,-25,-37,-49])for(let x=-75;x<=75;x+=15){
  const p=world(pin,x,z);
  if(blocked(p.x,p.z))return true;
 }
 return false;
}
export function compatible(p,pin){
 if(!pin)return false;
 const {distance,angle}=hitchMatch(plowPin(p,LOW),pin);
 return distance<=AUTO_HITCH_DISTANCE&&angle<=AUTO_HITCH_ANGLE;
}
export function placement(p,free){
 // Try the exact hitch first. A second pass searches the surrounding yard.
 const base=plowPin(p);
 if(free(base))return base;
 for(let r=2;r<=12;r++)for(let i=0;i<16;i++){
  const a=i*Math.PI/8,q={x:p.x+r*Math.sin(a),z:p.z+r*Math.cos(a),yaw:p.yaw};
  if(free(q))return q;
 }
 return null;
}
function build(){
 const root=new T.Group(),deck=new T.Group(),parts=new Map(),rollers=[];
 root.name='FABSE7 · Arado de sete hastes';deck.name='Quadro basculante';root.add(deck);
 const green=0x347943,light=0x54974a,dark=0x1a432e,iron=0x343f44,rubber=0x202429,
  steel=0x8a9495,bright=0xccd2cb,amber=0xf4b625,red=0xc72723;
 const mat=new T.MeshStandardMaterial({vertexColors:true,roughness:.68,metalness:.18,flatShading:true});
 const up=new T.Vector3(0,1,0),pi=Math.PI;
 function add(p,col,g,x=0,y=0,z=0){
  if(g.index){const tmp=g.toNonIndexed();g.dispose();g=tmp;}
  g.deleteAttribute('uv');g.translate(x,y,z);
  const tint=new T.Color(col),a=new Float32Array(g.attributes.position.count*3);
  for(let i=0;i<a.length;i+=3)tint.toArray(a,i);
  g.setAttribute('color',new T.BufferAttribute(a,3));
  if(!parts.has(p))parts.set(p,[]);
  parts.get(p).push(g);
 }
 function box(p,col,x,y,z,w,h,d,angle=0){
  add(p,col,new T.BoxGeometry(w,h,d).rotateX(angle),x,y,z);
 }
 function hub(p,col,x,y,z,r,l,n=10){
  add(p,col,new T.CylinderGeometry(r,r,l,n).rotateZ(pi/2),x,y,z);
 }
 function link(p,col,a,b,width,depth=width){
  const A=new T.Vector3(...a),B=new T.Vector3(...b),v=B.clone().sub(A);
  const g=new T.BoxGeometry(width,v.length(),depth);
  g.applyQuaternion(new T.Quaternion().setFromUnitVectors(up,v.normalize()));
  add(p,col,g,...A.lerp(B,.5).toArray());
 }
 // Fixed A-frame. Pins are concentric with all three animated joints.
 box(root,dark,0,0,-4,29,4,4);
 hub(root,steel,0,16,0,1.2,9);
 for(const s of [-1,1]){
  const x=10*s;
  hub(root,steel,x,0,0,1.22,10);
  for(const side of [-1,1]){
   box(root,green,x+side*3.7,0,-2,1.35,5,7);
   hub(root,bright,x+side*4.7,0,0,1.65,.72,6);
  }
  link(root,green,[x,0,-4],[3*s,16,0],2.6,3);
  link(root,light,[3*s,16,0],[10*s,2,-14],1.8);
  box(root,green,x,0,-10,3,4,13);
  box(root,green,3*s,16,0,1.5,5,5);
  hub(root,amber,x,0,-14,2.2,5.5);
 }
 // Hinge behind the mast lets gauge wheels follow changes of grade.
 deck.position.z=-14;
 for(const z of [-3,-24]){
  box(deck,green,0,0,z,150,4.8,5);
  box(deck,light,0,2.5,z,150,.38,4.8);
  for(const s of [-1,1])box(deck,dark,75*s,0,z,1.2,4.9,5);
 }
 for(const x of [-65,-32,-10,10,32,65]){
  box(deck,green,x,0,-13,3.3,4,30);
  for(const z of [-3,-24]){
   box(deck,dark,x,2.85,z,5,.48,5);
   for(const s of [-1,1])add(deck,bright,new T.CylinderGeometry(.65,.65,.8,6),x+1.35*s,3.4,z);
  }
 }
 for(const s of [-1,1]){
  link(deck,light,[12*s,2,0],[48*s,2,-24],2,2.6);
  // Reflectors, end plates and adjustable depth wheels.
  box(deck,iron,69*s,4,-27,11,6,1.5);
  for(let k=0;k<4;k++)box(deck,k%2?bright:red,69*s+2.45*k-3.65,4,-27.85,2.45,4.8,.32);
  box(deck,amber,69*s,7.4,-27,7,.8,1.5);
  link(deck,iron,[65*s,1,-18],[74*s,-12,-31],2.5);
  const tire=new T.Group();tire.name='Roda de profundidade';tire.position.set(s*76,-12,-30);
  deck.add(tire);rollers.push({part:tire,r:7.2});
  hub(tire,rubber,0,0,0,7.2,6,18);hub(tire,amber,0,0,0,4.2,6.4,14);hub(tire,iron,0,0,0,1.75,7.4);
  for(let j=0;j<5;j++)hub(tire,bright,s*3.42,2.65*Math.sin(j*2*pi/5),2.65*Math.cos(j*2*pi/5),.42,.55,6);
 }
 // Seven sprung standards, curved shanks and replaceable swept shares.
 const shaft=new T.Group();shaft.name='Discos de corte';shaft.position.set(0,-11,-6);
 deck.add(shaft);rollers.push({part:shaft,r:8.2});
 for(let i=-3;i<=3;i++){
  const x=i*22;
  box(deck,dark,x,.4,-23,6,6,7);
  hub(deck,steel,x,.5,-24,1.55,7.8,8);
  link(deck,iron,[x,0,-24],[x,-9,-29],3,4);
  link(deck,iron,[x,-8,-29],[x,-16,-25],3,4);
  link(deck,steel,[x,-15,-26],[x,-19,-19],4,1.7);
  for(const s of [-1,1]){
   link(deck,steel,[x,-18,-20],[x+s*9,-16,-27],3.2,1.4);
   link(deck,bright,[x,-19,-19],[x+s*9,-17,-26],1.3,1.1);
  }
  link(deck,dark,[x,0,-3],[x,7,-20],1.8);
  for(let j=0;j<7;j++)add(deck,amber,new T.CylinderGeometry(1.66,1.66,.94,8).rotateX(-1.18),x,2.1+j*.55,-8-j*1.36);
  link(deck,iron,[x,7,-20],[x,0,-25],2.25);
  // Dish-shaped coulter with a polished cutting edge.
  link(deck,green,[x-2,0,-3],[x-2,-11,-6],1.6);
  hub(shaft,bright,x,0,0,8.2,.62,16);
  hub(shaft,iron,x,0,0,7.5,1.08,16);
  hub(shaft,steel,x,0,0,2.3,5.2,10);
  hub(shaft,dark,x,0,0,1.1,6,6);
 }
 const meshes=[];
 for(const [p,gs] of parts){
  const mesh=new T.Mesh(mergeGeometries(gs),mat);p.add(mesh);meshes.push(mesh);
  gs.forEach(g=>g.dispose());
 }
 return {root,deck,rollers,dispose(){root.removeFromParent();meshes.forEach(m=>m.geometry.dispose());mat.dispose();}};
}
export function createFabPlow(scene,v,saved,{height,free,valid}){
 const model=build(),{root,deck}=model,tractor=v.visual;
 const known=saved?.tool==='plow';
 const auto=createAutoHitch({armed:true});
 let parked=null,cycle=null,lowered=false,searchTime=0;
 function park(pin){
  parked=pin;scene.add(root);root.scale.setScalar(unit);
  const end=world(pin,0,-TIP),a=world(pin,-70,-TIP),b=world(pin,70,-TIP);
  root.position.set(pin.x,height(pin.x,pin.z)+DEPTH*unit,pin.z);
  root.rotation.set(Math.atan2(height(end.x,end.z)-height(pin.x,pin.z),TIP*unit),pin.yaw,
   Math.atan2(height(b.x,b.z)-height(a.x,a.z),140*unit),'YXZ');
  deck.rotation.x=0;tractor.setAttached(false);v.tool=null;
 }
 function mount(){
  tractor.socket.add(root);root.position.set(0,0,0);root.rotation.set(0,0,0);
  root.scale.setScalar(1);parked=null;v.tool='plow';tractor.setAttached(true);
 }
 if(known){mount();v.down=saved.down===true;}
 else{
  const q=saved?.plow;
  const pin=q&&[q.x,q.z,q.yaw].every(Number.isFinite)&&valid(q)?{x:q.x,z:q.z,yaw:q.yaw}:placement(v.pose,free);
  if(pin)park(pin);else root.visible=false;
  if(parked&&saved?.plowReleased===true)auto.hold('plow');
 }
 function message(){
  if(cycle)return cycle.pick?'Engatando arado…':'Soltando arado…';
  if(v.tool)return v.down?'Arado baixado · avance para arar':'Arado levantado';
  if(!parked)return 'Arado sem vaga · pare em terreno livre';
  if(auto.held('plow'))return 'Arado solto · avance 0,7 célula antes de voltar de ré';
  if(v.down)return 'Levante o engate e alinhe a traseira com o arado';
  if(compatible(v.pose,parked))return 'Arado alinhado · dê ré para engatar automaticamente';
  const pin=plowPin(v.pose),a=parked.x-pin.x,b=parked.z-pin.z;
  const d=Math.hypot(a,b);
  if(d<.23)return 'Alinhe a traseira e dê ré com o engate levantado';
  const angle=Math.atan2(a,b)-v.pose.yaw;
  const side=Math.sin(angle)>.38?'esquerda':Math.sin(angle)<-.38?'direita':'';
  return 'Arado a '+d.toFixed(1)+' células · '+(Math.cos(angle)<0?'atrás':'à frente')+' '+side;
 }
 // Called after each accepted movement substep, including on low-FPS devices.
 function approach(travel,blocked=false){
  if(cycle||v.tool||!parked)return false;
  const p=v.pose,pin=plowPin(p,LOW);
  const ready=!v.down&&tractor.lift.rotation.x>=.28&&!blocked;
  return !!auto.update([{id:'plow',pin,socket:parked,ready,attach(){
   if(!free(pin))return false;
   cycle={pick:true,pin,phase:0};return true;
  }}],p.speed??0,travel<0&&p.speed<0,p);
 }
 function release(towing){
  if(cycle)return message();
  if(towing)return 'Solte o cabo de reboque primeiro.';
  if(Math.abs(v.pose.speed??0)>.005)return 'Pare o trator para operar o engate.';
  if(v.down||tractor.lift.rotation.x<HIGH-.01)return 'Levante o engate e aguarde o fim do movimento.';
  const pin=plowPin(v.pose,LOW);
  if(!v.tool)return message();
  if(!free(pin))return 'Sem espaço livre atrás do trator.';
  cycle={pick:false,pin,phase:0};return message();
 }
 function step(dt){
  if(!cycle)return false;
  cycle.phase+=dt;
  if(cycle.phase>=.75&&!cycle.switched){
   cycle.switched=true;
   if(cycle.pick)mount();else{park(cycle.pin);auto.hold('plow');}
  }
  if(cycle.phase<1.86)return false;
  cycle=null;return true;
 }
 const h=new T.Vector3();
 function update(dt,travel){
  lowered=false;
  if(!v.tool){
   if(!parked&&!cycle&&Math.abs(v.pose.speed??0)<.005&&(searchTime-=dt)<=0){
    searchTime=.5;
    const pin=plowPin(v.pose);
    if(free(pin)){park(pin);root.visible=true;}
   }
   return;
  }
  const a=tractor.lift.rotation.x;
  lowered=!cycle&&v.down&&a<=LOW+.015;
  let target=0;
  if(lowered){
   deck.localToWorld(h.set(0,0,0));
   const end=world(plowPin(v.pose,LOW),0,-TIP);
   target=clamp(Math.atan2(height(end.x,end.z)+DEPTH*unit-h.y,(TIP-14)*unit)-tractor.root.rotation.x,-.3,.3);
  }
  deck.rotation.x+=(target-deck.rotation.x)*(dt?1-Math.exp(-dt*16):1);
  if(lowered)for(const {part,r} of model.rollers)part.rotation.x+=travel/(unit*r);
 }
 return {root,deck,approach,release,driveInput:auto.driveInput,message,step,update,dispose:model.dispose,
  get busy(){return !!cycle;},get working(){return lowered&&v.down&&!cycle;},
  get lower(){return cycle?cycle.phase<1.19:v.down;},
  get parked(){return parked;},
  get cut(){return {offset:-(reach(LOW)+TIP)*unit,halfWidth:HALF*unit};},
  snapshot(){return {plow:parked?{...parked}:null,...(parked&&auto.held('plow')?{plowReleased:true}:{}),down:!!v.tool&&v.down};},
  contains(x,z,pad=0){return coversPlow(parked??(v.tool?plowPin(v.pose,tractor.lift.rotation.x):null),x,z,pad);}
 };
}
