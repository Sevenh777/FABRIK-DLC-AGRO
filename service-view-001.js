import * as T from 'three';
import {parts} from './modelos/revisao.js?v=001';
import {nutAngle} from './service-job-001.js?v=001';

// Bancada da revisão, dentro da oficina. O modelo está em metros; o jogo usa células.
const M=1/1.86,HUB=.80,NUTS=.175,FACE=.075,UP=new T.Vector3(0,1,0);
const LOOK={                        // roda, tampa do motor
 utv:[0x6b7074,0x49708c],bike:[0xb9bcbd,0xb02a2c],compact:[0xd9dad5,0xe8702c],medium:[0xf0c229,0x3c8a3f],truck:[0xc9c6b8,0x56755a],tractor:[0xf0c229,0x3c8a3f],
 tracked:[0xefb631,0xefb631],boreal:[0xffb12b,0xffb12b],q4:[0x3b3f42,0xcc2829],raptor:[0x55595c,0x2c3034],brasa:[0x3a3f46,0xd0342c],combine:[0xf0c229,0x3c8a3f]};
const TRACKS=new Set(['tracked','boreal','q4']);
const shapes={};
function shape(name){
 if(shapes[name])return shapes[name];
 const bytes=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0)),raw=new Int16Array(bytes(parts[name].position).buffer),rgb=bytes(parts[name].color);
 const pos=new Float32Array(raw.length),col=new Float32Array(rgb.length),t=new T.Color();
 for(let i=0;i<raw.length;i++)pos[i]=raw[i]/3000;
 for(let i=0;i<rgb.length;i+=3)t.setRGB(rgb[i]/255,rgb[i+1]/255,rgb[i+2]/255,T.SRGBColorSpace).toArray(col,i);
 const g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(pos,3));g.setAttribute('color',new T.BufferAttribute(col,3));g.computeVertexNormals();g.computeBoundingSphere();
 return shapes[name]=g;
}
// spot: {x,y,z,yaw} no chão da oficina.
export function buildService(scene,spot){
 const root=new T.Group(),oil=new T.Group(),wheel=new T.Group(),disc=new T.Group();root.name='Revisão na oficina';
 root.position.set(spot.x,spot.y,spot.z);root.rotation.y=spot.yaw;root.visible=false;root.add(oil,wheel);scene.add(root);
 const paint=(extra={})=>new T.MeshStandardMaterial({vertexColors:true,roughness:.72,metalness:.04,...extra}),plain=paint();
 const put=(name,to,mat=plain)=>{const m=new T.Mesh(shape(name),mat);m.name=name;m.position.fromArray(parts[name].pivot);m.castShadow=m.receiveShadow=true;to.add(m);return m;};
 // A oficina é coberta: a bancada recebe um pouco mais de claridade, sem luz extra na cena.
 const lit=paint();lit.color.setScalar(1.5);const P={};for(const n of ['Engine','Tray','Bench'])put(n,oil,lit);P.hole=put('Hole',oil,paint());
 const fluid=()=>new T.MeshStandardMaterial({vertexColors:true,roughness:.25,emissive:0x000000});
 P.cover=put('Cover',oil,paint());P.cap=put('Cap',oil,paint());P.plug=put('Plug',oil,paint());P.jug=put('Jug',oil,paint());P.used=put('Used',oil,fluid());P.level=put('Level',oil,fluid());P.level.castShadow=false;
 P.used.material.color.set(0x24170d);
 const streamGeo=new T.CylinderGeometry(1,1,1,10).translate(0,-.5,0),stream=color=>{const m=new T.Mesh(streamGeo,new T.MeshStandardMaterial({color,roughness:.25}));m.visible=false;oil.add(m);return m;};
 P.drain=stream(0x24170d);P.pour=stream(0xe0a02a);
 put('WheelStand',wheel,lit);disc.position.set(0,HUB*M,0);wheel.add(disc);
 for(const n of ['Tyre','Sprocket','Rim']){P[n]=put(n,disc,n==='Rim'?paint():plain);P[n].position.set(0,0,0);}
 P.wrench=put('Wrench',wheel,plain);
 const home={cap:P.cap.position.clone(),plug:P.plug.position.clone(),jug:P.jug.position.clone()},studs=[],nuts=[];
 const fill=new T.Vector3(.25*M,1.07*M,-.02*M),v=new T.Vector3(),w=new T.Vector3(),gold=new T.Color(0xffc23d),green=new T.Color(0x77cf62),steel=new T.Color(0xc9ced0);
 let job=null,t=0,knock={x:0,y:0,k:0},size=1,rest=new T.Vector3(.50*M,.03*M,.30*M);
 const glow=(m,on)=>m.material.emissive.copy(gold).multiplyScalar(on?.16+.14*Math.sin(t*4):0);
 return {
  root,parts:P,get job(){return job;},
  show(next,kind){
   job=next;root.visible=true;oil.visible=job.kind==='oil';wheel.visible=!oil.visible;const [rim,cover]=LOOK[kind]??LOOK.medium;
   P.Rim.material.color.set(rim).multiplyScalar(1.5);P.cover.material.color.set(cover).multiplyScalar(1.35);P.Sprocket.visible=TRACKS.has(kind);P.Tyre.visible=!P.Sprocket.visible;
   for(const m of [...studs,...nuts]){m.removeFromParent();if(nuts.includes(m))m.material.dispose();}studs.length=nuts.length=0;
   if(job.kind==='wheel'){
    size=job.n>6?1.05:1.25;
    for(let i=0;i<job.n;i++){
     const a=nutAngle(i,job.n),x=Math.cos(a)*NUTS*M,y=Math.sin(a)*NUTS*M,s=put('Stud',disc),n=put('Nut',disc,paint({metalness:.2,roughness:.5}));
     s.position.set(x,y,(FACE-.01)*M);n.position.set(x,y,FACE*M);s.scale.setScalar(size);n.scale.setScalar(size);studs.push(s);nuts.push(n);
    }
    P.wrench.scale.setScalar(size);P.wrench.position.copy(rest);P.wrench.rotation.set(-Math.PI/2,0,.4);disc.rotation.set(0,0,0);knock.k=0;
   }else{P.cap.position.copy(home.cap);P.plug.position.copy(home.plug);P.jug.position.copy(home.jug);P.jug.rotation.z=0;}
  },
  hide(){root.visible=false;job=null;},
  crooked(i){const a=nutAngle(i,job.n);knock={x:Math.cos(a),y:Math.sin(a),k:1};},
  // Peça que o jogador tocou: a mais próxima do dedo, com folga para celular.
  pick(pointer,camera,W,H){
   if(!job)return null;let best=null,score=Math.max(44,Math.min(W,H)*.13);
   for(const id of [...job.targets,...(job.kind==='oil'?['hole']:[])]){this.point(id,v).project(camera);const d=Math.hypot((v.x-pointer.x)*W/2,(v.y-pointer.y)*H/2);if(d<score){score=d;best=id==='hole'?'plug':id;}}
   return best;
  },
  point(id,out){root.updateWorldMatrix(true,true);return (typeof id==='number'?nuts[id]:id==='plug'?P.plug:id==='hole'?P.hole:P.jug).getWorldPosition(out);},
  // Câmera de frente, levemente de lado e de cima, cabendo na parte livre da tela.
  frame(camera,{u0=0,u1=1,v0=0,v1=1}={}){
   const on=oil.visible,c=on?{x:.14,y:.74,z:.05,w:1.56,h:1.62}:{x:0,y:HUB,z:.1,w:1.12,h:1.12},th=Math.tan(camera.fov*Math.PI/360),tw=th*camera.aspect;
   const d=Math.max(c.w/(2*tw*(u1-u0)),c.h/(2*th*(v1-v0)))*M,dir=v.set(on?.10:.16,on?.22:.12,1).normalize().applyAxisAngle(UP,spot.yaw).clone(),right=w.crossVectors(UP,dir).normalize().clone(),up=new T.Vector3().crossVectors(dir,right);
   const mid=new T.Vector3(c.x*M,c.y*M,c.z*M).applyAxisAngle(UP,spot.yaw).add(root.position).addScaledVector(right,-(u0+u1-1)*tw*d).addScaledVector(up,(v0+v1-1)*th*d);
   return {position:mid.clone().addScaledVector(dir,d),target:mid};
  },
  update(dt,focus=null){
   if(!job)return;t+=dt;const q=1-Math.exp(-dt*9);
   if(job.kind==='oil'){
    const wantPlug=!job.done&&(job.open?!(job.old&&job.level>.01):job.old||job.level>.84),wantJug=!job.done&&!job.open&&!job.old&&job.level<=.84;
    P.level.scale.y=Math.max(.001,job.level);P.level.material.color.set(job.old?0x3a2412:0xe0a02a);P.used.position.y=(.016+.075*job.used)*M;P.used.scale.setScalar(.99+.24*job.used);P.used.visible=job.used>.01;
    P.plug.position.lerp(job.open?v.set(.545*M,.068*M,.165*M):home.plug,q);P.plug.rotation.z+=job.open?dt*3*(1-q)*(P.plug.position.y>.1*M):0;
    const off=!job.done&&!job.old;P.cap.position.lerp(off?v.set(-.12*M,1.055*M,-.02*M):home.cap,q);
    P.jug.position.lerp(job.pouring?v.set(.427*M,1.26*M,-.02*M):home.jug,q);P.jug.rotation.z+=((job.pouring?1.75:0)-P.jug.rotation.z)*q;
    const flow=job.open&&job.level>0;P.drain.visible=flow||job.leaking;if(P.drain.visible){const top=.405*M,end=(.02+.075*job.used)*M;P.drain.position.set(.05*M,top,.165*M);P.drain.scale.set(.011*M,top-end,.011*M);P.drain.material.color.set(job.old?0x24170d:0xe0a02a);}
    P.pour.visible=job.pouring&&P.jug.rotation.z>1.5;if(P.pour.visible){P.pour.position.set(.25*M,1.175*M,-.02*M);P.pour.scale.set(.010*M,.12*M,.010*M);}
    glow(P.plug,wantPlug);glow(P.hole,wantPlug&&job.open);glow(P.jug,wantJug);
   }else{
    knock.k=Math.max(0,knock.k-dt*1.5);const p=job.pull(),s=.06,k=.28*Math.sin(Math.min(1,knock.k)*Math.PI);
    disc.rotation.x+=(-p.y*s-knock.y*k-disc.rotation.x)*q;disc.rotation.y+=(p.x*s+knock.x*k-disc.rotation.y)*q;
    const tightened=job.tight.filter(Boolean).length/job.n;disc.position.z+=((1-tightened)*.022*M-disc.position.z)*q;
    nuts.forEach((n,i)=>{
     const u=job.tight[i]?1:job.torque[i],on=i===job.at;n.position.z=(FACE+.030*(1-Math.min(1,u*1.25)))*M;n.rotation.z=-u*4;
     n.material.color.copy(job.tight[i]?green:steel);n.material.emissive.copy(gold).multiplyScalar(job.tight[i]?0:on?.45:i===focus?.5:.14+.10*Math.sin(t*4));
    });
    if(job.at>=0){
     const n=nuts[job.at],a=nutAngle(job.at,job.n);disc.updateMatrix();v.copy(n.position).applyMatrix4(disc.matrix);P.wrench.position.lerp(v,Math.min(1,q*2.4));
     P.wrench.rotation.set(0,0,a+.75-job.torque[job.at]*1.5);
    }else{P.wrench.position.lerp(rest,q*.6);P.wrench.rotation.x+=(-Math.PI/2-P.wrench.rotation.x)*q*.6;}
   }
  }
 };
}
