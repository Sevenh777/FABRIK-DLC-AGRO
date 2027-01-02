import * as T from 'three';
import {implementParts,shell} from './fabse7-parts-001.js?v=003';

const red=0xa52b25,edge=0xd74332,dark=0x642123,white=0xf1f1e6,steel=0x98a1a4,
 black=0x20242a,rubber=0x303236,gold=0xffab23,pi=Math.PI;
export const AXLE=78,BOOM=125,NOZZLES=Array.from({length:16},(_,i)=>15*i-112.5);
function group(p,name,x=0,y=0,z=0){
 const g=new T.Group();g.name=name;g.position.set(x,y,z);p.add(g);return g;
}
export function buildFertilizer(){
 const root=new T.Group(),trailer=group(root,'Lança articulada'),body=group(trailer,'Chassi'),
  bar=group(body,'Barra de aplicação',0,8,-BOOM),wheels=[];
 root.name='FABSE7 · Adubadora líquida';
 const {add,box,hub,link,mast,finish}=implementParts(root);
 const cylinder=(p,c,x,y,z,r,h,n=12)=>add(p,c,new T.CylinderGeometry(r,r,h,n),x,y,z);
 function hose(p,c,r,points){
  const path=new T.CatmullRomCurve3(points.map(a=>new T.Vector3(...a)));
  add(p,c,new T.TubeGeometry(path,points.length*3,r,6,false));
 }
 mast(red,edge,dark,gold,steel,white);
 box(root,red,0,0,-15,24,4,5);cylinder(root,steel,0,0,-16,2,7);
 trailer.position.z=-16;
 // Body coordinates remain referenced to the lower eyes.
 body.position.z=16;
 box(body,red,0,-1,-30,6,4,28);
 box(body,red,0,0,-78,57,4,75);
 hub(body,black,0,-4.7,-AXLE,3,90);
 for(const s of [-1,1]){
  link(body,red,[0,-1,-20],[s*28,-1,-56],4);
  box(body,red,s*27,1,-78,4,5,79);
  box(body,dark,s*27,3.8,-78,4.3,1,73);
  link(body,red,[s*26,1,-110],[s*9,6,-123],3);
  const w=group(body,'Roda de apoio',s*41,-4.7,-AXLE);wheels.push(w);
  hub(w,black,0,0,0,14,11,20);
  for(let i=0;i<20;i++){
   const a=i*pi/10;
   box(w,rubber,0,14*Math.cos(a),14*Math.sin(a),10.5,1,2.2,a);
  }
  hub(w,white,0,0,0,9.6,11.6,18);hub(w,steel,0,0,0,7.8,12,16);
  hub(w,white,0,0,0,6,12.5,14);hub(w,dark,0,0,0,3,14);
  for(let j=0;j<6;j++)hub(w,black,s*6.5,4.6*Math.sin(j*pi/3),4.6*Math.cos(j*pi/3),.66,1,6);
 }
 // Faceted polyethylene tank with reinforcing ribs and filler cap.
 add(body,white,shell([[4,55,65,7],[9,66,76,8],[19,69,79,8],[21,67,77,8],
  [27,67,77,8],[29,70,80,9],[43,70,80,9],[50,63,73,9],[54,54,64,8]]),0,0,-78);
 cylinder(body,steel,0,54,-61,10,2,20);cylinder(body,black,0,55.4,-61,9,2,20);
 box(body,rubber,0,57,-61,12,1.4,2);
 for(const s of [-1,1]){
  const x=36*s;
  hose(body,black,.75,[[x,34,-50],[x,34,-85],[x,34,-106],[s*30,34,-118],[s*14,34,-119]]);
  for(const z of [-57,-88,-102])box(body,black,x,34,z,2,5,2);
  box(body,gold,x,34,-106,2.1,2,6);
  box(body,black,x,43,-64,1.2,7,15);
  for(let j=0;j<3;j++)box(body,steel,x+s*.74,41+2*j,-64,.45,.65,10-j*2);
  for(let j=0;j<3;j++)add(body,black,new T.TorusGeometry(10+j*1.35,.85,6,18).rotateY(pi/2),x+s*1.8,23,-58);
  box(body,black,x,35,-58,6,3,3);
  box(body,red,s*11,56,-96,3,4,27);
  box(body,red,s*10,7,-121,3,18,3);
  box(bar,steel,s*10,0,2,4,6,5);
 }
 box(body,red,0,57,-96,27,2,20);
 hub(body,black,1,63,-96,5.3,18);hub(body,steel,-10,63,-96,5.8,5);
 hub(body,red,-14,63,-96,3.5,4);cylinder(body,edge,-10,69,-96,2.4,4);
 hose(body,black,1.2,[[9,63,-96],[17,62,-100],[19,54,-111],[18,39,-120],[13,16,-123],[1,12,-125]]);
 hose(body,steel,.86,[[-13,63,-96],[-21,72,-96],[-29,70,-96],[-30,54,-96],[-36,38,-97],[-36,34,-100]]);
 box(bar,red,0,0,0,240,3,3);box(bar,edge,0,1.55,0,239.6,.4,3.3);
 box(bar,black,0,-1.5,-1.5,237,1.2,1.2);
 box(bar,red,0,6,0,2.4,11,2.4);
 for(const s of [-1,1]){
  link(bar,red,[0,11,0],[s*47,1,0],1.7);
  for(const x of [37,79,117])box(bar,steel,s*x,0,0,2,4,4);
  box(bar,edge,119.2*s,3,0,2,6,3.6);
  box(bar,white,s*107,0,-1.6,12,2,.35);
 }
 for(const x of NOZZLES){
  cylinder(bar,black,x,-2.6,-1.5,1.3,3,8);cylinder(bar,gold,x,-4.5,-1.5,1,1.1,8);
 }
 // A single translucent mesh for all fans. Fade towards the ground.
 const pos=[],uv=[],index=[];
 for(const x of NOZZLES)for(let k=0;k<=6;k++){
  const a=k*pi/3,n=pos.length/3;
  pos.push(x+.4*Math.cos(a),-5,-1.5+.4*Math.sin(a),x+9*Math.cos(a),-27,-18+5*Math.sin(a));
  uv.push(k/6,0,k/6,1);if(k)index.push(n-2,n-1,n,n,n-1,n+1);
 }
 const geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(pos,3));
 geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2));geo.setIndex(index);
 const mat=new T.ShaderMaterial({transparent:true,depthWrite:false,side:T.DoubleSide,uniforms:{time:{value:0}},
  vertexShader:'varying vec2 v; void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
  fragmentShader:'varying vec2 v; uniform float time; void main(){float f=.25+.06*sin(25.*v.y-19.*time+sin(44.*v.x));gl_FragColor=vec4(.95,.98,1.,f*(1.-smoothstep(.33,1.,v.y)));}'});
 const mist=new T.Mesh(geo,mat);bar.add(mist);mist.visible=false;
 const dispose=finish(),sample=new T.Vector3();
 function animate(dt,travel,working,height,unit,bend=0,turn=0){
  trailer.rotation.set(0,bend,0,'YXZ');
  const depth=AXLE-16;
  sample.set(0,0,-depth);trailer.localToWorld(sample);
  sample.y=height(sample.x,sample.z);trailer.worldToLocal(sample);
  trailer.rotation.x=T.MathUtils.clamp(Math.atan2(sample.y+19.2,depth),-.35,.35);
  for(const w of wheels)w.rotation.x+=(travel/unit-w.position.x*turn)/14.5;
  const target=working?8:14;
  bar.position.y+=(target-bar.position.y)*(dt?1-Math.exp(-dt*10):1);
  mist.visible=working&&travel>0&&bar.position.y<9;
  mat.uniforms.time.value+=dt;
 }
 return {root,trailer,bar,wheels,mist,animate,dispose(){dispose();geo.dispose();mat.dispose();}};
}
