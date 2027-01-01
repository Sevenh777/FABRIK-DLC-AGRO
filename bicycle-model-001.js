import * as T from 'three';
import {BICYCLE as K} from './bicycle-001.js?v=001';
import {parts as MODEL,colors as COLORS} from './modelos/bicicleta.js?v=001';
import {copyFarmer,farmerClip,makePose} from './fazendeiro-corpo-001.js?v=002';
import {armsOf} from './fazendeiro-moto-001.js?v=004';
import {loadFarmer,FARMER_SCALE} from './fazendeiro-animado-001.js?v=010';
import {mountFarmer} from './trail-bike-model-001.js?v=013';

const GRIP=Object.freeze([.172,.607,.078]); // palma na manopla, na posição reta do guidão
const decoded=new Map();
// Uma geometria por peça móvel, com a cor de cada vértice.
function geometry(name){
 if(!decoded.has(name)){
  const [n,raw]=MODEL[name],data=Uint8Array.from(atob(raw),c=>c.charCodeAt(0)),view=new DataView(data.buffer);
  const tones=COLORS.map(c=>new T.Color('#'+c)),pos=new Float32Array(n*3),col=new Float32Array(n*3),index=new Uint16Array((data.length-n*7)/2);
  for(let i=0;i<n;i++){for(let k=0;k<3;k++)pos[i*3+k]=view.getInt16(i*7+k*2,true)/16000;tones[data[i*7+6]].toArray(col,i*3);}
  for(let i=0;i<index.length;i++)index[i]=view.getUint16(n*7+i*2,true);
  const g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(pos,3));g.setAttribute('color',new T.BufferAttribute(col,3));g.setIndex(new T.BufferAttribute(index,1));g.computeVertexNormals();
  decoded.set(name,g);
 }
 return decoded.get(name);
}

