import * as T from 'three';
import {cervo,coelho} from './modelos/animais.js?v=001';
import {onca,pele} from './modelos/onca.js?v=001';

// Uma malha com esqueleto por animal: um desenho só na tela, com pescoço, cabeça, orelhas, cauda e pernas em pivôs próprios.
const MODEL={deer:cervo,rabbit:coelho,jaguar:onca},SIZE={deer:[.45,1.05],rabbit:[.16,.5],jaguar:[.25,.85]},SHADOW=20,SIGHT=75;
const cache=new Map();
function shape(kind,antlers){
 const key=kind+antlers;if(cache.has(key))return cache.get(key);
 const M=MODEL[kind],data=Uint8Array.from(atob(M.data),c=>c.charCodeAt(0)),v=new DataView(data.buffer),n=M.vertices,faces=antlers?(data.length-n*9)/9:M.plain;
 const pos=new Float32Array(faces*9),col=new Uint8Array(faces*9),bone=new Uint8Array(faces*12),weight=new Float32Array(faces*12);
 for(let f=0;f<faces;f++){
  const o=n*9+f*9;
  for(let k=0;k<3;k++){
   const i=v.getUint16(o+k*2,true)*9,p=f*3+k;
   for(let c=0;c<3;c++){pos[p*3+c]=v.getInt16(i+c*2,true)/16000;col[p*3+c]=data[o+6+c];}
   bone[p*4]=data[i+6];bone[p*4+1]=data[i+7];weight[p*4+1]=data[i+8]/255;weight[p*4]=1-weight[p*4+1];
  }
 }
 // Cores pintadas em sRGB; o material trabalha em espaço linear.
 const lin=new Float32Array(col.length),t=new T.Color();for(let i=0;i<col.length;i+=3){t.setRGB(col[i]/255,col[i+1]/255,col[i+2]/255,T.SRGBColorSpace);t.toArray(lin,i);}
 const g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(pos,3));g.setAttribute('color',new T.BufferAttribute(lin,3));
 g.setAttribute('skinIndex',new T.BufferAttribute(bone,4));g.setAttribute('skinWeight',new T.BufferAttribute(weight,4));g.computeVertexNormals();
 if(M.uv){const raw=Uint8Array.from(atob(M.uv),c=>c.charCodeAt(0)),u=new DataView(raw.buffer),uv=new Float32Array(faces*6);for(let i=0;i<uv.length;i++){const q=u.getUint16(i*2,true)/65535;uv[i]=i%2?1-q:q;}g.setAttribute('uv',new T.BufferAttribute(uv,2));}
 g.boundingSphere=new T.Sphere(new T.Vector3(0,SIZE[kind][0],0),SIZE[kind][1]);
 cache.set(key,g);return g;
}
const PIVOT=Object.fromEntries(Object.entries(MODEL).map(([k,M])=>[k,Object.fromEntries(M.bones.map(b=>[b[0],b[2]]))]));
const sin=Math.sin,cos=Math.cos,PI=Math.PI,clamp=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),smooth=t=>{t=clamp(t);return t*t*(3-2*t);},angle=(z,y)=>Math.atan2(z,y),near=a=>Math.atan2(sin(a),cos(a));

