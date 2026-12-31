// SET7 Boreal. Toda a geometria vem do Blender, incluindo sapatas, faróis e engate.
// Coordenadas do desenho em cm. O engate do FABSE7 usa outra unidade local.
import * as T from 'three';
import {parts,colors,rollers,band} from './modelos/boreal.js?v=001';
const U=.01442,K=1/4.65,cm=K*U,TAU=Math.PI*2,clamp=T.MathUtils.clamp;
const palette=colors.map(c=>new T.Color('#'+c));
export const BOREAL_BASE=410*cm;
function geometry(name){
 const [n,raw]=parts[name],data=Uint8Array.from(atob(raw),c=>c.charCodeAt(0));
 const view=new DataView(data.buffer),g=new T.BufferGeometry();
 const xyz=new Float32Array(3*n),rgb=new Float32Array(3*n);
 for(let i=0;i<n;i++){
  // Frente em +Z. Inverter a lateral do desenho preserva as normais e a leitura de SET7.
  xyz[3*i]=-view.getInt16(7*i,true)*K/20;
  xyz[3*i+1]=view.getInt16(7*i+2,true)*K/20;
  xyz[3*i+2]=view.getInt16(7*i+4,true)*K/20;
  palette[data[7*i+6]].toArray(rgb,3*i);
 }
 const index=new Uint16Array((data.length-n*7)/2);
 for(let i=0;i<index.length;i++)index[i]=view.getUint16(n*7+2*i,true);
 g.setAttribute('position',new T.BufferAttribute(xyz,3));
 g.setAttribute('color',new T.BufferAttribute(rgb,3));
 g.setIndex(new T.BufferAttribute(index,1));g.computeVertexNormals();return g;
}

