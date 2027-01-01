import {set7Identity,set7Badges} from './set7-brand-001.js?v=001';
import * as T from 'three';
import {parts as MODEL,keys as KEYS,colors as COLORS} from './modelos/caminhao-velho.js?v=001';

// Caminhão velho da chegada. Frente +z, origem no chão entre os eixos, medidas em células (1 = 1,86 m).
// Cada peça que se mexe vem do Blender com a origem no próprio pivô.
const RADIUS=.257;
const PIVOT=Object.freeze({DoorL:[-.413,.345,.500],DoorR:[.413,.345,.500],Steering:[-.175,.863,.430],Hood:[0,.800,.560],
 Bumper:[0,.295,1.325],Tailgate:[0,.575,-1.470],Cap:[-.588,RADIUS,.861]});
const WHEELS=[[-.510,.861],[.510,.861],[-.548,-.861],[.548,-.861]];
// Onde o motorista se senta (raiz do corpo) e de onde sai a fumaça.
export const OLD_TRUCK_SEAT=Object.freeze({x:-.175,y:.147,z:.100}),OLD_TRUCK_EXHAUST=Object.freeze({x:-.47,y:.335,z:-1.40});
const decoded=new Map();
function geometry(name,glass){
 const id=name+glass;if(decoded.has(id))return decoded.get(id);
 const [n,raw]=MODEL[name],data=Uint8Array.from(atob(raw),c=>c.charCodeAt(0)),view=new DataView(data.buffer),position=[],color=[],tint=new T.Color(),clear=KEYS.indexOf('glass');
 const paint=COLORS.map(c=>tint.setHex(parseInt(c,16)).toArray());
 for(let i=n*7;i<data.length;i+=6){
  const tri=[0,2,4].map(k=>view.getUint16(i+k,true)*7),key=data[tri[0]+6];
  if((key===clear)!==glass)continue;
  for(const v of tri){for(const k of [0,2,4])position.push(view.getInt16(v+k,true)/16000);color.push(...paint[data[v+6]]);}
 }
 let g=null;
 if(position.length){g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(position,3));g.setAttribute('color',new T.Float32BufferAttribute(color,3));g.computeVertexNormals();}
 decoded.set(id,g);return g;
}
export function createOldTruck(scene){
 const root=new T.Group();root.name='caminhao-velho';set7Identity(root,'truck');scene.add(root);
 // As chapas não têm espessura: os dois lados aparecem quando o capô e a porta se abrem.
 const solid=new T.MeshStandardMaterial({vertexColors:true,roughness:.86,metalness:.04,flatShading:true,side:T.DoubleSide});
 const glass=new T.MeshStandardMaterial({color:0xa9c4c2,roughness:.2,transparent:true,opacity:.30,depthWrite:false,flatShading:true,side:T.DoubleSide});
 function piece(name,parent=root){
  const g=geometry(name,false),clear=geometry(name,true);
  if(g)parent.add(new T.Mesh(g,solid));
  if(clear){const m=new T.Mesh(clear,glass);m.renderOrder=3;parent.add(m);}
  return parent;
 }
 piece('Body');
 const hinge={};
 for(const [name,at] of Object.entries(PIVOT)){const g=new T.Group();g.name=name==='Steering'?'Volante':name;g.position.set(...at);root.add(g);hinge[name]=piece(name,g);}
 hinge.Steering.rotation.x=-.58;
 const wheels=WHEELS.map(([x,z])=>{
  const pivot=new T.Group(),wheel=new T.Group(),front=z>0;pivot.position.set(x,RADIUS,z);pivot.scale.x=Math.sign(x);
  pivot.add(wheel);piece(front?'WheelFront':'WheelRear',wheel);root.add(pivot);return {pivot,wheel,front};
 });
 set7Badges(root,[{x:0,y:.455,z:-1.456,width:.17,height:.064,yaw:Math.PI,plate:false}]);
 const {DoorL:left,Hood:hood,Bumper:bumper,Cap:cap,Steering:steering}=hinge;let roll=0;
 return {root,render(p,travel=0){
  roll+=travel/RADIUS;
  root.position.set(p.x,.027+(p.ground??0),p.z);root.rotation.set(p.pitch??0,p.yaw,p.roll??0,'YXZ');
  for(const {pivot,wheel,front} of wheels){pivot.rotation.y=front?(p.steer??0):0;wheel.rotation.x=roll;}
  steering.rotation.z=-(p.steer??0)*2.6;
 },
 // f: quadro da cena de chegada. Porta do motorista, para-choque, capô e a última calota.
 setBreakdown(f){
  left.rotation.y=f.door*1.2;
  const [,by,bz]=PIVOT.Bumper,b=f.bumper;
  bumper.position.set(0,by-(by-.056)*b,bz+.44*b);bumper.rotation.set(.43*b,0,-.05*b);
  hood.rotation.set(-.26*f.hood,0,.045*f.hood);
  const [cx,cy,cz]=PIVOT.Cap,c=f.cap;
  cap.position.set(cx-.12*c,Math.max(.041,cy+.04*Math.sin(c*Math.PI)-(cy-.040)*c**4),cz+1.58*c);
  cap.rotation.set(.4*c,.28*c,1.48*c,'XYZ');cap.rotateX(12*c);
 }};
}
