import * as T from 'three';
import {implementParts} from './fabse7-parts-001.js?v=001';

// Row coordinates in CAD units, measured from the lower hitch pins.
export const ROWS=[-50,0,50], DROP=54;
const red=0xc82c20,coral=0xf34b2c,wine=0x832118,gold=0xffc514,honey=0xe9990c,
 ivory=0xf5eee0,steel=0x81929e,silver=0xcbd5d9,graphite=0x33383c,black=0x1b2025;
const pi=Math.PI,clamp=T.MathUtils.clamp;
function group(parent,name,x,y,z){
 const g=new T.Group();g.name=name;g.position.set(x,y,z);parent.add(g);return g;
}
// Stacked chamfered sections keep the flat planes of the moulded seed boxes.
function shell(sections){
 const v=[],faces=[];
 for(const [y,w,d,c] of sections){
  const a=w/2,b=d/2;
  for(const [x,z] of [[-a+c,-b],[a-c,-b],[a,-b+c],[a,b-c],[a-c,b],[-a+c,b],[-a,b-c],[-a,-b+c]])v.push(x,y,z);
 }
 const last=(sections.length-1)*8;
 for(let k=0;k<last;k+=8)for(let j=0;j<8;j++){
  const a=k+j,b=k+(j+1)%8;faces.push(a,a+8,b,b,a+8,b+8);
 }
 for(let j=1;j<7;j++)faces.push(0,j,j+1,last,last+j+1,last+j);
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(v,3));
 g.setIndex(faces);const flat=g.toNonIndexed();g.dispose();flat.computeVertexNormals();return flat;
}
export function buildSeeder(){
 const root=new T.Group(),rows=[];
 root.name='FABSE7 · Semeadeira de três linhas';
 const {add,box,hub,link,mast,finish}=implementParts(root);
 mast(red,coral,wine,gold,steel,silver);
 function rod(p,color,a,b,r){
  const start=new T.Vector3(...a),end=new T.Vector3(...b),v=end.clone().sub(start);
  const g=new T.CylinderGeometry(r,r,v.length(),8);
  g.applyQuaternion(new T.Quaternion().setFromUnitVectors(new T.Vector3(0,1,0),v.normalize()));
  add(p,color,g,...start.lerp(end,.5).toArray());
 }
 // Welded frame and saddle brackets.
 for(const z of [-16,-28]){
  box(root,red,0,0,z,144,5,5);box(root,coral,0,2.55,z,144,.24,4.8);
  for(const s of [-1,1])box(root,wine,72*s,0,z,1,5,5);
 }
 for(const x of [-69,-50,-10,10,50,69]){
  box(root,red,x,0,-22,4.8,5,13);
  if(Math.abs(x)===50){
   box(root,red,x,10,-19,4,18,4);
   link(root,wine,[x,1,-28],[x,14,-18],2.6);
   box(root,wine,x,16,-20,7,3,14);
  }
 }
 // Long faceted stainless hopper. Side profiles are in (-z,y).
 const profile=[[-11,35],[-8,38],[9,38],[12,35],[13,30],[11,25],[4,17],[-4,17],[-11,26]];
 function tank(x,width,col){
  const shape=new T.Shape(profile.map(([u,y])=>new T.Vector2(u,y)));
  add(root,col,new T.ExtrudeGeometry(shape,{depth:width,bevelEnabled:false}).rotateY(pi/2),x-width/2,0,-20);
 }
 tank(0,134,silver);
 for(const s of [-1,1]){
  tank(68*s,3.8,red);
  for(const y of [23,34])hub(root,silver,70*s,y,-20,1.05,1.5,6);
  box(root,wine,67*s,.6,-30.8,9,4,1);
  box(root,ivory,67*s,.6,-31.39,8,3,.3);
  box(root,coral,67*s,.6,-31.61,4,3,.18);
  hub(root,red,68*s,12,-22,3.4,6);hub(root,ivory,72*s,12,-22,2,4);
 }
 box(root,steel,0,25.6,-31.2,134,.85,.65);
 box(root,wine,0,37.8,-20,140,1,20);
 add(root,coral,shell([[38,142,23,2],[40,141,22,2],[41,137,17,2]]),0,0,-20);
 for(const s of [-1,1])rod(root,black,[s*6,40,-21],[s*5,45,-21],.95);
 rod(root,black,[-5.4,45,-21],[5.4,45,-21],1.12);
 hub(root,steel,0,12,-22,1.1,137);
 for(const x of ROWS){
  // Flexible chutes from the tank to the front openers.
  box(root,wine,x,15,-22,9,5,9);
  hub(root,graphite,x,12,-22,3.3,8);
  rod(root,ivory,[x,12,-22],[x,2,-20],2.25);
  for(let i=0;i<4;i++)rod(root,steel,[x,5+i*1.4,-21],[x,5.5+i*1.4,-21],2.55);
  for(const s of [-1,1]){
   box(root,wine,x+s*5,0,-29,2,8,8);
   hub(root,silver,x+s*6,0,-30,1.7,1.4,6);
   box(root,steel,x+s*4,2.85,-16,1.1,.8,6);
  }
  const arm=group(root,'Linha '+(rows.length+1),x,0,-30);
  // Coordinates below are relative to this row's transverse pivot.
  box(arm,red,0,0,-9,8,6,21);
  link(arm,red,[0,0,-2],[0,-9,-15],5);
  box(arm,graphite,0,3.6,-17,12,2,12);
  add(arm,ivory,shell([[4,11,9,1.6],[13,27,19,3],[15,27,19,3]]),0,0,-17);
  add(arm,honey,shell([[14,29,21,3],[15.7,29.4,21.4,3]]),0,0,-17);
  add(arm,gold,shell([[15.6,28,20,3],[21,25,17,3],[22,23,16,2]]),0,0,-17);
  add(arm,coral,shell([[22,21,14,2],[23.6,21,14,2],[24.4,19,12,2]]),0,0,-17);
  for(const s of [-1,1])box(arm,wine,6.5*s,21.6,-24.8,2,1.4,1.5);
  // Belt cover, fluted seed meter and delivery boot.
  box(arm,red,0,-1,-18,12,9,11);
  const meter=group(arm,'Dosador',0,-1,-18);
  hub(meter,graphite,0,0,0,5.2,13);hub(meter,steel,0,0,0,4.5,14);
  for(const s of [-1,1]){
   hub(meter,black,s*7.4,0,0,1.6,1);
   for(let j=0;j<6;j++)hub(meter,silver,s*7.25,3.4*Math.cos(j*pi/3),3.4*Math.sin(j*pi/3),.55,.8,6);
  }
  rod(arm,ivory,[0,-3,-20],[0,-15,-24],1.7);
  box(arm,graphite,0,-16,-24,3.6,4.4,3);
  const disc=group(arm,'Discos sulcadores',0,-9.6,-15);
  for(const s of [-1,1]){
   hub(disc,silver,s*3.3,0,0,9.6,1.1,16);hub(disc,steel,s*4,0,0,8.7,1,16);
   hub(disc,graphite,s*4.6,0,0,4.2,1.8);
   hub(disc,silver,s*5.7,0,0,2.2,1.3,6);
   for(let j=0;j<4;j++)hub(disc,steel,s*5.65,3.1*Math.cos(j*pi/2),3.1*Math.sin(j*pi/2),.56,.7,6);
  }
  // Hinged press-wheel fork. The spring and rod share the same end pins.
  const fork=group(arm,'Garfo articulado',0,-2,-24);
  for(const s of [-1,1]){
   link(fork,red,[s*6,0,0],[s*6,-6.7,-25],2.6,3);
   hub(fork,silver,s*6.9,0,0,1.5,2,6);
   link(arm,wine,[s*6,0,-20],[s*6,-2,-24],2.8);
   link(arm,red,[s*7,-2,-24],[s*9,9,-24],2.1);
  }
  box(fork,coral,0,-2,-8,13,2.2,3.5);
  const closer=group(fork,'Discos de fechamento',0,-10.7,-8);
  hub(closer,graphite,0,0,0,1.1,14);
  for(const side of [-1,1]){
   link(fork,steel,[side*5,-2,-8],[side*5,-10.7,-8],1.4);
   hub(closer,steel,side*4,0,0,6.5,.9,14);
   hub(closer,silver,side*4.5,0,0,5.4,.7,14);
   hub(closer,wine,side*5,0,0,2.1,1.5);
  }
  const tire=group(fork,'Roda compactadora',0,-6.7,-25);
  hub(tire,black,0,0,0,10.3,8.5,20);
  for(let j=0;j<18;j++){
   const a=j*pi/9;box(tire,graphite,0,10.35*Math.cos(a),10.35*Math.sin(a),8.4,.55,1.6,a);
  }
  hub(tire,red,0,0,0,8.5,9.2,18);hub(tire,wine,0,0,0,6.6,9.45,16);
  hub(tire,coral,0,0,0,5.6,9.8,16);hub(tire,steel,0,0,0,2.6,15);
  for(const s of [-1,1]){
   hub(tire,silver,s*8,0,0,1.6,2,6);
   for(let j=0;j<5;j++)hub(tire,silver,5*s,4*Math.cos(j*2*pi/5),4*Math.sin(j*2*pi/5),.6,.65,6);
  }
  const shock=group(arm,'Haste e mola',9,9,-24);
  // Unit-length strut along local Y, scaled to the real distance to the axle.
  rod(shock,silver,[0,0,0],[0,1,0],.94);
  for(let j=0;j<8;j++)add(shock,j%2?steel:silver,new T.CylinderGeometry(1.8,1.8,.022,9),0,.04+j*.04,0);
  hub(arm,silver,9,9,-24,1.7,3,6);
  rows.push({x,arm,fork,tire,closer,disc,meter,shock,feed:0});
 }
 const sample=new T.Vector3(),up=new T.Vector3(0,1,0),end=new T.Vector3();
 function floorY(parent,x,z,height){
  sample.set(x,0,z);parent.localToWorld(sample);
  sample.y=height(sample.x,sample.z);
  parent.worldToLocal(sample);
  return sample.y;
 }
 function animate(dt,travel,down,height,unit,turn=0){
  const f=dt?1-Math.exp(-18*dt):1;
  for(const r of rows){
   const {arm,fork,tire,closer,disc,meter,shock}=r;
   // Ground under each opener, then under its own trailing wheel.
   let a=0,b=0;
   if(down){
    a=clamp(Math.atan2(floorY(root,r.x,-45,height)+19.2,15),-.27,.27);
   }
   arm.rotation.x+=(a-arm.rotation.x)*f;
   if(down)b=clamp(Math.atan2(floorY(arm,0,-49,height)+19.2,25),-.42,.42);
   fork.rotation.x+=(b-fork.rotation.x)*f;
   end.copy(tire.position).applyQuaternion(fork.quaternion).add(fork.position);
   end.x=9;end.sub(shock.position);shock.scale.y=end.length();shock.quaternion.setFromUnitVectors(up,end.normalize());
   if(down){
    // Inner and outer rows roll through different distances in a turn.
    const path=travel/unit-r.x*turn;
    closer.rotation.x+=path/6.5;disc.rotation.x+=path/9.6;tire.rotation.x+=path/10.5;
    const dose=Math.min(r.feed,dt*9);meter.rotation.x+=dose;r.feed-=dose;
   }else r.feed=0;
  }
 }
 animate(0,0,false,null,1);
 return {root,rows,animate,dispose:finish()};
}
