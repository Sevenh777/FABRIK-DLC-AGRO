import {unlit} from './unlit-001.js?v=001';
import * as T from 'three';
import {copyFarmer,farmerClip,makePose} from './fazendeiro-corpo-001.js?v=003';

// Nado do fazendeiro: regras da água a pé, duas animações montadas no esqueleto do modelo e respingos.
// As animações têm a origem na linha da água: root.y é a altura da superfície.
export const SWIM=Object.freeze({
 speed:1.75,wade:2.1, // células por segundo nadando e com água na cintura; em terra continua 3,1
 enter:.30,leave:.23, // profundidade em que começa e para de nadar
 reach:.8,            // raio que precisa ser fundo em volta: córrego estreito se atravessa andando
 eye:.24,stride:1.95  // altura do olho sobre a água; avanço de um ciclo, duas braçadas
});
const ROUND=Array.from({length:8},(_,i)=>[Math.cos(i*Math.PI/4)*SWIM.reach,Math.sin(i*Math.PI/4)*SWIM.reach]);
// depth(x,z): profundidade em células. swimming: estado anterior, para não alternar na borda.
export function deepEnough(depth,x,z,swimming=false){
 const d=depth(x,z);if(d<(swimming?SWIM.leave:SWIM.enter))return false;
 let n=0;for(const [a,b] of ROUND)if(depth(x+a,z+b)>SWIM.leave)n++;
 return n>=(swimming?3:5);
}
// Da canela à cintura a água segura cada vez mais.
export const wadeSpeed=(land,d)=>d<=.06?land:land+(SWIM.wade-land)*Math.min(1,(d-.06)/.24);

