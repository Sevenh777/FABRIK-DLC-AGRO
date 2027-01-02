import {unlit} from './unlit-001.js?v=001';
import * as T from 'three';
import {createFish} from './pesca-peixes-001.js?v=001';
import {FISHING} from './pesca-001.js?v=002';

// Vara com molinete, linha, boia e peixe. Medidas em células: 1,13 é uma vara de 2,1 m.
export const ROD=Object.freeze({length:1.13,butt:.24,reel:.085,crank:.036});
const smooth=(a,b,t)=>{const k=Math.max(0,Math.min(1,(t-a)/(b-a)));return k*k*(3-2*k);},lerp=(a,b,k)=>a+(b-a)*k;
function track(keys,t,out){
 let i=0;while(i<keys.length-2&&t>keys[i+1][0])i++;
 const a=keys[i],b=keys[i+1],k=smooth(a[0],b[0],t);for(let j=0;j<out.length;j++)out[j]=lerp(a[j+1],b[j+1],k);return out;
}
// Mão direita (x: para a esquerda do corpo, y, z: para a frente), elevação e giro da vara. Elevação acima de π/2 é para trás.
// O cabo passa por fora do quadril direito e o ombro esquerdo vem à frente, para a mão da manivela chegar sem cruzar a barriga.
const READY=[-.10,.56,.215,.48,.32],FIGHT=[-.08,.60,.235,1.08,.14],LIFT=[-.08,.60,.235,1.30,.08],SHOW=[-.22,.50,.19,1.25,-.75],TWIST=-.5;
const CAST=[[0,...READY],[.44,-.20,.89,.13,2.15,-.10],[.54,-.20,.90,.12,2.22,-.10],[.74,-.12,.76,.32,.62,0],[.90,-.14,.59,.28,.24,.16],[1.45,...READY]];
// Para onde cada cotovelo aponta (x: para a esquerda do corpo, y, z: para a frente): abertos, longe das costelas.
export const ELBOW={D:[-.95,-.25,-.10],E:[.95,-.30,.20]};
// s: estado da pesca. Devolve a pose da vara no corpo: [x,y,z,elevação,giro], inclinação e giro do tronco.
export function rodPose(s,time=0,out=[0,0,0,0,0]){
 let lean=0,twist=0;
 if(s.phase==='cast'){track(CAST,s.t,out);const back=smooth(.05,.44,s.t)*(1-smooth(.5,.74,s.t));lean=-.10*back+.12*smooth(.55,.78,s.t)*(1-smooth(.95,1.4,s.t));twist=-.35*back;}
 else if(s.phase==='hook'||s.phase==='reel'){
  const up=s.phase==='hook'?smooth(0,.28,s.t):1,pull=s.phase==='reel'?s.tension:.5,sway=s.phase==='reel'?Math.sin(time*1.3)*.30*(.3+s.fish.fight):0;
  const fight=[FIGHT[0]-.03*pull,FIGHT[1]+.02*pull,FIGHT[2],FIGHT[3]+.18*pull,FIGHT[4]+sway];for(let i=0;i<5;i++)out[i]=lerp(READY[i],fight[i],up);
  lean=-(.05+.13*pull)*up;twist=sway*.35;
 }else if(s.phase==='catch'){
  const k=smooth(.55,1.1,s.t),a=smooth(0,.35,s.t),up=LIFT,rest=SHOW;for(let i=0;i<5;i++)out[i]=lerp(lerp(READY[i],up[i],a),rest[i],k);
  lean=-.06*a;
 }else{
  for(let i=0;i<5;i++)out[i]=READY[i];out[3]+=Math.sin(time*1.1)*.012;
  if(s.phase==='lost'){const k=smooth(0,.16,s.t)*(1-smooth(.35,1,s.t));out[3]+=k*.5;lean=-.08*k;}
 }
 const own=s.phase==='catch'?1-smooth(.55,1.1,s.t):s.phase==='cast'?1-smooth(.02,.3,s.t)*(1-smooth(1.0,1.4,s.t)):1;
 return {pose:out,lean,twist:twist+TWIST*own};
}

