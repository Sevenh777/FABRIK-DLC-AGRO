import * as T from 'three';
import {VORTEX} from './meca-vortex-001.js?v=001';
// Procedural game art: three articulated amber claws around an animated cyan core.
const metal=new T.MeshStandardMaterial({color:0x34434d,metalness:.65,roughness:.32});
const edge=new T.MeshStandardMaterial({color:0xbdcbd0,metalness:.7,roughness:.32});
const armor=new T.MeshStandardMaterial({color:0xcb9436,roughness:.5,metalness:.35});
const cyan=new T.MeshBasicMaterial({color:0x64efff});
const glow=new T.MeshBasicMaterial({color:0x27bfff,transparent:true,opacity:.25,blending:T.AdditiveBlending,depthWrite:false});
function mesh(root,g,m,x=0,y=0,z=0){const o=new T.Mesh(g,m);o.position.set(x,y,z);root.add(o);return o;}
function cyl(root,ra,rb,len,m,z){const o=mesh(root,new T.CylinderGeometry(ra,rb,len,12),m,0,0,z);o.rotation.x=Math.PI/2;return o;}
function beam(root,a,b,w,m){const p=new T.Vector3(...a),q=new T.Vector3(...b),d=q.clone().sub(p);const o=mesh(root,new T.BoxGeometry(w,w,d.length()),m);o.position.copy(p).lerp(q,.5);o.quaternion.setFromUnitVectors(new T.Vector3(0,0,1),d.normalize());return o;}
export function createVortexClaw(parent){
 const root=new T.Group();root.name='SET7 V-01 · Garra de vórtice';parent.add(root);root.position.set(0,-.16,.03);root.visible=false;
 cyl(root,.28,.29,.32,metal,.06);cyl(root,.40,.31,.19,edge,.28);cyl(root,.35,.35,.09,metal,.43);
 const rotor=new T.Group();root.add(rotor);rotor.position.z=.46;
 const prongs=[];
 for(let i=0;i<3;i++){
  const pivot=new T.Group();rotor.add(pivot);pivot.rotation.z=i*2*Math.PI/3;prongs.push(pivot);
  beam(pivot,[.21,0,0],[.48,0,.20],.17,edge);
  beam(pivot,[.48,0,.20],[.61,0,.67],.22,armor);
  beam(pivot,[.61,0,.67],[.42,0,.98],.16,metal);
  beam(pivot,[.42,0,.98],[.25,0,1.13],.11,edge);
  beam(pivot,[.54,.12,.29],[.60,.12,.60],.045,cyan);
  mesh(pivot,new T.SphereGeometry(.087,8,5),cyan,.25,0,1.13);
 }
 const core=mesh(rotor,new T.IcosahedronGeometry(.23,1),cyan,0,0,.45);
 const aura=mesh(rotor,new T.SphereGeometry(.46,12,8),glow,0,0,.55);
 const mouth=new T.Object3D();root.add(mouth);mouth.position.z=1.63;
 function animate(state){const c=state?.charge??0;rotor.rotation.z=state?.angle??0;core.scale.setScalar(.60+c*.65);aura.visible=c>.02;aura.scale.setScalar(.7+c*.8);for(let i=0;i<3;i++)prongs[i].rotation.z=i*2*Math.PI/3;}
 return {root,mouth,rotor,prongs,animate};
}
// Bounded reusable visual: rotating helical lines plus translucent rings, not thousands of particles.
export function createVortexView(scene){
 const root=new T.Group();root.name='Vórtice V-01 · efeito fictício';root.visible=false;scene.add(root);
 const body=new T.Group();root.add(body);
 const palette=[0xe0ffff,0x69e6ff,0x2b8cff];
 for(let k=0;k<3;k++){
  const points=[];for(let j=0;j<=96;j++){const t=j/96,a=t*Math.PI*6+k*Math.PI*2/3,r=VORTEX.radius*(.18+.82*Math.sin(Math.PI*t*.92));points.push(new T.Vector3(Math.cos(a)*r,Math.sin(a)*r,-4.6*(1-t)));}
  const line=new T.Line(new T.BufferGeometry().setFromPoints(points),new T.LineBasicMaterial({color:palette[k],transparent:true,opacity:.9,blending:T.AdditiveBlending,depthWrite:false}));body.add(line);
 }
 for(let i=0;i<6;i++){
  const ring=mesh(body,new T.TorusGeometry(VORTEX.radius*(.35+i*.13),.062,5,40),new T.MeshBasicMaterial({color:palette[i%3],transparent:true,opacity:.70,blending:T.AdditiveBlending,depthWrite:false}),0,0,-4.1+i*.78);
  ring.rotation.z=i*.7;
 }
 const heart=mesh(body,new T.IcosahedronGeometry(.72,1),cyan,0,0,-.5);heart.scale.z=2.7;
 const shell=mesh(body,new T.SphereGeometry(1.05,16,10),glow,0,0,-.8);shell.scale.set(2.4,2.4,2.3);
 let spin=0;
 return {root,show(p,yaw,y,dt){root.visible=true;root.position.set(p.x,y,p.z);root.rotation.y=yaw;spin+=dt*13;body.rotation.z=spin;heart.scale.set(1+.15*Math.sin(spin),1+.15*Math.sin(spin),2.7);},hide(){root.visible=false;}};
}