export function createBicycle(scene){
 const root=new T.Group();root.name='Bicicleta velha';scene.add(root);
 const material=new T.MeshStandardMaterial({vertexColors:true,roughness:.74,metalness:.10,flatShading:true});
 const part=(name,label,parent=root,at=[0,0,0])=>{const m=new T.Mesh(geometry(name),material);m.name=label;m.castShadow=m.receiveShadow=true;m.position.set(...at);parent.add(m);return m;};
 part('Frame','Quadro');
 const rear=part('RearWheel','Roda traseira',root,[0,K.wheel,-K.axle]);
 // O eixo da direção é inclinado; o guidão gira em torno dele.
 const head=new T.Group();head.name='Caixa de direção';head.position.set(...K.steer);head.rotation.x=K.tilt;root.add(head);
 const bars=new T.Group();bars.name='Guidão, garfo e cesta';head.add(bars);part('Steering','Guidão, garfo e cesta',bars);
 const local=p=>new T.Vector3(...p).sub(head.position).applyAxisAngle(new T.Vector3(1,0,0),-K.tilt);
 const hub=new T.Group();hub.rotation.x=-K.tilt;hub.position.copy(local([0,K.wheel,K.axle]));bars.add(hub);
 const front=part('FrontWheel','Roda dianteira',hub);
 const cranks=part('Cranks','Pedivela',root,K.bottom);
 const pedals=[1,-1].map(s=>{const p=part('Pedal',s>0?'Pedal esquerdo':'Pedal direito',cranks,[s*.048,s*K.crank,0]);p.scale.x=s;return p;});
 const stand=part('Stand','Descanso',root,[.02,.1554,-.136]);
 const grips=[1,-1].map(s=>local([s*GRIP[0],GRIP[1],GRIP[2]]));
 const pedalAt=(s,angle,out)=>out.set(s*.080,K.bottom[1]+s*K.crank*Math.cos(angle),K.bottom[2]+s*K.crank*Math.sin(angle));

 let rider=null,animated=false,occupied=false,inside=false,spin=0,angle=.9,stop=1;
 function requestRider(){
  if(animated)return;
  loadFarmer().then(assets=>{
   if(animated)return;animated=true;rider?.body.removeFromParent();rider=createCyclist(assets);
   if(occupied){root.add(rider.body);rider.pose();}rider.show(occupied,inside);
  }).catch(()=>{});
 }
 // Reserva: o fazendeiro de peças, se o modelo novo não carregar.
 const spare=()=>mountFarmer({get rotation(){return bars.rotation;},get quaternion(){return none;},position:origin},{scale:.00616,name:'Ciclista de peças',y:K.saddle[1]+.05,z:K.saddle[2]+.01,lean:.20,
  grip:(s,out)=>root.worldToLocal(bars.localToWorld(out.copy(grips[s>0?0:1]))),foot:(s,out)=>{pedalAt(s,angle,out);out.y+=.066;return out;}});
 const none=new T.Quaternion(),origin=new T.Vector3();

 function createCyclist(assets){
  const body=new T.Group(),model=copyFarmer(assets);body.name='Fazendeiro animado';body.scale.setScalar(FARMER_SCALE);body.add(model);
  const whole=[];model.traverse(o=>{if(o.isMesh)whole.push(o);});
  const arms=whole.filter(o=>o.isSkinnedMesh).map(armsOf).filter(Boolean);
  const bone=n=>model.getObjectByName(n),mixer=new T.AnimationMixer(model),adjust=makePose(model);
  const V=()=>new T.Vector3(),Q=()=>new T.Quaternion(),q=Q(),frame=Q(),twist=Q(),want=Q(),now=Q(),side=V(),up=V(),a=V(),b=V(),ankle=V(),ball=V();
  // Pé em repouso: orientação e distância da planta ao tornozelo, para apoiar a sola no pedal.
  const stand=mixer.clipAction(farmerClip(assets,'parado'));stand.play();mixer.update(0);body.updateMatrixWorld(true);
  const feet=['E','D'].map((n,i)=>{
   const foot=bone('pe_'+n),toe=bone('ponta_pe_'+n),turn=foot.getWorldQuaternion(Q()),sole=toe.getWorldPosition(V()).sub(foot.getWorldPosition(V()));
   sole.y=-foot.getWorldPosition(V()).y;return {n,s:i?-1:1,foot,turn,sole:sole.multiplyScalar(.96)};
  });
  stand.stop();const action=mixer.clipAction(farmerClip(assets,'pilotar'));action.play();
  const [hips,spine,chest,neck,headBone]=['quadril','coluna','peito','pescoco','cabeca'].map(bone),armBones=[['E',0],['D',1]];
  const about=(axis,n)=>q.setFromAxisAngle(axis,n);
  function pose(){
   const steer=bars.rotation.y;
   adjust.undo();action.time=performance.now()*.001%action.getClip().duration;mixer.update(0);body.updateWorldMatrix(true,true);
   root.getWorldQuaternion(frame);side.set(1,0,0).applyQuaternion(frame);up.set(0,1,0).applyQuaternion(frame);
   // Parado, ele desce para a frente do selim e apoia o pé esquerdo no chão.
   const sway=Math.sin(angle)*.006*(1-stop);
   a.set(sway-.01*stop,K.saddle[1]+.046-.070*stop,K.saddle[2]+.012+.075*stop);root.localToWorld(a);
   adjust.shift(hips,a.sub(hips.getWorldPosition(b)));
   // A animação da moto vem curvada; na bicicleta o tronco fica quase reto.
   a.copy(headBone.getWorldPosition(a)).sub(hips.getWorldPosition(b)).applyQuaternion(now.copy(frame).invert());
   const bent=Math.atan2(a.z,a.y);adjust.turn(spine,about(side,.20+.03*Math.cos(angle*2)*(1-stop)-bent));
   adjust.turn(spine,about(up,steer*.22));adjust.turn(chest,about(up,steer*.22));
   // Cabeça olha para a frente.
   a.set(0,0,1).applyQuaternion(headBone.getWorldQuaternion(now).multiply(lookFix));const level=Math.asin(Math.max(-1,Math.min(1,a.dot(up))));
   adjust.turn(headBone,about(side,level));
   if(inside)for(const [n,i] of armBones)adjust.shift(bone('braco_'+n),a.set(i?-.03:.03,-.11,-.05).applyQuaternion(frame));
   for(const f of feet){
    const ground=f.s>0?stop:0,tip=(.15-.19*f.s*Math.cos(angle))*(1-ground)+.10*ground;
    pedalAt(f.s,angle,ball);ball.y+=.006;a.set(.155,.004,-.09);if(ground)ball.lerp(a,ground);
    about(a.set(1,0,0),tip);want.copy(q);
    ankle.copy(f.sole).applyQuaternion(want);ankle.x*=.4;ankle.subVectors(ball,ankle);root.localToWorld(ankle);
    want.premultiply(frame).multiply(f.turn);
    adjust.step(f.n,ankle,twist.copy(want).multiply(f.foot.getWorldQuaternion(now).invert()));
   }
   bars.updateWorldMatrix(true,false);about(up,steer);twist.copy(q);
   for(const [n,i] of armBones)adjust.reach(n,bars.localToWorld(a.copy(grips[i])),twist);
  }
  // Direção do olhar no osso da cabeça, medida na pose de repouso.
  const lookFix=(()=>{mixer.stopAllAction();stand.play();mixer.update(0);body.updateMatrixWorld(true);const out=headBone.getWorldQuaternion(Q()).invert();stand.stop();action.play();return out;})();
  return {body,pose,show(on,first){for(const o of whole)o.visible=on&&!first;for(const o of arms)o.visible=on&&first;}};
 }

 const eye=new T.Vector3();
 return {root,rear,front,bars,cranks,pedals,stand,
  eye:out=>root.localToWorld(out.copy(eye.set(0,.925-.085*stop,-.06+.10*stop))),
  gripPoint:(s,out)=>bars.localToWorld(out.copy(grips[s>0?0:1])),
  pedalPoint:(s,out)=>root.localToWorld(pedalAt(s,angle,out)),
  setOccupied(on){
   occupied=on;stand.rotation.x=on?-1.45:0;stop=1;
   if(on){rider??=spare();root.add(rider.body);rider.pose(0);requestRider();}else rider?.body.removeFromParent();
   rider?.show(on,inside);
  },
  setInterior(on){inside=on;rider?.show(occupied,on);},
  render(p,travel=0,lean=0,dt=0){
   const moving=T.MathUtils.smoothstep(Math.abs(p.speed??0),.12,.95),rest=occupied?1-moving:0;
   stop+=(rest-stop)*(dt?1-Math.exp(-dt*9):1);
   angle=p.crank??angle;
   spin=(spin+travel/K.wheel)%(Math.PI*2);rear.rotation.x=front.rotation.x=spin;
   root.position.set(p.x,(p.ground??0)+.004,p.z);
   root.rotation.set(p.pitch??0,p.yaw,(occupied?lean-.10*stop:-.070)+(p.roll??0)*.2,'YXZ');
   bars.rotation.y=occupied?p.steer??0:.16;
   cranks.rotation.x=angle;for(const q of pedals)q.rotation.x=-angle;
   if(occupied)rider.pose(0);
  }
 };
}