const TAU=Math.PI*2,FRAMES=32,made=new WeakMap();
const SIDES=[['E',1,0],['D',-1,.5]];
// Um braço do crawl, para o lado de x positivo: direção do braço, do antebraço, dos dedos e do polegar.
// Entrada, deslize, apoio, puxada, empurrão e fim junto à coxa; depois o cotovelo sobe e a mão volta pendurada.
const STROKE=[
 [0,   [.14,.10,1],    [.02,-.05,1],   [0,-.12,1],     [-1,-.1,0]],
 [.13, [.10,.02,1],    [.02,-.10,1],   [0,-.20,1],     [-1,0,0]],
 [.26, [.36,-.22,.86], [.02,-.78,.62], [-.02,-.94,.34],[-1,0,0]],
 [.38, [.50,-.60,.30], [-.24,-.95,-.05],[-.10,-1,-.12],[-1,0,0]],
 [.50, [.30,-.42,-.72],[.02,-.58,-.80],[0,-.66,-.74],  [-1,-.2,0]],
 [.60, [.22,0,-1],     [.06,-.10,-1],  [0,-.06,-1],    [-.6,-.8,0]],
 [.70, [.64,.66,-.50], [.40,-.02,-.85],[.22,-.42,-.84],[-.9,-.3,0]],
 [.80, [.80,.80,.06],  [.54,-.24,.42], [.32,-.74,.38], [-1,0,.1]],
 [.90, [.54,.56,.72],  [.14,-.16,1],   [.06,-.42,.90], [-1,0,0]]
];
// Curva fechada e suave pelos pontos acima.
function around(keys,p,k,out){
 const n=keys.length;let i=n-1;while(i&&keys[i][0]>p)i--;
 const at=j=>keys[(j+n)%n],when=j=>at(j)[0]+Math.floor(j/n),t0=when(i),t1=when(i+1),h=t1-t0,u=(p-t0)/h,w=u*u*(3-2*u);
 return out.set(...[0,1,2].map(c=>{
  const v=j=>at(j)[k][c],m0=(v(i+1)-v(i-1))/(t1-when(i-1))*h,m1=(v(i+2)-v(i))/(when(i+2)-t0)*h;
  return v(i)*(1-w)+v(i+1)*w+u*(1-u)*((1-u)*m0-u*m1);
 }));
}
// nadar: crawl de cabeça erguida, por causa do chapéu. boiar: em pé, mãos e pernas sustentam o corpo.
const POSES={
 nadar:{time:1.12,draw({p,turn,aim,arm,lift}){
  const roll=.36*Math.sin(TAU*p);
  lift(-.060+.018*Math.cos(2*TAU*p));
  turn('quadril',1.36,0,-roll*.7);turn('peito',-.10,0,-roll*.45);
  turn('pescoco',-.50,0,roll*.75);turn('cabeca',-.52,0,roll*.45);
  for(const [s,x,shift] of SIDES){
   arm(s,x,k=>around(STROKE,(p+shift)%1,k,new T.Vector3()));
   // Seis batidas de perna por ciclo, a partir do quadril.
   const k=Math.sin(3*TAU*(p+shift/3)),late=Math.sin(3*TAU*(p+shift/3)-1.0);
   aim('coxa_'+s,'canela_'+s,x*.05,-.10+.20*k,-1);
   aim('canela_'+s,'pe_'+s,x*.02,-.02+.30*late,-1);
   aim('pe_'+s,'ponta_pe_'+s,0,-.30+.28*late,-1);
  }
 }},
 boiar:{time:2.1,draw({p,turn,aim,arm,lift}){
  lift(-.47+.022*Math.sin(TAU*p));
  turn('quadril',.16,.05*Math.sin(TAU*p),0);turn('pescoco',-.10,0,0);turn('cabeca',-.08,.05*Math.sin(TAU*p),0);
  for(const [s,x,shift] of SIDES){
   const w=Math.sin(2*TAU*p),v=Math.cos(2*TAU*p); // mãos varrem para fora e para dentro, juntas
   // Palmas para baixo, inclinadas para o lado em que a mão empurra a água.
   const scull=[0,[.95+.10*w,-.42,.42-.08*w],[.30+.62*w,-.02+.10*v,.90],[.25+.60*w,-.10+.10*v,.92],[-1,.35*v,0]];
   arm(s,x,k=>new T.Vector3(...scull[k]));
   const a=TAU*(2*p+shift);
   aim('coxa_'+s,'canela_'+s,x*(.30+.06*Math.cos(a)),-.86,.42+.30*Math.sin(a));
   aim('canela_'+s,'pe_'+s,x*.16*Math.cos(a),-.90,-.34+.42*Math.sin(a-.9));
   aim('pe_'+s,'ponta_pe_'+s,x*.2,-.62,.60);
  }
 }}
};
export const SWIM_CLIPS=Object.keys(POSES);
export function swimClip(assets,name){
 let clips=made.get(assets);if(!clips)made.set(assets,clips={});
 return clips[name]??=build(assets,name);
}
function build(assets,name){
 const {time,draw}=POSES[name],model=copyFarmer(assets),bone=n=>model.getObjectByName(n),pose=makePose(model),mixer=new T.AnimationMixer(model);
 mixer.clipAction(farmerClip(assets,'parado')).play();mixer.update(0);model.updateMatrixWorld(true);
 const bones=[];model.traverse(o=>{if(o.isBone)bones.push(o);});
 const q=new T.Quaternion(),e=new T.Euler(),a=new T.Vector3(),b=new T.Vector3(),d=new T.Vector3(),hips=bone('quadril'),rest=hips.getWorldPosition(new T.Vector3()).y;
 const turn=(n,x,y,z)=>pose.turn(bone(n),q.setFromEuler(e.set(x,y,z,'YXZ')));
 const aim=(from,to,x,y,z)=>{const o=bone(from);o.getWorldPosition(a);bone(to).getWorldPosition(b);pose.turn(o,q.setFromUnitVectors(b.sub(a).normalize(),d.set(x,y,z).normalize()));};
 // Braço com a torção definida: o cotovelo dobra para baixo e para dentro e a palma segue o polegar pedido.
 // Só apontar os ossos deixaria a mão virar para qualquer lado.
 const frame=(dir,side,m=new T.Matrix4())=>{const u=dir.clone().normalize(),v=side.clone().addScaledVector(u,-side.dot(u)).normalize();return m.makeBasis(u,v,u.clone().cross(v));};
 const at=n=>bone(n).getWorldPosition(new T.Vector3()),rested={};
 for(const [s] of SIDES){
  const [S,E,H,F,P]=['braco_','antebraco_','mao_','dedos_','polegar_'].map(n=>at(n+s)),thumb=P.sub(H);
  rested[s]=[['braco_',E.clone().sub(S),new T.Vector3(0,0,1)],['antebraco_',H.clone().sub(E),thumb],['mao_',F.clone().sub(H),thumb]]
   .map(([n,dir,side])=>({o:bone(n+s),keep:frame(dir,side).invert().multiply(new T.Matrix4().makeRotationFromQuaternion(bone(n+s).getWorldQuaternion(new T.Quaternion())))}));
 }
 const now=new T.Quaternion();
 function put({o,keep},dir,side){q.setFromRotationMatrix(frame(dir,side).multiply(keep));pose.turn(o,q.multiply(o.getWorldQuaternion(now).invert()));}
 function arm(s,x,key){
  const [upper,fore,hand,thumb]=[1,2,3,4].map(k=>{const v=key(k);v.x*=x;return v.normalize();});
  const across=(v,u)=>v.clone().addScaledVector(u,-v.dot(u));
  const flex=across(fore,upper).addScaledVector(across(d.set(-.6*x,-.8,0),upper),.25).normalize();
  // O antebraço divide a torção entre o cotovelo e a mão.
  const calm=upper.clone().cross(flex).cross(fore).normalize();
  put(rested[s][0],upper,flex);put(rested[s][1],fore,calm.add(across(thumb,fore).normalize()));put(rested[s][2],hand,thumb);
 }
 const lift=y=>pose.shift(hips,d.set(0,y-rest,0));
 const times=[],rows=bones.map(()=>[]),place=[];
 for(let i=0;i<=FRAMES;i++){
  pose.undo();model.updateMatrixWorld(true);draw({p:(i%FRAMES)/FRAMES,turn,aim,arm,lift});
  times.push(i/FRAMES*time);place.push(...hips.position.toArray());
  for(const [n,o] of bones.entries()){const r=rows[n],c=o.quaternion,k=r.length,s=k&&r[k-4]*c.x+r[k-3]*c.y+r[k-2]*c.z+r[k-1]*c.w<0?-1:1;r.push(s*c.x,s*c.y,s*c.z,s*c.w);}
 }
 mixer.stopAllAction();
 return new T.AnimationClip(name,time,[new T.VectorKeyframeTrack('quadril.position',times,place),...bones.map((o,n)=>new T.QuaternionKeyframeTrack(o.name+'.quaternion',times,rows[n]))]);
}

