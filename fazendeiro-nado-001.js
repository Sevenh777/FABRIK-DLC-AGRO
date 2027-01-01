import * as T from 'three';
import {copyFarmer,farmerClip,makePose} from './fazendeiro-corpo-001.js?v=002';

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
const bump=(p,a,b)=>p<=a||p>=b?0:Math.sin(Math.PI*(p-a)/(b-a))**2;
const SIDES=[['E',1,0],['D',-1,.5]];
// nadar: crawl de cabeça erguida, por causa do chapéu. boiar: em pé, mãos e pernas sustentam o corpo.
const POSES={
 nadar:{time:1.12,draw({p,bone,turn,aim,lift}){
  const roll=.36*Math.sin(TAU*p);
  lift(-.060+.018*Math.cos(2*TAU*p));
  turn('quadril',1.36,0,-roll*.7);turn('peito',-.10,0,-roll*.45);
  turn('pescoco',-.50,0,roll*.75);turn('cabeca',-.52,0,roll*.45);
  for(const [s,x,shift] of SIDES){
   const q=(p+shift)%1,f=q<.56?q/.56*Math.PI:Math.PI+(q-.56)/.44*Math.PI; // puxada, depois volta por cima
   const pull=bump(q,0,.56),over=bump(q,.56,1);
   const out=.16+.62*over,bend=.12+.75*pull+1.55*over;
   aim('braco_'+s,'antebraco_'+s,x*out,-Math.sin(f)*(1-.25*over),Math.cos(f));
   aim('antebraco_'+s,'mao_'+s,x*(.10-.30*pull+.30*over),-Math.sin(f+bend),Math.cos(f+bend));
   aim('mao_'+s,'dedos_'+s,x*.05,-Math.sin(f+bend+.15),Math.cos(f+bend+.15));
   // Seis batidas de perna por ciclo, a partir do quadril.
   const k=Math.sin(3*TAU*(p+shift/3)),late=Math.sin(3*TAU*(p+shift/3)-1.0);
   aim('coxa_'+s,'canela_'+s,x*.05,-.10+.20*k,-1);
   aim('canela_'+s,'pe_'+s,x*.02,-.02+.30*late,-1);
   aim('pe_'+s,'ponta_pe_'+s,0,-.30+.28*late,-1);
  }
 }},
 boiar:{time:2.1,draw({p,turn,aim,lift}){
  lift(-.47+.022*Math.sin(TAU*p));
  turn('quadril',.16,.05*Math.sin(TAU*p),0);turn('pescoco',-.10,0,0);turn('cabeca',-.08,.05*Math.sin(TAU*p),0);
  for(const [s,x,shift] of SIDES){
   const w=Math.sin(2*TAU*p),v=Math.cos(2*TAU*p); // mãos varrem para fora e para dentro, juntas
   aim('braco_'+s,'antebraco_'+s,x*(.95+.10*w),-.42,.42-.08*w);
   aim('antebraco_'+s,'mao_'+s,x*(.30+.62*w),-.02+.10*v,.90);
   aim('mao_'+s,'dedos_'+s,x*(.25+.60*w),-.04+.16*v,.92);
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
 const lift=y=>pose.shift(hips,d.set(0,y-rest,0));
 const times=[],rows=bones.map(()=>[]),place=[];
 for(let i=0;i<=FRAMES;i++){
  pose.undo();model.updateMatrixWorld(true);draw({p:(i%FRAMES)/FRAMES,bone,turn,aim,lift});
  times.push(i/FRAMES*time);place.push(...hips.position.toArray());
  for(const [n,o] of bones.entries()){const r=rows[n],c=o.quaternion,k=r.length,s=k&&r[k-4]*c.x+r[k-3]*c.y+r[k-2]*c.z+r[k-1]*c.w<0?-1:1;r.push(s*c.x,s*c.y,s*c.z,s*c.w);}
 }
 mixer.stopAllAction();
 return new T.AnimationClip(name,time,[new T.VectorKeyframeTrack('quadril.position',times,place),...bones.map((o,n)=>new T.QuaternionKeyframeTrack(o.name+'.quaternion',times,rows[n]))]);
}

// Anéis na água e gotas. Duas malhas instanciadas; nada é criado durante o jogo.
export function createSplash(){
 const root=new T.Group(),RINGS=14,DROPS=36,rings=[],drops=[],put=new T.Object3D(),tint=new T.Color(),water=new T.Color(0x3c7284),foam=new T.Color(0xd6ebe9);
 const ring=new T.InstancedMesh(new T.RingGeometry(.88,1,24).rotateX(-Math.PI/2),new T.MeshBasicMaterial({transparent:true,opacity:.5,depthWrite:false}),RINGS);
 const drop=new T.InstancedMesh(new T.OctahedronGeometry(.016),new T.MeshBasicMaterial({color:0xd9eef0,transparent:true,opacity:.9}),DROPS);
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
