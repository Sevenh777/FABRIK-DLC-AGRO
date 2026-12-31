import * as T from 'three';
import {copyFarmer,farmerClip,makePose} from './fazendeiro-corpo-001.js?v=002';

// Corrida do fazendeiro montada sobre o esqueleto do modelo: o pé apoia, empurra e sai do chão,
// o joelho sobe e os braços vão dobrados, ao contrário das pernas.
// Medidas em unidades do modelo (1,74 de altura). stride: avanço de um ciclo, dois passos.
export const RUNS=Object.freeze({
 trote:{time:.70,stride:2.06,contact:.16,push:-.35,heel:.44,fold:.40,knee:.34,reach:.27,bounce:.030,hip:.80,lean:.13,twist:.10,arm:.52,armBack:-.16,elbow:1.45},
 correr:{time:.58,stride:3.23,contact:.245,push:-.37,heel:.60,fold:.50,knee:.46,reach:.36,bounce:.040,hip:.800,lean:.30,twist:.16,arm:.80,armBack:-.20,elbow:1.62}
});
const FRAMES=28,TAU=Math.PI*2,ANKLE={z:-.115,y:.100},SOLE=.034;
// Tornozelo com a ponta do pé em z e o calcanhar erguido no ângulo dado.
const onBall=(z,pitch)=>({z:z+ANKLE.z*Math.cos(pitch)+ANKLE.y*Math.sin(pitch),y:SOLE-ANKLE.z*Math.sin(pitch)+ANKLE.y*Math.cos(pitch)+.034*Math.sin(pitch),pitch});
const mix=(a,b,k)=>a+(b-a)*k;
// Trajetória de um pé: p=0 no toque, no referencial do corpo.
export function footPath(run,p){
 const end=(run.contact-run.push)/run.stride;
 if(p<=end){const k=p/end;return onBall(run.contact-run.stride*p,1.05*Math.pow(Math.max(0,(k-.35)/.65),1.5));}
 const off=onBall(run.push,1.05),land=onBall(run.contact,0),v=run.stride;
 const keys=[[end,off.z,off.y,1.05],[mix(end,1,.17),off.z-.13,mix(off.y,run.heel,.58),1.5],[mix(end,1,.34),off.z*.80,run.heel,1.6],
  [mix(end,1,.52),-.02,run.fold,1.05],[mix(end,1,.70),run.reach*.80,run.knee,.38],[mix(end,1,.86),run.reach,mix(land.y,run.knee,.52),.02],[1,land.z,land.y,0]];
 let i=0;while(i<keys.length-2&&p>keys[i+1][0])i++;
 const a=keys[i],b=keys[i+1],h=b[0]-a[0],k=(p-a[0])/h;
 // Tangentes: nas pontas o pé acompanha o chão; no meio, a média dos vizinhos.
 const slope=(j,n)=>j===0?(n===1?-v:n===2?1.6:2.5):j===keys.length-1?(n===1?-v*.55:n===2?-.25:0):(keys[j+1][n]-keys[j-1][n])/(keys[j+1][0]-keys[j-1][0]);
 const at=n=>{const k2=k*k,k3=k2*k;return (2*k3-3*k2+1)*a[n]+(k3-2*k2+k)*h*slope(i,n)+(3*k2-2*k3)*b[n]+(k3-k2)*h*slope(i+1,n);};
 return {z:at(1),y:at(2),pitch:at(3)};
}
const made=new WeakMap();
// Montada uma vez por modelo carregado; as cópias do fazendeiro usam a mesma animação.
export function runClip(assets,name){
 let clips=made.get(assets);if(!clips)made.set(assets,clips={});
 return clips[name]??=build(assets,name);
}
function build(assets,name){
 const run=RUNS[name],model=copyFarmer(assets),bone=n=>model.getObjectByName(n),pose=makePose(model),mixer=new T.AnimationMixer(model);
 const still=farmerClip(assets,'parado'),grip=farmerClip(assets,'correr');
 // Pose de partida: parado, com as mãos fechadas da animação original.
 const hands=/^(mao|dedos|pontas|polegar|pega)/,first=mixer.clipAction(new T.AnimationClip('base',still.duration,
  [...still.tracks.filter(k=>!hands.test(k.name)),...grip.tracks.filter(k=>hands.test(k.name))]));
 first.play();mixer.update(0);model.updateMatrixWorld(true);
 const bones=[];model.traverse(o=>{if(o.isBone)bones.push(o);});
 const hips=bone('quadril'),spine=bone('coluna'),chest=bone('peito'),neck=bone('pescoco'),head=bone('cabeca');
 const foot0={},side=['E','D'],q=new T.Quaternion(),e=new T.Euler(),goal=new T.Vector3(),a=new T.Vector3(),b=new T.Vector3(),now=new T.Quaternion();
 const width={};
 for(const s of side){foot0[s]=bone('pe_'+s).getWorldQuaternion(new T.Quaternion());width[s]=bone('pe_'+s).getWorldPosition(a).x*.62;}
 // Os pés parados abrem para fora; correndo, apontam para a frente.
 for(const s of side){bone('pe_'+s).getWorldPosition(a);bone('ponta_pe_'+s).getWorldPosition(b);b.sub(a);foot0[s].premultiply(q.setFromAxisAngle(goal.set(0,1,0),-Math.atan2(b.x,b.z)*.8));}
 const spin=(x,y,z)=>q.setFromEuler(e.set(x,y,z,'YXZ'));
 const aim=(from,to,dir)=>{from.getWorldPosition(a);to.getWorldPosition(b);pose.turn(from,q.setFromUnitVectors(b.sub(a).normalize(),dir.normalize()));};
 const hipY=hips.getWorldPosition(new T.Vector3()).y,times=[],rows=bones.map(()=>[]),place=[];
 for(let i=0;i<=FRAMES;i++){
  pose.undo();model.updateMatrixWorld(true);
  const p=(i%FRAMES)/FRAMES,wave=Math.cos(TAU*(p-.78)),mid=(run.contact-run.push)/run.stride/2;
  pose.shift(hips,goal.set(0,run.hip-hipY-run.bounce*Math.cos(2*TAU*(p-mid)),0));
  pose.turn(hips,spin(run.lean*.35,-run.twist*wave,.045*Math.cos(TAU*(p-mid))));
  pose.turn(spine,spin(run.lean*.40,run.twist*1.15*wave,-.03*Math.cos(TAU*(p-mid))));
  pose.turn(chest,spin(run.lean*.25+.02*Math.cos(2*TAU*(p-mid)),run.twist*1.05*wave,0));
  pose.turn(neck,spin(-run.lean*.45,-run.twist*.6*wave,0));pose.turn(head,spin(-run.lean*.35,-run.twist*.55*wave,0));
  for(const [n,s] of side.entries()){
   const f=footPath(run,(p+n*.5)%1),foot=bone('pe_'+s);
   foot.getWorldQuaternion(now).invert();
   const turn=new T.Quaternion().setFromAxisAngle(goal.set(1,0,0),f.pitch).multiply(foot0[s]).multiply(now);
   pose.step(s,goal.set(width[s],f.y,f.z),turn);
   // Braço do lado: atrás quando a perna do mesmo lado está à frente.
   const w=n?-wave:wave,x=n?-1:1,swing=run.armBack-run.arm*w,flex=run.elbow-.22*w,out=.30-.05*w;
   aim(bone('braco_'+s),bone('antebraco_'+s),goal.set(x*out,-Math.cos(swing),Math.sin(swing)));
   const cross=.10-.24*w;
   aim(bone('antebraco_'+s),bone('mao_'+s),goal.set(-x*cross,-Math.cos(swing+flex),Math.sin(swing+flex)));
  }
  times.push(i/FRAMES*run.time);place.push(...hips.position.toArray());
  for(const [n,o] of bones.entries()){const r=rows[n],c=o.quaternion;const k=r.length;if(k&&r[k-4]*c.x+r[k-3]*c.y+r[k-2]*c.z+r[k-1]*c.w<0)r.push(-c.x,-c.y,-c.z,-c.w);else r.push(c.x,c.y,c.z,c.w);}
 }
 mixer.stopAllAction();
 return new T.AnimationClip(name,run.time,[new T.VectorKeyframeTrack('quadril.position',times,place),...bones.map((o,n)=>new T.QuaternionKeyframeTrack(o.name+'.quaternion',times,rows[n]))]);
}