// Outro corpo no mesmo formato, fora do bando de animais. Devolve os pivôs.
export function registerAnimal(kind,model,size){MODEL[kind]??=model;SIZE[kind]??=size;return PIVOT[kind]??=Object.fromEntries(model.bones.map(b=>[b[0],b[2]]));}
export {rig as animalRig,legSolver};
function rig(kind,material,antlers){
 const M=MODEL[kind],root=new T.Group(),bones=M.bones.map(([name,parent,p])=>{const b=new T.Bone(),q=parent<0?[0,0,0]:M.bones[parent][2];b.name=name;b.position.set(p[0]-q[0],p[1]-q[1],p[2]-q[2]);b.userData.rest=b.position.clone();return b;});
 M.bones.forEach(([,parent],i)=>parent<0?root.add(bones[i]):bones[parent].add(bones[i]));
 const mesh=new T.SkinnedMesh(shape(kind,antlers),material);root.add(mesh);root.updateMatrixWorld(true);mesh.bind(new T.Skeleton(bones));
 mesh.receiveShadow=true;const B=Object.fromEntries(bones.map(b=>[b.name,b]));return {root,mesh,B};
}
// Perna de três peças: leva o casco ao ponto pedido (z,y no corpo parado) e dobra o joelho para o lado certo.
function legSolver(P,B,names,back){
 const [a,b,c]=names.map(n=>P[n]),[A,K,H]=names.map(n=>B[n]),d=(p,q)=>[q[2]-p[2],q[1]-p[1]],u=d(a,b),l=d(b,c),L1=Math.hypot(...u),L2=Math.hypot(...l),r1=angle(...u),r2=angle(...l);
 const solve=(z,y,toe,pitch,lift,bodyY,bodyZ)=>{
  // Traz o alvo para o espaço do corpo inclinado.
  const cz=z-bodyZ,cy=y-bodyY-lift;
  reach(cz*cos(pitch)-cy*sin(pitch)+bodyZ,cz*sin(pitch)+cy*cos(pitch)+bodyY,toe-pitch);
 };
 // Alvo já no espaço do osso de cima; toe é o giro do casco em relação a esse osso.
 const reach=(tz,ty,toe)=>{
  let dz=tz-a[2],dy=ty-a[1],D=Math.hypot(dz,dy)||1e-4;const max=(L1+L2)*.992;let slide=0;
  // A escápula e o quadril acompanham quando a perna estica.
  if(D>max){slide=D-max;dz*=max/D;dy*=max/D;D=max;}
  const at=angle(dz,dy),bend=Math.acos(clamp((L1*L1+D*D-L2*L2)/(2*L1*D),-1,1)),w1=at+(back?1:-1)*bend;
  const kz=a[2]+sin(w1)*L1,ky=a[1]+cos(w1)*L1,w2=angle(a[2]+dz-kz,a[1]+dy-ky);
  const q1=near(w1-r1),q2=near(w2-r2);
  A.rotation.x=q1;K.rotation.x=near(q2-q1);H.rotation.x=near(toe-q2);
  A.position.copy(A.userData.rest);if(slide){const s=slide/(Math.hypot(tz-a[2],ty-a[1])||1);A.position.z+=(tz-a[2])*s;A.position.y+=(ty-a[1])*s;}
 };
 solve.reach=reach;return solve;
}
function createDeer(material,male){
 const R=rig('deer',material,male),B=R.B,P=PIVOT.deer;
 const legs=[['coxaE','canelaTE','cascoTE',true,0,0],['bracoFE','canelaFE','cascoFE',false,.25,.52],['coxaD','canelaTD','cascoTD',true,.5,.10],['bracoFD','canelaFD','cascoFD',false,.75,.64]]
  .map(([a,b,c,back,walk,run])=>({solve:legSolver(P,B,[a,b,c],back),foot:P[c],back,walk,run}));
 let phase=0,gallop=0,graze=0,tail=0,look=0,stride=0,step=0;
 return {...R,pose(a,dt,t){
  const moving=clamp(a.speed/.35),ease=r=>1-Math.exp(-dt*r);
  gallop+=(smooth((a.speed-1.3)/2.2)-gallop)*ease(9);
  const size=a.scale,length=(.56+(2.9-.56)*gallop)*size;phase=(phase+a.speed*dt/length)%1;stride+=(moving-stride)*ease(moving>stride?9:7);
  const eat=a.state==='rest'?1:0;graze+=(eat-graze)*ease(eat?2.1:5);if(graze<.002)graze=0;
  tail+=((a.state==='run'?1:a.state==='alert'?.3:0)-tail)*ease(6);look+=((a.gaze??0)-look)*ease(5);
  const rock=sin((phase-.06)*2*PI),up=gallop*stride*(.055+.075*Math.max(0,sin((phase-.32)*2*PI))),
   pitch=gallop*stride*-.13*rock+graze*.045,lift=up-.008*stride*(1-gallop)+.006*stride*(1-gallop)*cos(phase*4*PI)+.0025*sin(t*1.9+a.seed);
  const body=B.corpo,c=P.corpo;body.rotation.set(pitch,0,.018*stride*(1-gallop)*sin(phase*2*PI));body.position.y=c[1]+lift;
  const duty=.63+(.24-.63)*gallop,reach=length/size*duty*.5;
  for(const l of legs){
   const p=(phase+l.walk+(l.run-l.walk)*gallop)%1,f=l.foot;let z,y=0,toe=0;
   if(p<duty){const k=p/duty;z=reach*(1-2*k);if(k>.8)toe=(k-.8)*2.6*(.5+gallop*.6);}
   else{const k=(p-duty)/(1-duty),s=smooth(k);z=-reach+2*reach*s;y=sin(PI*k)*(l.back?.075+.10*gallop:.085+.13*gallop);toe=sin(PI*Math.min(1,k*1.25))*(.75+.6*gallop)*(k<.8?1:0);}
   // Pastando, as mãos ficam um pouco abertas: uma à frente da outra.
   const stand=graze*(l.back?0:l.walk<.5?.085:-.035);
   l.solve(f[2]+z*stride*(l.back?1:.95)+stand,f[1]+y*stride,toe*stride,pitch,lift,c[1],c[2]);
  }
  const chew=graze*.035*sin(t*5.2+a.seed),nod=stride*(1-gallop)*.045*sin(phase*4*PI),aware=a.state==='alert'||a.state==='look'?1:0,scan=a.state==='look'?.55*sin(t*.9+a.seed):0,yaw=(look+scan)*(1-graze);
  B.pescoco.rotation.set(graze*1.78+gallop*stride*(.34-.13*rock)+nod-aware*.07*(1-graze),yaw*.55,0,'YXZ');
  B.pescoco.position.copy(B.pescoco.userData.rest);B.pescoco.position.y-=graze*.046;B.pescoco.position.z+=graze*.030;
  B.cabeca.rotation.set(-graze*(.62)+chew-gallop*stride*(.20-.06*rock)-nod*.6+graze*.05*sin(t*.7+a.seed),yaw*.55+graze*.22*sin(t*.55+a.seed),0,'YXZ');
  const flick=k=>Math.max(0,sin(t*1.7+a.seed*k))**24*.5;
  for(const [n,s,k] of [['orelhaE',1,1],['orelhaD',-1,2.3]]){B[n].rotation.y=s*(-.30*aware+.55*gallop-flick(k));B[n].rotation.z=s*(.16*aware-.25*gallop);}
  B.cauda.rotation.set(tail*2.35,0,(.12+.35*tail)*sin(t*(3+7*tail)+a.seed)*(Math.max(tail,sin(t*.6+a.seed)>.55?1:.1)));
 }};
}
function createRabbit(material){
 const R=rig('rabbit',material,true),B=R.B,c=PIVOT.rabbit.corpo;let phase=0,hop=0,up=0,eat=0,fast=0,ears=0;
 return {...R,pose(a,dt,t){
  const ease=r=>1-Math.exp(-dt*r),going=a.speed>.15?1:0;hop+=(going-hop)*ease(12);fast+=(clamp((a.speed-1.8)/2.4)-fast)*ease(8);
  const length=(.40+.62*fast)*a.scale;if(going||phase>.02)phase+=Math.max(a.speed,.9)*dt/length;if(phase>=1)phase=going?phase%1:0;
  const sit=a.state==='alert'||a.state==='look'?1:0;up+=(sit-up)*ease(7);eat+=((a.state==='rest'?1:0)-eat)*ease(5);ears+=((a.state==='run'?1:0)-ears)*ease(8);
  // Pulo: toque no chão até .28, depois voo com as patas de trás esticadas que voltam para a frente.
  const air=clamp((phase-.28)/.72),fly=sin(PI*air)*hop,push=Math.max(0,sin(PI*clamp((phase-.12)/.55)))*hop,land=Math.max(0,sin(PI*clamp((phase-.62)/.38)))*hop;
  const pitch=(-.30*push+.30*land)*(.7+.5*fast),crouch=hop*(phase<.28?sin(PI*phase/.28)*.012:0);
  B.corpo.rotation.x=pitch;B.corpo.position.y=c[1]+fly*(.055+.05*fast)-crouch+.0016*sin(t*6+a.seed);
  B.peito.rotation.x=-.62*up*(1-hop)+.10*eat*(1-hop)+.16*push-.12*land;B.peito.position.copy(B.peito.userData.rest);B.peito.position.y+=up*(1-hop)*.008;
  const nib=eat*(1-hop)*(.5+.5*smooth(sin(t*.8+a.seed)*2+1)),turnTo=(a.gaze??0)*up;
  B.cabeca.rotation.set(.50*up*(1-hop)+.72*nib+.045*nib*sin(t*17)-.10*push+.018*sin(t*13+a.seed),turnTo*.8+(a.state==='look'?.5*sin(t*1.1+a.seed):0)*up,0,'YXZ');
  B.cabeca.position.copy(B.cabeca.userData.rest);B.cabeca.position.y-=.030*nib;
  const flick=k=>Math.max(0,sin(t*2.1+a.seed*k))**20*.45;
  for(const [n,s,k] of [['orelhaE',1,1],['orelhaD',-1,1.9]]){B[n].rotation.x=-.38*up+.06*nib-.85*ears-.18*push;B[n].rotation.z=s*(.22*up+.28*ears+flick(k)*(1-ears));}
  for(const n of ['bracoE','bracoD']){B[n].rotation.x=-.85*land-.25*hop*fast*fly+.85*push*(1-land)+.45*up*(1-hop);}
  for(const n of ['pataE','pataD'])B[n].rotation.x=.75*push*(1-land)+.3*up*(1-hop);
  for(const n of ['coxaE','coxaD']){B[n].rotation.x=(.85*push-.45*land)*(.8+.35*fast);}
  for(const n of ['peE','peD'])B[n].rotation.x=1.15*push-.10*land-pitch*.4;
  B.cauda.rotation.x=-.15*up+.25*push;
 }};
}
function createJaguar(material){
 const R=rig('jaguar',material,true),B=R.B,P=PIVOT.jaguar,c=P.corpo,h=P.peito;
 const fore=['E','D'].map((s,i)=>({solve:legSolver(P,B,['bracoF'+s,'antebraco'+s,'pataF'+s],true).reach,foot:P['pataF'+s],walk:i?.75:.25,run:i?.60:.50}));
 const hind=['E','D'].map((s,i)=>({solve:legSolver(P,B,['coxa'+s,'canela'+s,'peT'+s],false).reach,foot:P['pataT'+s],hock:P['peT'+s],toe:B['pataT'+s],walk:i?.5:0,run:i?.09:0}));
 // Ponto do chão visto de dentro de um osso inclinado: y e z em volta do pivô dele.
 const into=(z,y,a,pz,py)=>{const q=z-pz,w=y-py;return [q*cos(a)-w*sin(a)+pz,q*sin(a)+w*cos(a)+py];};
 let phase=0,gallop=0,stride=0,lie=0,low=0,snarl=0,look=0,lash=0,stare=0;
 return {...R,pose(a,dt,t){
  const ease=r=>1-Math.exp(-dt*r),moving=clamp(a.speed/.3),st=a.state,fast=smooth((a.speed-1.4)/2.4);
  gallop+=(fast-gallop)*ease(9);const length=(.52+(2.15-.52)*gallop)*a.scale;phase=(phase+a.speed*dt/length)%1;stride+=(moving-stride)*ease(moving>stride?9:6);
  lie+=((st==='rest'&&a.speed<.05?1:0)-lie)*ease(st==='rest'?1.6:4.5);if(lie<.002)lie=0;
  low+=((st==='stalk'?1:st==='threat'?.72:st==='watch'?.45:0)*(1-gallop)-low)*ease(4);snarl+=((st==='threat'?1:st==='charge'?.8:0)-snarl)*ease(7);
  stare+=((st==='watch'||st==='threat'||st==='stalk'?1:0)-stare)*ease(4);look+=((a.gaze??0)-look)*ease(5);lash+=((st==='threat'?1:st==='watch'||st==='stalk'?.45:.22)-lash)*ease(4);
  const wave=sin((phase-.04)*2*PI),flex=gallop*stride*cos((phase-.30)*2*PI),breath=sin(t*(1.7+2.2*snarl)+a.seed)*.0022;
  const pitch=-.10*gallop*stride*wave+.05*low-.02*lie-.5*flex*.16,drop=.172*lie+.062*low+.030*gallop-gallop*stride*.060*Math.max(0,sin((phase-.30)*2*PI))+.008*stride,bend=.30*flex+.05*low*snarl;
  B.corpo.rotation.set(pitch,0,.022*stride*(1-gallop)*sin(phase*2*PI));B.corpo.position.y=c[1]-drop+breath;B.peito.rotation.set(bend,0,0);
  const duty=.66+(.24-.66)*gallop,half=length/a.scale*duty*.5;
  const step=l=>{const p=(phase+l.walk+(l.run-l.walk)*gallop)%1;
   if(p<duty){const k=p/duty;return [half*(1-2*k),0,k>.78?(k-.78)*2.4:0];}
   const k=(p-duty)/(1-duty);return [-half+2*half*smooth(k),sin(PI*k)*(.050+.085*gallop),sin(PI*Math.min(1,k*1.2))*(.8+.35*gallop)*(k<.83?1:0)];};
  for(const l of fore){
   const [z,y,toe]=step(l),f=l.foot,side=l.walk<.5?1:-1;
   let q=into(f[2]+z*stride+lie*.135+low*(1-stride)*side*.035,f[1]+y*stride-.004*lie,pitch,c[2],c[1]-drop);q=[q[0],q[1]+drop];q=into(q[0],q[1],bend,h[2],h[1]);
   l.solve(q[0],q[1],toe*stride-pitch-bend);
  }
  for(const l of hind){
   const [z,y,toe]=step(l),f=l.foot,m=-1.16*lie-.34*low+toe*stride*.75+.10*gallop,vz=l.hock[2]-f[2],vy=l.hock[1]-f[1];
   // O calcanhar sai do apoio dos dedos, girado com o metatarso.
   const bz=f[2]+z*stride+lie*.085+low*.02,by=f[1]+y*stride,hz=bz+vz*cos(m)+vy*sin(m),hy=by+vy*cos(m)-vz*sin(m),q=into(hz,hy,pitch,c[2],c[1]-drop);
   l.solve(q[0],q[1]+drop,m-pitch);l.toe.rotation.x=toe*stride*.6-m;
  }
  const yaw=look+(st==='look'?.6*sin(t*.8+a.seed):st==='rest'?.35*sin(t*.35+a.seed)*lie:0),nod=stride*(1-gallop)*.035*sin(phase*4*PI),tremor=snarl*.012*sin(t*31);
  B.pescoco.rotation.set(-pitch*.6-bend*.7+.10*stride*(1-gallop)+.30*low+.16*gallop+nod-.16*lie+tremor,yaw*.5,0,'YXZ');
  B.cabeca.rotation.set(-.24*low-.10*gallop-nod*.6+.05*lie-.16*snarl-.06*stride*(1-gallop)+.02*sin(t*1.3+a.seed),yaw*.5,tremor,'YXZ');
  B.mandibula.rotation.x=.50*snarl+.05*snarl*sin(t*9)+.10*gallop;
  const flick=k=>Math.max(0,sin(t*1.5+a.seed*k))**28*.45;
  for(const [n,s,k] of [['orelhaE',1,1],['orelhaD',-1,2.1]]){B[n].rotation.y=s*(.75*snarl+.35*gallop-flick(k));B[n].rotation.z=s*(-.42*snarl-.20*gallop);B[n].rotation.x=-.25*snarl;}
  const sway=sin(t*(1.1+2.6*lash)+a.seed);
  B.cauda1.rotation.set(-pitch+.62*lie+.95*gallop+.22*low+.05*sway,sway*.22*lash,sway*.30*lash);B.cauda2.rotation.set(.25*lie+.10*gallop-.10*low,0,sin(t*(1.1+2.6*lash)+a.seed-.9)*.55*lash);B.cauda3.rotation.set(-.30*lie-.45*gallop+.25*stare*sin(t*3+a.seed),0,sin(t*(1.1+2.6*lash)+a.seed-1.7)*.8*lash);
 }};
}
export function createAnimalsView(scene,{ground}){
 const root=new T.Group();root.name='Animais';scene.add(root);
 const material=new T.MeshStandardMaterial({vertexColors:true,roughness:.9,metalness:0,flatShading:true});

 // A pele da onça é uma pintura; só é aberta quando a primeira aparece.
 let coat=null,dressed=false;
 const jaguarCoat=()=>{
  if(coat)return coat;
  coat=new T.MeshStandardMaterial({vertexColors:true,roughness:.88,metalness:0,flatShading:true});
  const wear=map=>{if(map){map.colorSpace=T.SRGBColorSpace;map.anisotropy=4;coat.map=map;}else coat.color.set('#D99A4A');coat.needsUpdate=true;dressed=true;};
  // Sem a pintura, fica parda e o jogo segue.
  try{new T.TextureLoader().load(pele,wear,undefined,()=>wear(null));}catch{wear(null);}
  return coat;
 };
 const shown=new Map(),pool=[];let time=0;
 const make=a=>{
  const key=a.kind+(a.male?'M':''),i=pool.findIndex(p=>p.key===key);
  const v=i>=0?pool.splice(i,1)[0]:{key,...(a.kind==='deer'?createDeer(material,a.male):a.kind==='jaguar'?createJaguar(jaguarCoat()):createRabbit(material))};
  v.root.name=a.kind==='deer'?'Cervo':a.kind==='jaguar'?'Onça':'Coelho';v.root.rotation.order='YXZ';v.y=null;v.tilt=0;root.add(v.root);return v;
 };
 return {root,shown,update(dt,list,camera){
  time+=dt;
  for(const [a,v] of shown)if(!list.includes(a)){v.root.removeFromParent();pool.push(v);shown.delete(a);}
  for(const a of list){
   let v=shown.get(a);if(!v)shown.set(a,v=make(a));
   const far=Math.hypot(a.x-camera.position.x,a.z-camera.position.z);v.root.visible=far<SIGHT&&(a.kind!=='jaguar'||dressed);if(!v.root.visible)continue;
   const s=Math.sin(a.yaw),c=Math.cos(a.yaw),r=a.kind==='rabbit'?.07:.22,f=ground(a.x+s*r,a.z+c*r),b=ground(a.x-s*r,a.z-c*r),y=(f+b)/2,k=1-Math.exp(-dt*14);
   v.y=v.y===null||Math.abs(y-v.y)>.6?y:v.y+(y-v.y)*k;v.tilt+=(Math.max(-.45,Math.min(.45,Math.atan2(b-f,2*r)))-v.tilt)*k;
   v.root.position.set(a.x,v.y,a.z);v.root.rotation.set(v.tilt,a.yaw,0);v.root.scale.setScalar(a.scale);v.mesh.castShadow=far<SHADOW;
   v.pose(a,dt,time);
  }
 }};
}
