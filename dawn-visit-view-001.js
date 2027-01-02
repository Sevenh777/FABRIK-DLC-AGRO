// O amanhecer em frente à cabana: dois corpos no mesmo lugar, a luz que passa de um para o outro e o que fica depois.
import * as T from 'three';
import {registerAnimal,animalRig,legSolver} from './animals-model-001.js?v=004';
import {createFigureRig} from './night-figure-model-001.js?v=003';
import {morador} from './modelos/morador.js?v=001';
import {marker} from './modelos/marco-lanterna.js?v=001';
const sin=Math.sin,cos=Math.cos,PI=Math.PI,clamp=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),smooth=t=>{t=clamp(t);return t*t*(3-2*t);};
const V=(x=0,y=0,z=0)=>new T.Vector3(x,y,z),span=(t,a,b,c,d)=>smooth((t-a)/(b-a))*(1-smooth((t-c)/(d-c)));
// Homem de chapéu: anda, olha as mãos, tira o chapéu e o pousa. Braços vão até o alvo pelo ombro e pelo cotovelo.
export function createDwellerRig(material){
 const P=registerAnimal('dweller',morador,[.4,.5]),R=animalRig('dweller',material,true),B=R.B,c=P.corpo,root=R.root;
 const legs=['E','D'].map((s,i)=>({solve:legSolver(P,B,['coxa'+s,'canela'+s,'pe'+s],false),hock:P['pe'+s],toe:P['dedos'+s],tip:B['dedos'+s],shift:i*.5}));
 const p3=n=>V().fromArray(P[n]),x=V(),y=V(),z=V(),M=new T.Matrix4();
 const basis=(d,f)=>{y.copy(d).normalize().negate();z.copy(f).addScaledVector(y,-f.dot(y)).normalize();x.crossVectors(y,z);return M.makeBasis(x,y,z);};
 const arms=Object.fromEntries(['E','D'].map(s=>{
  const u=p3('antebraco'+s).sub(p3('braco'+s)),l=p3('mao'+s).sub(p3('antebraco'+s));
  return [s,{k:s==='E'?1:-1,up:B['braco'+s],low:B['antebraco'+s],hand:B['mao'+s],L1:u.length(),L2:l.length(),lean:Math.atan2(l.z,-l.y)-Math.atan2(u.z,-u.y),rest:new T.Quaternion().setFromRotationMatrix(basis(u,V(0,0,1))).invert()}];}));
 const at=V(),dir=V(),pole=V(),q=new T.Quaternion(),q2=new T.Quaternion(),wrist=V();
 // alvo do punho e lado do cotovelo no espaço do mundo; w mistura com a pose de descanso.
 function reach(s,target,elbow,w){
  if(w<.002)return;const a=arms[s];a.up.parent.updateWorldMatrix(true,false);a.up.getWorldPosition(at);dir.subVectors(target,at);
  const D=clamp(dir.length(),.05,(a.L1+a.L2)*.995);dir.normalize();pole.copy(elbow).addScaledVector(dir,-elbow.dot(dir)).normalize();
  const k=Math.acos(clamp((a.L1*a.L1+D*D-a.L2*a.L2)/(2*a.L1*D),-1,1)),flex=PI-Math.acos(clamp((a.L1*a.L1+a.L2*a.L2-D*D)/(2*a.L1*a.L2),-1,1));
  dir.multiplyScalar(cos(k)).addScaledVector(pole,sin(k));q.setFromRotationMatrix(basis(dir,pole.negate())).multiply(a.rest);a.up.parent.getWorldQuaternion(q2).invert();
  a.up.quaternion.slerp(q.premultiply(q2),w);a.low.rotation.x+=(-(flex-a.lean)-a.low.rotation.x)*w;
 }
 const hatAt=V(),hatTurn=new T.Quaternion(),headAt=V(),headTurn=new T.Quaternion(),chestTurn=new T.Quaternion(),rootTurn=new T.Quaternion(),toHead=new T.Quaternion(),hatRest=p3('chapeu').sub(p3('cabeca'));
 let phase=0,stride=0,look=0;
 return {...R,
  // peg: {x,y,z,yaw} no mundo, onde o chapéu vai ficar.
  pose(a,dt,t,peg){
   const ease=r=>1-Math.exp(-dt*r),s=a.state,T0=a.time;stride+=(clamp(a.speed/.35)-stride)*ease(7);look+=((a.gaze??0)-look)*ease(5);
   const length=.74;phase=(phase+a.speed*dt/length)%1;
   const duty=.62,half=length*duty*.5,beat=cos(phase*4*PI),breath=sin(t*1.5),still=1-stride;
   // up: rosto para a luz; palms: olha as próprias mãos; bow: cumprimento; lean: pousa o chapéu.
   const up=s==='turn'?1:s==='hands'?1-smooth(T0/1.1):0,palms=s==='hands'?span(T0,.5,1.6,3.5,4.4):0,bow=s==='hat'?span(T0,1.5,2.3,3,4):0,lean=s==='place'?span(a.down,0,.55,.72,1):0;
   const pitch=.045*stride+.16*bow+.30*lean-.05*up,lift=-.008*still-.009*stride-.010*lean+stride*.005*-beat;
   B.corpo.rotation.set(pitch,.05*stride*sin(phase*2*PI),.012*still*sin(t*.5));B.corpo.position.y=c[1]+lift;
   for(const l of legs){
    const p=(phase+l.shift)%1;let fz,fy=0,heel=0;
    if(p<duty){const k=p/duty;fz=half*(1-2*k);heel=smooth((k-.62)/.38)*.45;}else{const k=(p-duty)/(1-duty);fz=-half+2*half*smooth(k);fy=sin(PI*k)*.014;heel=(1-smooth(k*1.35))*.45-.16*sin(PI*clamp(k*1.5-.5));}
    fz*=stride;fy*=stride;heel*=stride;const f=l.toe,vz=l.hock[2]-f[2],vy=l.hock[1]-f[1];
    l.solve(f[2]+fz+vz*cos(heel)+vy*sin(heel),f[1]+fy+vy*cos(heel)-vz*sin(heel),heel,pitch,lift,c[1],c[2]);l.tip.rotation.x=-heel*(p<duty?1:.5);
   }
   B.peito.rotation.set(.05+.012*breath-.10*up+.05*palms+.07*bow+.16*lean,-.07*stride*sin(phase*2*PI)+look*.14,0);
   B.pescoco.rotation.set(-.04-pitch*.4-.08*up+.20*palms+.10*bow+.10*lean,look*.40,0,'YXZ');
   B.cabeca.rotation.set(-.03-pitch*.3-.16*up+.28*palms+.20*bow+.08*lean+(s==='rest'?.16*span(T0,0,.4,1.9,2.5):0),look*.45,.05*palms*sin(t*.9),'YXZ');
   const w=-sin(phase*2*PI+PI/2); // braço contrário à perna
   for(const [n,k] of [['E',1],['D',-1]]){B['braco'+n].rotation.set(-pitch*.7-.26*stride*w*k-.05+.08*stride-.06*up,0,k*(.03+.10*up+.01*breath));B['antebraco'+n].rotation.set(-.16-.06*stride-.10*up,0,0);B['mao'+n].rotation.set(-.08,0,0);}
   root.updateMatrixWorld(true);root.getWorldQuaternion(rootTurn);
   if(palms>0)for(const n of ['E','D']){
    const k=n==='E'?1:-1;wrist.set(k*(.062+.006*sin(t*1.3)),.640+.012*sin(t*1.1+k),.175);root.localToWorld(wrist);
    reach(n,wrist,V(k*.8,-1,-.35).applyQuaternion(rootTurn),palms);B['mao'+n].rotation.set(-.08-.25*palms+.30*palms*sin(t*1.7+k),-k*1.35*palms,0);
   }
   // O chapéu manda no gesto: sai da cabeça, para no peito, vai ao lugar. A mão direita segue a aba.
   root.updateMatrixWorld(true);B.cabeca.getWorldQuaternion(headTurn);headAt.copy(hatRest);B.cabeca.localToWorld(headAt);hatAt.copy(headAt);hatTurn.copy(headTurn);
   const grab=smooth((a.hat??0)/.42),take=smooth(((a.hat??0)-.42)/.58),down=a.down??0,drop=smooth(down/.66);
   if(take>0){
    wrist.set(-.012,.615,.150).applyAxisAngle(y.set(1,0,0),pitch*.5);root.localToWorld(wrist);chestTurn.copy(rootTurn).multiply(q.setFromEuler(new T.Euler(1.28,0,.10)));
    hatAt.lerp(wrist,take);hatTurn.slerp(chestTurn,take);const arc=sin(take*PI);hatAt.addScaledVector(y.set(-.10,.045,.07).applyQuaternion(rootTurn),arc);
   }
   if(drop>0&&peg){hatAt.lerp(wrist.set(peg.x,peg.y,peg.z),drop);hatAt.y+=sin(drop*PI)*.05;hatTurn.slerp(q.setFromAxisAngle(y.set(0,1,0),peg.yaw),drop);}
   B.chapeu.position.copy(hatAt);B.cabeca.worldToLocal(B.chapeu.position);B.chapeu.quaternion.copy(toHead.copy(headTurn).invert()).multiply(hatTurn);
   const hold=grab*(1-smooth((down-.68)/.30));
   if(hold>.002){
    wrist.set(-.122,-.045+.03*take,.03).applyQuaternion(hatTurn).add(hatAt);reach('D',wrist,V(-.9,-.55-.3*take,-.25).applyQuaternion(rootTurn),hold);
    B.maoD.rotation.set(-.35*hold*(1-take)-.25*hold*take,0,.55*hold);
   }
   // Parado de chapéu na mão, a outra pende; andando até lá, continua junto do peito.
   return R;
  }};
}
// Passagem da luz: quem está acima da linha é um; abaixo, o outro. A linha é irregular e acesa.
function sunlit(m,side,u,key){
 m.customProgramCacheKey=()=>key;
 m.onBeforeCompile=s=>{
  Object.assign(s.uniforms,u);
  s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 vDawn;').replace('#include <project_vertex>','#include <project_vertex>\nvDawn=(modelMatrix*vec4(transformed,1.)).xyz;');
  s.fragmentShader=s.fragmentShader.replace('#include <common>',`#include <common>
varying vec3 vDawn;uniform float dawnCut,dawnGone,dawnWarm;const float dawnBody=${side<0?'.0':'.26'};
float dawnHash(vec3 p){p=fract(p*.3183+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
float dawnGrain(vec3 p){return .6*dawnHash(floor(p*34.))+.4*dawnHash(floor(p*71.)+5.);}`)
   .replace('#include <clipping_planes_fragment>',`#include <clipping_planes_fragment>
float dawnN=dawnGrain(vDawn),dawnD=(vDawn.y-dawnCut+(dawnN-.5)*.17)*${side.toFixed(1)};if(dawnD<0.||dawnGone>0.&&dawnN*.9<dawnGone)discard;`)
   .replace('#include <emissivemap_fragment>',`#include <emissivemap_fragment>
{float rim=pow(1.-clamp(abs(dot(normalize(normal),normalize(vViewPosition))),0.,1.),2.);totalEmissiveRadiance+=diffuseColor.rgb*vec3(1.,.80,.58)*dawnBody+vec3(1.,.62,.28)*(rim*.20*dawnWarm+1.5*smoothstep(.10,0.,dawnD)*step(.001,dawnWarm))+vec3(1.,.78,.45)*1.3*smoothstep(.14,0.,dawnN*.9-dawnGone)*step(.001,dawnGone);}
${side<0?'totalEmissiveRadiance+=vec3(.045,.06,.09)*pow(1.-clamp(abs(dot(normalize(normal),normalize(vViewPosition))),0.,1.),2.)*(1.-dawnWarm);':''}`);
 };
 return m;
}
function glowMap(){const N=32,d=new Uint8Array(N*N*4);for(let j=0;j<N;j++)for(let i=0;i<N;i++){const r=Math.hypot(i-15.5,j-15.5)/16,o=(j*N+i)*4;d[o]=d[o+1]=d[o+2]=Math.round(255*clamp(1-r)**2);d[o+3]=255;}const m=new T.DataTexture(d,N,N);m.magFilter=m.minFilter=T.LinearFilter;m.needsUpdate=true;return m;}
const soft=()=>soft.map??=glowMap(),additive=o=>({map:soft(),blending:T.AdditiveBlending,transparent:true,depthWrite:false,fog:false,toneMapped:false,...o});
export function createDawnVisitView(scene,{ground}){
 const u={dawnCut:{value:9},dawnGone:{value:0},dawnWarm:{value:0}};let v=null,time=0;
 function build(){
  const mat=o=>new T.MeshStandardMaterial({vertexColors:true,roughness:.92,metalness:0,flatShading:true,...o});
  // side: -1 fica abaixo da linha de luz; 1, acima.
  const before=createFigureRig(sunlit(mat({color:new T.Color(1.3,1.3,1.3)}),-1,u,'amanhecer-a')),after=createDwellerRig(sunlit(mat({color:new T.Color(1.12,1.12,1.12)}),1,u,'amanhecer-b'));
  before.root.name='Vulto ao amanhecer';after.root.name='Homem de chapéu';
  const n=70,pos=new Float32Array(n*3),g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(pos,3));
  const dust=new T.Points(g,new T.PointsMaterial(additive({color:0xffc070,size:.055,sizeAttenuation:true,opacity:0})));dust.name='Poeira de luz';dust.frustumCulled=false;dust.userData.noShadow=true;
  const halo=new T.Sprite(new T.SpriteMaterial(additive({color:0xffb060,opacity:0})));halo.name='Clarão';halo.userData.noShadow=true;scene.add(before.root,after.root,dust,halo);
  v={before,after,dust,halo,motes:Array.from({length:n},(_,i)=>({t:-(i/n)*2.2,x:0,y:0,z:0,a:i*2.4,s:.5+((i*37)%11)/11}))};
 }
 const hide=()=>{if(v)for(const o of [v.before.root,v.after.root,v.dust,v.halo])o.visible=false;};
 return {get view(){return v;},
  // peg: lugar do chapéu no mundo.
  update(dt,a,peg){
   time+=dt;if(!a){hide();return;}if(!v)build();
   const y=ground(a.x,a.z),turning=a.state==='turn',k=turning?smooth(a.time/6.5):a.light,wait=a.state==='wait';
   u.dawnCut.value=wait?y+9:k>=1?y-9:y+1.34-1.50*k;u.dawnWarm.value=wait?0:turning?smooth(a.time/1.2):Math.max(.25,1-(a.state==='hands'?a.time/8:1));u.dawnGone.value=a.gone;
   for(const [o,on] of [[v.before,wait||turning],[v.after,!wait]]){o.root.visible=on;if(on){o.root.position.set(a.x,y,a.z);o.root.rotation.y=a.yaw;}}
   v.before.mesh.castShadow=k<.5;v.after.mesh.castShadow=k>=.5&&a.gone<.5;
   if(wait||turning){
    v.before.pose({speed:0,state:'watch',gaze:a.gaze,bare:false,seed:a.seed},dt,time);
    // Com a luz no rosto, endireita o corpo e ergue a cabeça.
    const r=turning?smooth(a.time/1.6):0,B=v.before.B;B.peito.rotation.x-=.10*r;B.cabeca.rotation.x-=.20*r;B.pescoco.rotation.x-=.10*r;B.bracoE.rotation.z+=.10*r;B.bracoD.rotation.z-=.10*r;
   }
   if(!wait){v.after.pose(a,dt,time,peg);v.after.B.chapeu.scale.setScalar(a.down>=.7?1e-4:1);}
   // Poeira acesa subindo da linha de luz; no fim, do corpo inteiro.
   const level=turning?y+1.34-1.50*k:null,glow=turning?span(a.time,.2,1,5.6,6.5):a.gone>0?span(a.gone,0,.2,.7,1):0;let live=glow>0;
   const p=v.dust.geometry.attributes.position;
   for(const [i,m] of v.motes.entries()){
    m.t+=dt;if(m.t>2.2||m.t<dt&&m.t>=0){if(glow>0){m.t=0;const r=.07+.10*((i*53)%13)/13;m.x=a.x+cos(m.a+time)*r;m.z=a.z+sin(m.a+time)*r;m.y=Math.max(y+.04,level??y+.1+.9*((i*29)%17)/17);}else m.t=-.05;}
    const e=m.t<0?-50:m.y+m.t*.20*m.s;p.setXYZ(i,m.x+.03*sin(m.t*2+m.a),e,m.z+.03*cos(m.t*1.7+m.a));if(m.t>0)live=true;
   }
   p.needsUpdate=true;v.dust.visible=live;v.dust.material.opacity+=((glow>0?.85:0)-v.dust.material.opacity)*(1-Math.exp(-dt*2));
   v.halo.visible=glow>.01;v.halo.material.opacity=.34*glow*(turning?smooth((level-y+.25)/.5):1);v.halo.position.set(a.x,Math.max(y+.34,level??y+.55),a.z);v.halo.scale.set(1.15,turning?.62:1.3,1);
  }};
}
// O que fica: um chapéu junto à porta, e luz e flores frescas numa lápide. Permanente, e sem função.
export function createDawnTraces(scene,{hat=null,grave=null}){
 const root=new T.Group();root.name='Depois do amanhecer';scene.add(root);let flame=null,halo=null,time=0;
 const mat=()=>new T.MeshStandardMaterial({vertexColors:true,flatShading:true,roughness:.92});
 let cap=null;
 if(hat){
  const src=animalRig((registerAnimal('dweller',morador,[.4,.5]),'dweller'),mat(),true).mesh.geometry,id=morador.bones.findIndex(b=>b[0]==='chapeu'),at=morador.bones[id][2],ix=src.index,skin=src.attributes.skinIndex,pos=src.attributes.position,col=src.attributes.color,P=[],C=[],n=ix?ix.count:pos.count,pick=i=>ix?ix.getX(i):i;
  for(let i=0;i<n;i+=3){const f=[pick(i),pick(i+1),pick(i+2)];if(f.some(j=>skin.getX(j)!==id))continue;for(const j of f){P.push(pos.getX(j)-at[0],pos.getY(j)-at[1],pos.getZ(j)-at[2]);C.push(col.getX(j),col.getY(j),col.getZ(j));}}
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('color',new T.Float32BufferAttribute(C,3));g.computeVertexNormals();
  const m=mat();m.color.setScalar(.95);cap=new T.Mesh(g,m);cap.name='Chapéu';cap.position.set(hat.x,hat.y,hat.z);cap.rotation.y=hat.yaw;cap.castShadow=cap.receiveShadow=true;root.add(cap);
 }
 if(grave){
  const g=new T.Group();g.name='Lápide cuidada';g.position.set(grave.x,grave.y,grave.z);g.rotation.y=grave.yaw??0;root.add(g);
  const bytes=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0)),lamp=new T.Group();lamp.name='Lanterna';lamp.position.set(-.55,.246,-.50);lamp.rotation.y=.5;g.add(lamp);
  for(const [name,m] of [['Lantern',new T.MeshStandardMaterial({vertexColors:true,roughness:.9,emissive:0xffa64a,emissiveIntensity:.06})],['Glass',new T.MeshStandardMaterial({vertexColors:true,roughness:.25,transparent:true,opacity:.42,depthWrite:false})],['Flame',new T.MeshBasicMaterial({vertexColors:true,toneMapped:false,fog:false})]]){
   const [,p,c]=marker[name],raw=new Int16Array(bytes(p).buffer),rgb=bytes(c),pos=Float32Array.from(raw,n=>n/30000),col=new Float32Array(rgb.length),t=new T.Color(),b=new T.BufferGeometry();
   for(let i=0;i<rgb.length;i+=3)t.setRGB(rgb[i]/255,rgb[i+1]/255,rgb[i+2]/255,T.SRGBColorSpace).toArray(col,i);
   b.setAttribute('position',new T.BufferAttribute(pos,3));b.setAttribute('color',new T.BufferAttribute(col,3));b.computeVertexNormals();const o=new T.Mesh(b,m);o.name=name==='Flame'?'Chama':name==='Glass'?'Vidro':'Corpo da lanterna';lamp.add(o);if(name==='Flame')flame=o;
  }
  halo=new T.Sprite(new T.SpriteMaterial(additive({color:0xffa64a,opacity:.3})));halo.position.y=marker.flame;halo.userData.noShadow=true;lamp.add(halo);
  // Ramo de flores do campo, recém-colhidas, deitado sobre a terra.
  const P=[],C=[],put=(geo,hex,m)=>{const q=(geo.index?geo.toNonIndexed():geo).applyMatrix4(m),a=q.attributes.position,t=new T.Color(hex);for(let i=0;i<a.count;i++){P.push(a.getX(i),a.getY(i),a.getZ(i));const k=1+.10*sin(Math.floor(i/3)*12.9);C.push(t.r*k,t.g*k,t.b*k);}};
  const from=V(),to=V(),d=V(),Q=new T.Quaternion();
  for(let i=0;i<11;i++){
   const f=(i-5)/5;from.set(.03*f,0,0);to.set(.135*f,.27+.07*cos(i*2.3)-.05*f*f,.03*sin(i*4.1)-.02);d.subVectors(to,from);const L=d.length();Q.setFromUnitVectors(V(0,1,0),d.normalize());
   put(new T.CylinderGeometry(.0042,.0055,L,4),0x5c7f3c,new T.Matrix4().compose(from.clone().addScaledVector(d,L/2),Q,V(1,1,1)));
   const hue=[0xf4f0e2,0xf2c53d,0x8f7fc9][i%3];
   for(let j=0;j<6;j++){const a=j*PI/3+i;put(new T.ConeGeometry(.0115,.036,4),hue,new T.Matrix4().compose(to.clone().add(V(cos(a)*.019,.004,sin(a)*.019).applyQuaternion(Q)),Q.clone().multiply(new T.Quaternion().setFromEuler(new T.Euler(0,-a,-1.25))),V(1,1,.6)));}
   put(new T.IcosahedronGeometry(.0095,0),i%3===1?0x8a5a22:0xe8b030,new T.Matrix4().makeTranslation(to.x,to.y+.006,to.z));
   if(i%2)put(new T.ConeGeometry(.010,.07,3),0x6d9147,new T.Matrix4().compose(from.clone().addScaledVector(d,L*.5).add(V(.012*(f>0?1:-1),0,.008)),Q.clone().multiply(new T.Quaternion().setFromEuler(new T.Euler(0,0,f>0?-.6:.6))),V(1,1,.4)));
  }
  put(new T.TorusGeometry(.030,.008,5,9),0xb1833f,new T.Matrix4().makeTranslation(0,.085,0).multiply(new T.Matrix4().makeRotationX(PI/2)));
  const b=new T.BufferGeometry();b.setAttribute('position',new T.Float32BufferAttribute(P,3));b.setAttribute('color',new T.Float32BufferAttribute(C,3));b.computeVertexNormals();
  const o=new T.Mesh(b,mat());o.name='Flores frescas';o.position.set(.03,.085,-.36);o.rotation.set(-1.38,0,.22);o.scale.setScalar(1.1);o.castShadow=true;g.add(o);
 }
 return {root,cap,
  update(dt,night){time+=dt;if(!flame)return;const k=1+.05*sin(time*9.1)+.04*sin(time*14.3);flame.scale.set(1,k,1);halo.material.opacity=(.14+.55*night)*k;halo.scale.setScalar(.30+.55*night);}
 };
}