export function createFishingView(scene){
 const root=new T.Group();root.name='Pescaria';root.visible=false;scene.add(root);
 const mat=(color,roughness=.6,metalness=0)=>new T.MeshStandardMaterial({color,roughness,metalness,flatShading:true});
 const cork=mat('#b88a58',.95),dark=mat('#2c3338',.5,.2),steel=mat('#b9c0c2',.35,.7),blank=mat('#27493c',.35,.15),trim=mat('#d9b25a',.4,.5);
 // A vara aponta para +z; a origem é a palma da mão direita.
 const rod=new T.Group();rod.name='Vara de pesca';root.add(rod);
 const along=(g,m,z,parent=rod)=>{g.rotateX(Math.PI/2);const o=new T.Mesh(g,m);o.position.z=z;parent.add(o);return o;};
 along(new T.CylinderGeometry(.0125,.0115,.17,8),cork,-.135);along(new T.CylinderGeometry(.0115,.0125,.10,8),cork,.005);along(new T.CylinderGeometry(.0115,.0095,.10,8),cork,.155);
 along(new T.CylinderGeometry(.0145,.0145,.022,8),dark,-ROD.butt+.012);along(new T.CylinderGeometry(.0105,.0105,.07,8),dark,ROD.reel);
 const rings=14,front=ROD.length-ROD.butt-.20,stick=new T.CylinderGeometry(.0028,.0085,front,6,rings).rotateX(Math.PI/2).translate(0,0,.20+front/2),flat=stick.attributes.position.array.slice();
 const pole=new T.Mesh(stick,blank);pole.frustumCulled=false;rod.add(pole);
 const guides=[.34,.52,.68,.80,ROD.length-ROD.butt].map((z,i)=>{const o=new T.Mesh(new T.TorusGeometry(.014-.0022*i,.0022,5,8),trim);o.userData.z=z;rod.add(o);return o;});
 // Molinete: corpo sob a vara, carretel e manivela com eixo próprio.
 const reel=new T.Group();reel.name='Molinete';reel.position.set(0,-.012,ROD.reel);rod.add(reel);
 const add=(g,m,x,y,z,parent=reel)=>{const o=new T.Mesh(g,m);o.position.set(x,y,z);parent.add(o);return o;};
 add(new T.BoxGeometry(.011,.040,.018),dark,0,-.018,0);add(new T.CylinderGeometry(.019,.021,.030,8).rotateZ(Math.PI/2),dark,0,-.050,-.004);
 const spool=new T.Group();spool.name='Carretel';spool.position.set(0,-.050,.022);reel.add(spool);
 add(new T.CylinderGeometry(.018,.018,.030,10).rotateX(Math.PI/2),mat('#e6e2d2',.8),0,0,.008,spool);add(new T.CylinderGeometry(.022,.022,.005,10).rotateX(Math.PI/2),steel,0,0,.025,spool);add(new T.CylinderGeometry(.021,.021,.005,10).rotateX(Math.PI/2),steel,0,0,-.008,spool);
 const crank=new T.Group();crank.name='Manivela';crank.position.set(.022,-.050,-.004);reel.add(crank);
 add(new T.CylinderGeometry(.004,.004,.022,6).rotateZ(Math.PI/2),steel,.006,0,0,crank);add(new T.BoxGeometry(.006,ROD.crank*1.25,.010),steel,.017,ROD.crank/2,0,crank);
 const knob=add(new T.CylinderGeometry(.0085,.0085,.030,8).rotateZ(Math.PI/2),dark,.034,ROD.crank,0,crank);knob.name='Pegador';
 // Boia um pouco maior que a real, para aparecer na tela do celular.
 const bobber=new T.Group();bobber.name='Boia';root.add(bobber);
 add(new T.SphereGeometry(.050,10,5,0,Math.PI*2,0,Math.PI/2),mat('#d8392b',.4),0,0,0,bobber);add(new T.SphereGeometry(.050,10,5,0,Math.PI*2,Math.PI/2,Math.PI/2),mat('#f5f1e6',.5),0,0,0,bobber);
 add(new T.CylinderGeometry(.007,.009,.10,6),mat('#f08a24',.5),0,.09,0,bobber);
 // Linha: fita fina sempre de frente para a câmera, com largura mínima na tela.
 const N=20,line=new T.BufferGeometry(),spots=new Float32Array((N+1)*6),index=[];
 line.setAttribute('position',new T.BufferAttribute(spots,3).setUsage(T.DynamicDrawUsage));for(let i=0;i<N;i++)index.push(i*2,i*2+1,i*2+2,i*2+1,i*2+3,i*2+2);line.setIndex(index);
 const string=new T.Mesh(line,unlit(new T.MeshBasicMaterial({color:'#f4f2e6',transparent:true,opacity:.75,side:T.DoubleSide,depthWrite:false})));string.frustumCulled=false;string.userData.noShadow=true;string.name='Linha';root.add(string);
 for(const o of [rod,bobber])o.traverse(m=>{if(m.isMesh)m.castShadow=true;});
 const a=new T.Vector3(),b=new T.Vector3(),c=new T.Vector3(),d=new T.Vector3(),tip=new T.Vector3(),from=new T.Vector3(),mouth=new T.Vector3(),grip=new T.Vector3(),left=new T.Vector3(),x=new T.Vector3(),y=new T.Vector3(),z=new T.Vector3(),m=new T.Matrix4(),q=new T.Quaternion(),pull=new T.Vector3();
 const pose=[0,0,0,0,0],shown=[...READY],fishes={};let fish=null,spin=0,bend=0,time=0,bob=0,lean=0,twist=0;
 const elbow=new T.Vector3(),toWorld=(v,[ex,ey,ez],sin,cos)=>v.set(cos*ex+sin*ez,ey,-sin*ex+cos*ez).normalize();
 const bendAt=u=>u*u*bend;
 function drawLine(end,sag,camera){
  for(let i=0;i<=N;i++){
   const k=i/N;a.copy(tip).lerp(end,k);a.y-=sag*4*k*(1-k);b.copy(tip).lerp(end,Math.min(1,k+.05));b.y-=sag*4*Math.min(1,k+.05)*(1-Math.min(1,k+.05));
   if(k>.94){b.copy(tip).lerp(end,k-.05);b.y-=sag*4*(k-.05)*(1.05-k);b.sub(a).negate();}else b.sub(a);
   c.copy(camera.position).sub(a);const w=Math.max(.0016,c.length()*.0011);d.crossVectors(b,c).normalize().multiplyScalar(w);
   spots.set([a.x+d.x,a.y+d.y,a.z+d.z,a.x-d.x,a.y-d.y,a.z-d.z],i*6);
  }
  line.attributes.position.needsUpdate=true;
 }
 return {root,rod,bobber,reel,crank,
  get fish(){return fish;},
  hide(){root.visible=false;if(fish)fish.root.visible=false;fish=null;for(let i=0;i<5;i++)shown[i]=READY[i];bend=0;},
  // at: pés e direção do corpo. farmer: fazendeiro com mãos, ou null em primeira pessoa (eye é a altura do olho).
  // spot: boia, com y na linha da água.
  update(dt,s,{at,heading,farmer,eye,spot,camera}){
   time+=dt;root.visible=true;
   const want=rodPose(s,time,pose),ease=s.phase==='cast'||s.phase==='hook'?1-Math.exp(-dt*26):1-Math.exp(-dt*9);
   for(let i=0;i<5;i++)shown[i]+=(pose[i]-shown[i])*ease;lean+=(want.lean-lean)*ease;twist+=(want.twist-twist)*ease;
   let [px,py,pz,up,turn]=shown;if(!farmer){px-=.085;py+=eye-.86;pz+=.16;turn-=READY[4]*.8;}
   const sin=Math.sin(heading),cos=Math.cos(heading);
   grip.set(at.x+cos*px+sin*pz,at.y+py,at.z-sin*px+cos*pz);
   // Vara: z aponta para a ponta; o molinete fica para baixo.
   const h=heading+turn;z.set(Math.sin(h)*Math.cos(up),Math.sin(up),Math.cos(h)*Math.cos(up));x.set(Math.cos(h),0,-Math.sin(h));y.crossVectors(z,x).normalize();
   q.setFromRotationMatrix(m.makeBasis(x,y,z));rod.position.copy(grip);rod.quaternion.copy(q);
   // Entorta para baixo com o peso do peixe e chicoteia no arremesso.
   const load=s.phase==='reel'?.10+.30*s.tension:s.phase==='hook'?.22:s.phase==='catch'?.16*(1-smooth(.5,1,s.t)):s.phase==='cast'?.13*smooth(.50,.60,s.t)*(1-smooth(.62,.80,s.t)):s.phase==='bite'?.06:.012;
   bend+=(load-bend)*(1-Math.exp(-dt*16));
   const p=stick.attributes.position,long=ROD.length-ROD.butt;
   // Na vara, "para baixo" é o lado da linha: y negativo, mais para trás quanto mais inclinada.
   for(let i=0;i<p.count;i++){const u=Math.max(0,(flat[i*3+2]-.2)/(long-.2)),e=bendAt(u);p.array[i*3+1]=flat[i*3+1]-e;p.array[i*3+2]=flat[i*3+2]-e*e*.55;}
   p.needsUpdate=true;
   for(const o of guides){const u=Math.max(0,(o.userData.z-.2)/(long-.2)),e=bendAt(u);o.position.set(0,-e-.010*(1-u),o.userData.z-e*e*.55);}
   const e=bendAt(1);
   const working=s.phase==='reel'&&s.hold,winding=working||s.phase==='lost'&&s.t>.3;if(winding)spin+=dt*(s.surge?5:11);else if(s.phase==='reel'&&s.surge)spin-=dt*4;
   crank.rotation.x=spin;spool.rotation.z=spin*.8;
   root.updateMatrixWorld(true);tip.set(0,-e,long-e*e*.55).applyMatrix4(rod.matrixWorld);
   // Boia e ponta da linha
   let sag=0;const target=mouth;target.set(spot.x,spot.y,spot.z);bobber.visible=true;
   if(s.phase==='cast'){
    if(s.t<FISHING.release){target.copy(tip);target.y-=.16;target.addScaledVector(z,-.02);from.copy(target);sag=0;}
    else{const k=Math.min(1,(s.t-FISHING.release)/(FISHING.land-FISHING.release));target.set(lerp(from.x,spot.x,k),lerp(from.y,spot.y,k)+Math.sin(k*Math.PI)*(.55+.12*from.distanceTo(target)),lerp(from.z,spot.z,k));sag=.10*k;}
    bob=.5;
   }else if(s.phase==='wait'||s.phase==='bite'){bob*=Math.exp(-dt*2.2);target.y+=Math.sin(time*2.3)*.008+Math.sin(time*13)*.03*bob-.13*s.dip;sag=.22*(1-s.dip*.8);if(s.phase==='bite'){target.x+=Math.sin(time*17)*.02;target.z+=Math.cos(time*13)*.02;}}
   else if(s.phase==='hook'||s.phase==='reel'){
    // O peixe corre de um lado para outro e vem chegando.
    const near=s.phase==='reel'?s.progress:0,wander=Math.sin(time*1.3)*.55*(1-near*.7)*(.4+.6*s.fish.fight)*(s.surge?1.3:1),dx=spot.x-at.x,dz=spot.z-at.z,l=Math.hypot(dx,dz),keep=1-near*Math.max(0,1-1.0/l);
    target.set(at.x+dx*keep-dz/l*wander,spot.y-.05-.05*Math.sin(time*7)*(s.surge?1:.3),at.z+dz*keep+dx/l*wander);pull.copy(target);sag=.02;
   }else if(s.phase==='lost'){const k=smooth(.1,1.2,s.t);a.copy(tip);a.y-=.30;target.lerp(a,k);target.y+=Math.sin(k*Math.PI)*.25;sag=.15*(1-k);}
   if(s.phase==='catch')bobber.visible=false;
   bobber.scale.setScalar(Math.max(.42,Math.min(1,camera.position.distanceTo(target)/5.5)));
   bobber.position.copy(target);bobber.rotation.set(s.phase==='wait'?Math.sin(time*1.7)*.10:0,0,s.phase==='bite'?.5:Math.sin(time*1.3)*.08);
   // Mãos
   if(farmer){
    farmer.tilt(lean,twist);farmer.grip('D',grip,q,1,toWorld(elbow,ELBOW.D,sin,cos));
    knob.getWorldPosition(left);
    if(s.phase==='catch'){const k=smooth(.55,1.05,s.t);b.set(at.x+cos*.13+sin*.27,at.y+.70,at.z-sin*.13+cos*.27);left.lerp(b,k);}
    const held=s.phase==='cast'?1-smooth(.02,.25,s.t)*(1-smooth(1.05,1.4,s.t)):1,round=Math.sin(held*Math.PI);
    // Ao soltar e voltar à manivela, a mão esquerda dá a volta por fora do corpo.
    left.x+=(cos*.16+sin*.08)*round;left.z+=(-sin*.16+cos*.08)*round;
    farmer.grip('E',left,q,held,toWorld(elbow,ELBOW.E,sin,cos));
   }
   // Peixe: salta da água até a mão esquerda e fica pendurado, se debatendo cada vez menos.
   if(s.phase==='catch'&&s.fish){
    if(!fish||fish.id!==s.fish.id){fish=fishes[s.fish.id]??=Object.assign(createFish(s.fish.id),{id:s.fish.id});scene.add(fish.root);}
    fish.root.visible=true;const size=s.fish.meters/1.86;fish.root.scale.setScalar(size);
    const k=smooth(0,1.05,s.t);
    if(farmer)b.copy(left).add(c.set(sin*.03,-.045,cos*.03));else b.set(at.x+cos*-.02+sin*.62,at.y+eye-.02+.08,at.z-sin*-.02+cos*.62);
    if(!s.landing)s.landing=pull.clone();
    const end=s.t>1.05?b:a.copy(s.landing).lerp(b,k).setY(lerp(s.landing.y,b.y,k)+Math.sin(k*Math.PI)*.30);fish.root.position.copy(end);
    // Pendurado: a boca para cima e o lado do corpo para quem olha.
    const flop=(1-smooth(.9,3,s.t))*.35;fish.root.rotation.set(-Math.PI/2*smooth(0,.5,s.t)+Math.sin(time*9)*flop*.25,heading+Math.PI/2+.40,0,'YXZ');
    fish.swim(time*(13-5*smooth(.8,2.5,s.t)),.10+.28*flop);
    drawLine(end,0,camera);string.visible=s.t<1.05;
   }else{if(fish){fish.root.visible=false;fish=null;}string.visible=true;drawLine(target,sag,camera);}
   return target;
  }};
}
