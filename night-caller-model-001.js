// Corpo de quem chama de longe: uma malha só, com esqueleto; tronco, cabeça, braços, mãos e pernas em pivôs próprios.
import * as T from 'three';
import {registerAnimal,animalRig,legSolver} from './animals-model-001.js?v=004';
import {palido} from './modelos/palido.js?v=001';
const sin=Math.sin,cos=Math.cos,PI=Math.PI,clamp=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),smooth=t=>{t=clamp(t);return t*t*(3-2*t);};
// O gesto: três puxões, uma pausa encarando, dois mais lentos e largos, outra pausa.
// pull: 0 braço aberto, 1 mão no peito. hand: o mesmo, com a mão atrasada. rest: braço meio abaixado.
const BEATS=[[0,1.05],[0,.95],[0,.95],[1,1.5],[0,1.45],[0,1.45],[1,2.1]],ROUND=BEATS.reduce((n,b)=>n+b[1],0);
const swing=t=>t<0?0:t<.12?0:t<.46?smooth((t-.12)/.34):t<.57?1:1-smooth((t-.57)/.35);
export function beckon(t){
 t=Math.max(0,t)%ROUND;
 for(const [still,long] of BEATS){if(t<long){const k=t/long;return still?{pull:.25*smooth(k*3)*smooth((1-k)*3),hand:0,rest:smooth(k*3.2)*smooth((1-k)*3.2)}:{pull:swing(k),hand:swing(k-.07),rest:0};}t-=long;}
}
export function createCallerRig(material){
 const P=registerAnimal('caller',palido,[.55,.8]),R=animalRig('caller',material,true),B=R.B,c=P.corpo;
 const legs=['E','D'].map((s,i)=>({solve:legSolver(P,B,['coxa'+s,'canela'+s,'pe'+s],false),hock:P['pe'+s],toe:P['dedos'+s],tip:B['dedos'+s],shift:i*.5}));
 let phase=0,stride=0,beat=0;
 // Direção do braço e lado para onde o cotovelo dobra, em relação ao peito.
 const V=()=>new T.Vector3(),y=V(),z=V(),x=V(),M=new T.Matrix4(),Q=new T.Quaternion();
 const basis=(d,f)=>{y.copy(d).normalize().negate();z.copy(f).addScaledVector(y,-f.dot(y)).normalize();x.crossVectors(y,z);return M.makeBasis(x,y,z);};
 const p3=n=>V().fromArray(P[n]),restArm=new T.Quaternion().setFromRotationMatrix(basis(p3('antebracoD').sub(p3('bracoD')),new T.Vector3(0,0,1))).invert();
 const open=new T.Vector3(-.97,.05,.16),shut=new T.Vector3(-.62,-.74,.34),openBend=new T.Vector3(.05,.95,.25),shutBend=new T.Vector3(.92,.30,.62),d=V(),f=V();
 const reach=k=>Q.setFromRotationMatrix(basis(d.lerpVectors(open,shut,k),f.lerpVectors(openBend,shutBend,k))).multiply(restArm);
 return {...R,pose(a,dt,t){
  const ease=r=>1-Math.exp(-dt*r);stride+=(clamp(Math.abs(a.speed)/.6)-stride)*ease(5);
  // Passos longos e duros, quase sem balanço: anda como quem aprendeu olhando.
  const length=1.55;phase=(phase+a.speed*dt/length+1)%1;
  const duty=.56,half=length*duty*.34,still=1-stride,breath=sin(t*.8+a.seed),u=smooth(a.call??0);beat=u>.25?beat+dt:0;
  const g=beckon(beat),sway=u*(1-g.rest)*(g.pull-.5),pitch=.10*stride-.05*sway,lift=-.012*u*g.pull-.020*stride-.006*still+.010*stride*-cos(phase*4*PI);
  B.corpo.rotation.set(pitch,0,.012*still*sin(t*.31+a.seed));B.corpo.position.y=c[1]+lift;
  for(const l of legs){
   const p=(phase+l.shift)%1;let z,y=0,heel=0;
   if(p<duty){const k=p/duty;z=half*(1-2*k);heel=smooth((k-.62)/.38)*.55;}
   else{const k=(p-duty)/(1-duty);z=-half+2*half*smooth(k);y=sin(PI*k)*.060;heel=(1-smooth(k*1.15))*.55+sin(PI*k)*.15;}
   z*=stride;y*=stride;heel*=stride;
   const f=l.toe,vz=l.hock[2]-f[2],vy=l.hock[1]-f[1];
   l.solve(f[2]+z+vz*cos(heel)+vy*sin(heel),f[1]+y+vy*cos(heel)-vz*sin(heel),heel,pitch,lift,c[1],c[2]);l.tip.rotation.x=-heel*(p<duty?1:.5);
  }
  // O tronco vai atrás do braço: abre o ombro ao estender, recua ao puxar.
  B.peito.rotation.set(.05+.010*breath-.26*sway,-.05*stride*sin(phase*2*PI)-.55*sway,.11*sway);
  // A cabeça tomba para o lado devagar, e de vez em quando endireita de uma vez.
  const k=(t*.11+a.seed)%1,tilt=.34*smooth(k*2.2)*(1-smooth((k-.93)*16));
  B.pescoco.rotation.set(-.08-pitch*.5-.14*sway,.32*sway,tilt*.35*still);B.cabeca.rotation.set(-.07-.24*sway,.20*sway,tilt*.65*still);
  // Chama com o braço direito: abre para o lado, puxa o antebraço até o peito e dobra a mão no fim.
  const w=sin(phase*2*PI+PI/2);
  B.bracoE.rotation.set(-.05+.13*stride*-w+.05*u*g.pull,0,.05+.03*stride+.05*u);B.antebracoE.rotation.x=-.06-.06*stride-.10*u*g.pull;B.maoE.rotation.x=-.05+.03*breath;
  B.bracoD.rotation.set(-.05+.13*stride*w,0,-.05-.03*stride);B.antebracoD.rotation.x=-.06-.06*stride;B.maoD.rotation.set(-.05+.03*breath,0,0);
  if(u>.002){
   const arm=u*(1-.72*g.rest);
   B.bracoD.quaternion.slerp(reach(g.pull),arm);
   B.antebracoD.rotation.x+=(-(.22+1.98*g.pull)-B.antebracoD.rotation.x)*arm;
   B.maoD.rotation.x+=(.06-1.20*g.hand-B.maoD.rotation.x)*arm;
  }
 }};
}
// Lua no rosto e na camisa: claro o bastante para se notar de longe, sem acender luz na cena.
function pale(m){
 m.onBeforeCompile=s=>{s.fragmentShader=s.fragmentShader.replace('#include <emissivemap_fragment>',`#include <emissivemap_fragment>
  {float lum=dot(diffuseColor.rgb,vec3(.33));totalEmissiveRadiance+=diffuseColor.rgb*vec3(.80,.92,1.10)*(.035+.24*lum*lum)+vec3(.040,.052,.075)*pow(1.-clamp(abs(dot(normalize(normal),normalize(vViewPosition))),0.,1.),2.);}`);};
 m.customProgramCacheKey=()=>'palido-lua';return m;
}
export function createNightCallerView(scene,{ground}){
 let v=null,time=0;
 return {get view(){return v;},
  update(dt,a){
   time+=dt;if(!a){if(v)v.root.visible=false;return;}
   if(!v){v=createCallerRig(pale(new T.MeshStandardMaterial({vertexColors:true,roughness:.95,metalness:0,flatShading:true})));v.root.name='Pálido';scene.add(v.root);}
   const m=v.mesh.material,f=clamp(a.fade),see=f<1;if(m.transparent!==see){m.transparent=see;m.needsUpdate=true;}m.opacity=f;
   v.root.visible=true;v.root.position.set(a.x,ground(a.x,a.z),a.z);v.root.rotation.y=a.yaw;v.mesh.castShadow=!see;v.pose(a,dt,time);
  }};
}