// Percurso tangente aos tambores do arquivo Blender. A distância cresce
// para trás no topo da esteira, portanto o avanço subtrai distância.
function path(drums){
 const arcs=drums.map(([x,y,r],i)=>{
  const [X,Y,R]=drums[(i+1)%drums.length],d=Math.hypot(X-x,Y-y);
  return {x,y,r,angle:Math.atan2(y-Y,X-x)+Math.asin((r-R)/d),straight:Math.sqrt(d*d-(r-R)**2)};
 });
 let length=0;
 for(const [i,a] of arcs.entries()){
  a.start=arcs[(i+arcs.length-1)%arcs.length].angle;
  a.end=length+=((a.angle-a.start+TAU)%TAU)*a.r;
  a.next=length+=a.straight;
 }
 return {length,place(obj,side,distance){
  const d=((distance%length)+length)%length;
  for(const a of arcs)if(d<a.next){
   const h=d-a.end,t=a.angle+Math.min(h,0)/a.r,l=Math.max(0,h);
   const s=Math.sin(t),c=Math.cos(t);
   obj.position.set(side*175*K,(a.y+c*a.r-s*l)*K,(333-a.x-s*a.r-c*l)*K);
   obj.rotation.set(-t,0,0);obj.updateMatrix();return;
  }
 }};
}
const belt=path(band.drums);
export function createBoreal(scene){
 const root=new T.Group();root.scale.setScalar(U);root.name='SET7 Boreal';root.userData.brand='SET7';scene.add(root);
 const solid=new T.MeshStandardMaterial({vertexColors:true,flatShading:true,roughness:.64,metalness:.18});
 const meshes=[],lamps={},dummy=new T.Object3D();
 function part(name,count=0,material=solid){
  const g=geometry(name),m=count?new T.InstancedMesh(g,material,count):new T.Mesh(g,material);
  m.name=name;m.castShadow=m.receiveShadow=material===solid;
  if(count)m.instanceMatrix.setUsage(T.DynamicDrawUsage);
  root.add(m);meshes.push(m);return m;
 }
 part('Hull');part('Bogie');const glass=part('Canopy');
 const lift=part('Lift'),socket=new T.Group();lift.position.set(0,26,-58);socket.position.z=-19;lift.add(socket);
 for(const key of ['LED','Trim','Work','Reverse','Signal','Stop']){
  lamps[key]=new T.MeshBasicMaterial();part(key,0,lamps[key]);
 }
 const pods=[-1,1].map(s=>({s,distance:0}));
 const pads=part('Shoe',2*band.count),wheels=new Map();
 for(const [x,y,r,type] of rollers){
  const name='Roller'+r+'_'+type;
  if(!wheels.has(name))wheels.set(name,{centers:[],radius:r});
  wheels.get(name).centers.push([y*K,(333-x)*K]);
 }
 for(const [key,w] of wheels)w.mesh=part(key,w.centers.length*2);
 function advance(travel,steer){
  const turn=travel*Math.tan(steer)/BOREAL_BASE;
  let j=0;
  for(const pod of pods){
   pod.distance+=travel-turn*pod.s*175*cm;
   for(let i=0;i<band.count;i++){
    belt.place(dummy,pod.s,i*belt.length/band.count-pod.distance/cm);
    pads.setMatrixAt(j++,dummy.matrix);
   }
  }
  pads.instanceMatrix.needsUpdate=true;
  for(const {mesh,centers,radius} of wheels.values()){
   j=0;
   for(const {s,distance} of pods){
    dummy.rotation.set(distance/(radius*cm),s<0?Math.PI:0,0);
    for(const [y,z] of centers){
     dummy.position.set(s*175*K,y,z);dummy.updateMatrix();mesh.setMatrixAt(j++,dummy.matrix);
    }
   }
   mesh.instanceMatrix.needsUpdate=true;
  }
 }
 function beam(z,to){
  const l=new T.SpotLight(0xe1f6ff,0,9,.65,.56,1.6);
  l.position.set(0,61,z);l.target.position.set(0,0,to);root.add(l,l.target);return l;
 }
 const front=beam(51,330),rear=beam(-74,-270);
 let attached=false,time=0,angle=.29,hold=0,previous=0;
 const state={};
 function render({x=0,z=0,yaw=0,pitch=0,roll=0,ground=0,contacts,bellyLift=0,travel=0,steer=0,
  speed=0,dt=0,occupied=false,lights=0,warning=true,braking=false,down=false}={}){
  if(contacts?.length===6){
   const [a,b,c,d,e,f]=contacts;
   pitch=clamp(-Math.atan2(a+d-c-f,2*BOREAL_BASE),-.48,.48);
   roll=clamp(Math.atan2(d+e+f-a-b-c,3*350*cm),-.44,.44);
   ground=(Math.max(b,(a+c)/2)+Math.max(e,(d+f)/2))/2-20*cm*Math.sin(pitch)+bellyLift;
  }
  root.position.set(x,ground,z);root.rotation.set(pitch,yaw,roll,'YXZ');
  if(travel)advance(travel,steer);
  dt=clamp(dt,0,.1);time+=dt;
  const target=down?-.48:attached?.17:.29;
  angle=dt?angle+clamp(target-angle,-1.16*dt,1.16*dt):target;
  lift.rotation.x=angle;socket.rotation.x=-angle;
  hold=occupied&&(braking||Math.abs(previous)-Math.abs(speed)>.04)?.32:Math.max(0,hold-dt);previous=speed;
  state.brake=occupied&&hold>0;state.reverse=occupied&&speed<-.035;state.flash=occupied&&warning&&time%.82<.38;
  const on=occupied&&lights>0,work=occupied&&lights===2;
  lamps.LED.color.setHex(occupied?0xd2f7ff:0x91b0be).multiplyScalar(on?3:1);
  lamps.Trim.color.setHex(occupied?0xffce72:0xc88e3d);
  lamps.Work.color.setHex(work?0xffffff:0xb6d3dc).multiplyScalar(work?4:1);
  lamps.Signal.color.setHex(state.flash?0xffae16:0x92491e);
  lamps.Stop.color.setHex(state.brake?0xff2010:on?0xdd2919:0x862424);
  lamps.Reverse.color.setHex(state.reverse?0xffffff:0x907e6f);
  front.visible=on;front.intensity=on?15:0;rear.visible=work||state.reverse;rear.intensity=work?11:state.reverse?5:0;
 }
 advance(0,0);render();
 return {root,pods,pads,state,lift,socket,lamps,render,
  setAttached(on){attached=on;},setInterior(on){glass.visible=!on;},
  eye:v=>root.localToWorld(v.set(0,59,55)),towPoint:v=>root.localToWorld(v.set(0,22,-72)),
  stats:{batches:meshes.length,triangles:meshes.reduce((n,m)=>n+m.geometry.index.count*(m.count??1)/3,0)},
  dispose(){
   root.removeFromParent();
   for(const m of meshes){m.geometry.dispose();if(m.isInstancedMesh)m.dispose();}
   for(const m of [solid,...Object.values(lamps),front,rear])m.dispose();
  }};
}
