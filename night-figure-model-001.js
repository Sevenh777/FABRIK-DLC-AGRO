// Corpo do vulto: uma malha só, com esqueleto; tronco, cabeça, braços e pernas em pivôs próprios.
import * as T from 'three';
import {registerAnimal,animalRig,legSolver} from './animals-model-001.js?v=004';
import {vulto} from './modelos/vulto.js?v=001';
const sin=Math.sin,cos=Math.cos,PI=Math.PI,clamp=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),smooth=t=>{t=clamp(t);return t*t*(3-2*t);};
// Animação do corpo em pé: parado olhando, andando curvado e correndo.
export function createFigureRig(material){
 const P=registerAnimal('figure',vulto,[.62,.9]),R=animalRig('figure',material,true),B=R.B,c=P.corpo;
 const legs=['E','D'].map((s,i)=>({solve:legSolver(P,B,['coxa'+s,'canela'+s,'pe'+s],false),hock:P['pe'+s],toe:P['dedos'+s],tip:B['dedos'+s],shift:i*.5}));
 let phase=0,stride=0,run=0,look=0,bare=0;
 return {...R,pose(a,dt,t){
  const ease=r=>1-Math.exp(-dt*r);stride+=(clamp(a.speed/.45)-stride)*ease(6);run+=(smooth((a.speed-1.6)/2.6)-run)*ease(5);look+=((a.state==='watch'||a.state==='guard'?a.gaze:0)-look)*ease(2.2);
  const length=.72+(2.5-.72)*run;phase=(phase+a.speed*dt/length)%1;
  const duty=.62+(.36-.62)*run,half=length*duty*.5,beat=cos(phase*4*PI),breath=sin(t*1.5+a.seed),still=1-stride;
  const pitch=.05*stride+.30*run,lift=-.012*still-.022*stride-.045*run+stride*(.010+.028*run)*-beat+.0035*breath*still,sway=.03*still*sin(t*.55+a.seed);
  B.corpo.rotation.set(pitch,.05*stride*sin(phase*2*PI),sway*.4);B.corpo.position.y=c[1]+lift;B.corpo.position.x=sway*.25;
  for(const l of legs){
   const p=(phase+l.shift)%1;let z,y=0,heel=0;
   if(p<duty){const k=p/duty;z=half*(1-2*k);heel=smooth((k-.62)/.38)*(.45+.35*run);}
   else{const k=(p-duty)/(1-duty);z=-half+2*half*smooth(k);y=sin(PI*k)*(.055+.14*run);heel=(1-smooth(k*1.15))*(.45+.35*run)+sin(PI*k)*.35;}
   z*=stride;y*=stride;heel*=stride;
   // O calcanhar sai do apoio dos dedos, girado junto com o pé.
   const f=l.toe,vz=l.hock[2]-f[2],vy=l.hock[1]-f[1];
   l.solve(f[2]+z+vz*cos(heel)+vy*sin(heel),f[1]+y+vy*cos(heel)-vz*sin(heel),heel,pitch,lift,c[1],c[2]);l.tip.rotation.x=-heel*(p<duty?1:.55);
  }
  B.peito.rotation.set(.018*breath*still+.10*run,-.09*stride*sin(phase*2*PI),sway);
  B.pescoco.rotation.set(-pitch*.55-.10*run+.02*breath*still,look*.45,0,'YXZ');
  // De vez em quando inclina a cabeça, como quem escuta.
  const tilt=still*.22*smooth(sin(t*.37+a.seed)*3-1.9);
  B.cabeca.rotation.set(-pitch*.45+.03*beat*stride,look*.5,tilt,'YXZ');// O modelo nasce de boca aberta: calmo, a mandíbula sobe e fecha.
  bare+=((a.bare?1:0)-bare)*ease(2.6);B.mandibula.rotation.x=-.35*(1-Math.max(bare,.45*run))+.03*breath;
  B.cauda1.rotation.set(-pitch+.55*run+.05*beat*stride,0,(.05+.10*stride)*sin(t*1.1+a.seed)+.10*stride*sin(phase*2*PI));B.cauda2.rotation.set(.30*run+.04*breath,0,.09*sin(t*1.1+a.seed-.9));
  // Braço vai à frente com giro negativo; o cotovelo só dobra para a frente.
  for(const [s,k,o] of [['E',1,PI],['D',-1,0]]){
   const w=sin(phase*2*PI+o+PI/2);
   B['braco'+s].rotation.set(-pitch*.8+stride*w*(.26+.50*run)-.10*run+.02*breath*still,0,k*(-.07+.02*breath*still+.06*run));
   B['antebraco'+s].rotation.x=-.10*still-.16*stride-.75*run+Math.min(0,w)*.25*stride;B['mao'+s].rotation.x=-.06-.12*run+.03*sin(t*.9+a.seed*k);
   const flick=Math.max(0,sin(t*1.3+a.seed*(k+2)))**30*.5;B['orelha'+s].rotation.x=-.55*run-.1*stride;B['orelha'+s].rotation.y=-k*flick;
  }
 }};
}
// Contorno de lua: separa o corpo do mato escuro sem acender uma luz na cena.
function moonlit(m){
 m.onBeforeCompile=s=>{s.fragmentShader=s.fragmentShader.replace('#include <emissivemap_fragment>',`#include <emissivemap_fragment>
  totalEmissiveRadiance+=vec3(.055,.075,.11)*pow(1.-clamp(abs(dot(normalize(normal),normalize(vViewPosition))),0.,1.),2.);`);};
 m.customProgramCacheKey=()=>'vulto-lua';return m;
}
function glowMap(){const N=32,d=new Uint8Array(N*N*4);for(let y=0;y<N;y++)for(let x=0;x<N;x++){const r=Math.hypot(x-15.5,y-15.5)/16,i=(y*N+x)*4;d[i]=d[i+1]=d[i+2]=255;d[i+3]=255*clamp(1-r)**2.2;}const m=new T.DataTexture(d,N,N);m.magFilter=m.minFilter=T.LinearFilter;m.needsUpdate=true;return m;}
export function createNightFigureView(scene,{ground}){
 let v=null,time=0;const eye=new T.Vector3(),face=new T.Vector3(),q=new T.Quaternion();
 function build(){
  v=createFigureRig(moonlit(new T.MeshStandardMaterial({vertexColors:true,color:new T.Color(1.3,1.3,1.3),roughness:.92,metalness:0,flatShading:true})));v.root.name='Vulto';v.root.visible=false;scene.add(v.root);
  const mat=v.glow=new T.SpriteMaterial({map:glowMap(),color:0xff9a2e,transparent:true,opacity:0,depthWrite:false,fog:false,blending:T.AdditiveBlending});
  const [x,y,z]=vulto.eye,h=vulto.bones.find(b=>b[0]==='cabeca')[2];
  for(const s of [1,-1]){const e=new T.Sprite(mat);e.name='Olho';e.position.set(x*s,y-h[1],z-h[2]+.012);e.scale.setScalar(.075);e.userData.noShadow=true;v.B.cabeca.add(e);}
 }
 return {get view(){return v;},
  update(dt,a,camera){
   time+=dt;if(!a){if(v)v.root.visible=false;return;}
   if(!v)build();
   v.root.visible=true;v.root.position.set(a.x,ground(a.x,a.z),a.z);v.root.rotation.y=a.yaw;v.mesh.castShadow=true;v.pose(a,dt,time);
   // O brilho dos olhos só existe para quem está à frente dele.
   v.root.updateMatrixWorld(true);v.B.cabeca.getWorldPosition(eye);v.B.cabeca.getWorldQuaternion(q);face.set(0,0,1).applyQuaternion(q);eye.subVectors(camera.position,eye).normalize();
   const blink=sin(time*.9+a.seed)>.992?0:1;v.glow.opacity=.95*blink*smooth((face.dot(eye)-.35)/.4);
  }};
}