// Anéis na água e gotas. Duas malhas instanciadas; nada é criado durante o jogo.
export function createSplash(){
 const root=new T.Group(),RINGS=14,DROPS=36,rings=[],drops=[],put=new T.Object3D(),tint=new T.Color(),water=new T.Color(0x3c7284),foam=new T.Color(0xd6ebe9);
 const ring=new T.InstancedMesh(new T.RingGeometry(.88,1,24).rotateX(-Math.PI/2),unlit(new T.MeshBasicMaterial({transparent:true,opacity:.5,depthWrite:false})),RINGS);
 const drop=new T.InstancedMesh(new T.OctahedronGeometry(.016),unlit(new T.MeshBasicMaterial({color:0xd9eef0,transparent:true,opacity:.9})),DROPS);
 for(const m of [ring,drop]){m.frustumCulled=false;m.userData.noShadow=true;m.count=0;root.add(m);}
 root.name='Respingos do nado';ring.setColorAt(0,foam);
 return {root,
  ripple(x,y,z,size=.5,life=1.1){if(rings.length>=RINGS)rings.shift();rings.push({x,y,z,size,life,t:0});},
  splash(x,y,z,n=5,force=1){for(let i=0;i<n&&drops.length<DROPS;i++){const a=Math.random()*TAU,v=(.25+Math.random()*.5)*force;drops.push({x,y,z,ground:y,vx:Math.cos(a)*v,vz:Math.sin(a)*v,vy:(.8+Math.random()*.9)*force});}},
  update(dt){
   for(let i=rings.length;i--;)if((rings[i].t+=dt)>=rings[i].life)rings.splice(i,1);
   for(let i=drops.length;i--;){const d=drops[i];d.vy-=6*dt;d.x+=d.vx*dt;d.y+=d.vy*dt;d.z+=d.vz*dt;if(d.y<d.ground)drops.splice(i,1);}
   ring.count=rings.length;drop.count=drops.length;
   rings.forEach((r,i)=>{const k=r.t/r.life,s=r.size*(.18+.82*Math.sqrt(k));put.position.set(r.x,r.y+.012,r.z);put.scale.set(s,1,s);put.updateMatrix();ring.setMatrixAt(i,put.matrix);ring.setColorAt(i,tint.copy(foam).lerp(water,k));});
   put.scale.set(1,1,1);drops.forEach((d,i)=>{put.position.set(d.x,d.y,d.z);put.updateMatrix();drop.setMatrixAt(i,put.matrix);});
   ring.instanceMatrix.needsUpdate=drop.instanceMatrix.needsUpdate=true;ring.instanceColor.needsUpdate=true;
  },
  get active(){return rings.length+drops.length;}};
}
