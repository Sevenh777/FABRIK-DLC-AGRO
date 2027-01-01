import * as T from 'three';
import {parts} from './modelos/lavagem.js?v=001';

// Posto de lavagem da oficina, pela referência do proprietário. Origem no centro da laje, frente em +z, modelo em metros.
const M=1/1.86,TOP=.085*M,DROPS=220,STREAMS=11,UP=new T.Vector3(0,1,0);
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
const NOISE=`float h2(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float n2(vec2 x){vec2 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y);}
`,END='\n#include <tonemapping_fragment>\n#include <colorspace_fragment>\n}';
// Jato: fios de água que saem finos do bico e abrem em leque, mais uma névoa larga em volta.
function buildJet(){
 const pos=[],info=[],index=[],SEG=14;
 for(let k=0;k<=STREAMS;k++){const base=pos.length/3;for(let i=0;i<=SEG;i++)for(const s of [-1,1]){pos.push(s,i/SEG,0);info.push(k===STREAMS?0:k/(STREAMS-1)*2-1,k===STREAMS?1:0,k*7.31);}for(let i=0;i<SEG;i++){const a=base+i*2;index.push(a,a+1,a+2,a+1,a+3,a+2);}}
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('info',new T.Float32BufferAttribute(info,3));g.setIndex(index);
 const uniforms={uFrom:{value:new T.Vector3()},uTo:{value:new T.Vector3()},uFan:{value:new T.Vector3()},uSpread:{value:.1},uTime:{value:0},uPower:{value:0},uLight:{value:1}};
 const mat=new T.ShaderMaterial({uniforms,transparent:true,depthWrite:false,side:T.DoubleSide,
  vertexShader:`attribute vec3 info;uniform vec3 uFrom,uTo,uFan;uniform float uSpread,uTime;varying vec3 vJet;varying float vLong,vSeed;
void main(){float v=position.y;vec3 end=uTo+uFan*info.x*uSpread*.72;vec3 p=mix(uFrom,end,v);float len=distance(uFrom,end);
 p.y+=.030*len*v*(1.-v)*2.;
 p+=uFan*sin(uTime*38.+info.z+v*9.)*.010*v;
 float w=mix(mix(.0045,uSpread*.20,pow(v,.85)),mix(.010,uSpread*1.05,v),info.y);
 vec3 dir=normalize(end-uFrom),side=cross(dir,p-cameraPosition);side/=max(length(side),1e-4);
 p+=side*position.x*w;vJet=vec3(position.x,v,info.y);vLong=v*len;vSeed=info.z;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}`,
  fragmentShader:`uniform float uTime,uPower,uLight;varying vec3 vJet;varying float vLong,vSeed;
${NOISE}void main(){float edge=1.-vJet.x*vJet.x,v=vJet.y;
 float run=n2(vec2(vJet.x*1.6+vSeed,vLong*9.-uTime*42.)),fine=n2(vec2(vJet.x*5.+vSeed*3.,vLong*26.-uTime*88.));
 float solid=edge*mix(.92,smoothstep(.22,.80,run*.62+fine*.5),smoothstep(.06,.55,v));
 float a=mix(solid*mix(.95,.50,v),edge*edge*(.05+.20*v)*(.45+.9*run),vJet.z);
 a*=smoothstep(0.,.02,v)*(1.-.35*smoothstep(.9,1.,v))*uPower;if(a<.004)discard;
 vec3 c=mix(vec3(.60,.79,.90),vec3(1.),clamp(solid*1.15*(1.-vJet.z)+.35*fine,0.,1.));
 gl_FragColor=vec4(c*uLight,a);${END}`});
 const mesh=new T.Mesh(g,mat);mesh.frustumCulled=false;mesh.renderOrder=12;return {mesh,uniforms};
}
// Respingos: gotas esticadas no sentido em que voam e névoa macia que se abre e some.
function buildSplash(){
 const g=new T.InstancedBufferGeometry(),q=new T.PlaneGeometry(2,2);g.index=q.index;g.setAttribute('position',q.attributes.position);
 const at=new T.InstancedBufferAttribute(new Float32Array(DROPS*3),3),speed=new T.InstancedBufferAttribute(new Float32Array(DROPS*3),3),look=new T.InstancedBufferAttribute(new Float32Array(DROPS*4),4);
 for(const [n,a] of [['at',at],['speed',speed],['look',look]]){a.setUsage(T.DynamicDrawUsage);g.setAttribute(n,a);}
 const uniforms={uLight:{value:1}},mat=new T.ShaderMaterial({uniforms,transparent:true,depthWrite:false,
  vertexShader:`attribute vec3 at,speed;attribute vec4 look;varying vec2 vUv2;varying vec4 vLook;
void main(){vec4 c=viewMatrix*vec4(at,1.);vec2 d=(viewMatrix*vec4(speed,0.)).xy;float m=length(d);d=m>1e-4?d/m:vec2(0.,1.);
 float mist=step(.5,look.z),pull=mix(1.+min(m*1.5,2.6),1.,mist);vec2 p=position.xy*look.x;
 c.xy+=mist>.5?p:vec2(d.y,-d.x)*p.x*.62+d*p.y*pull;vUv2=position.xy;vLook=look;gl_Position=look.x>0.?projectionMatrix*c:vec4(2.,2.,2.,1.);}`,
  fragmentShader:`uniform float uLight;varying vec2 vUv2;varying vec4 vLook;
${NOISE}void main(){float r=length(vUv2);if(r>1.)discard;float a=vLook.y,mist=step(.5,vLook.z),dirt=vLook.w;
 a*=mix(smoothstep(1.,.45,r),pow(1.-r,1.6)*(.55+.75*n2(vUv2*2.6+vLook.z*17.)),mist);
 vec3 c=mix(mix(vec3(.72,.86,.94),vec3(1.),smoothstep(.7,.1,r)),vec3(.36,.22,.12),dirt);
 gl_FragColor=vec4(c*uLight,a);${END}`});
 const mesh=new T.Mesh(g,mat);mesh.frustumCulled=false;mesh.renderOrder=13;return {mesh,uniforms,at,speed,look};
}
// Água no piso: cresce durante a lavagem e vai de barrenta a limpa.
function buildPool(){
 const uniforms={uAmount:{value:0},uMud:{value:1},uTime:{value:0},uLight:{value:1}},mat=new T.ShaderMaterial({uniforms,transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2,
  vertexShader:'varying vec2 vAt;void main(){vAt=position.xz;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
  fragmentShader:`uniform float uAmount,uMud,uTime,uLight;varying vec2 vAt;
${NOISE}void main(){float n=n2(vAt*1.5+3.)*.65+n2(vAt*4.2)*.35,r=length(vAt*vec2(.92,1.)),k=smoothstep(0.,.10,uAmount*2.9-r-n*1.25);if(k<.01)discard;
 float wave=n2(vAt*9.+vec2(uTime*.7,-uTime*.5)),shine=smoothstep(.74,.92,n2(vAt*vec2(7.,15.)+uTime*.35));
 vec3 c=mix(vec3(.060,.090,.102),vec3(.105,.056,.027),clamp(uMud*.9+(n-.5)*.5,0.,1.));c+=.025*(wave-.5)+shine*vec3(.10,.12,.13);
 gl_FragColor=vec4(c*uLight,k*.55);${END}`});
 const mesh=new T.Mesh(new T.PlaneGeometry(6.5*M,5.9*M).rotateX(-Math.PI/2),mat);return {mesh,uniforms};
}
export function buildWash(scene,spot){
 const root=new T.Group(),near=new T.Group(),stand=new T.Group(),tool=new T.Group(),mat=new T.MeshStandardMaterial({vertexColors:true,roughness:.86,metalness:.03}),piece={};
 root.name='Posto de lavagem';root.position.set(spot.x,spot.y,spot.z);root.rotation.y=spot.yaw;scene.add(root);root.add(near,stand);stand.position.y=TOP;
 for(const name of ['Floor','Shell','Roof','Yard','Detail']){const m=piece[name]=new T.Mesh(shape(name),mat);m.name=name;m.position.fromArray(parts[name].pivot);m.receiveShadow=true;m.castShadow=name!=='Floor';(['Detail','Yard'].includes(name)?near:root).add(m);}
 // A pistola descansa em cima da lavadora; durante a lavagem está na mão do jogador.
 const rest=new T.Mesh(shape('Gun'),mat);rest.position.set(-2.18*M,(.085+.66)*M,2.40*M);rest.rotation.set(-.12,2.3,1.35);rest.scale.setScalar(1);near.add(rest);
 const pool=buildPool();pool.mesh.position.y=TOP+.012;pool.uniforms.uAmount.value=.42;pool.uniforms.uMud.value=.45;near.add(pool.mesh);
 const gunMat=mat.clone(),gun=new T.Mesh(shape('Gun'),gunMat),jet=buildJet(),splash=buildSplash();gun.scale.setScalar(.95);tool.add(gun,jet.mesh,splash.mesh);tool.visible=false;scene.add(tool);
 const a=new T.Vector3(),b=new T.Vector3(),m=new T.Matrix4(),q=new T.Quaternion(),side=new T.Vector3(),fan=new T.Vector3(),back=new T.Vector3(),hand=new T.Quaternion();
 const state=Array.from({length:DROPS},()=>({life:0,all:1,p:new T.Vector3(),v:new T.Vector3(),s:0,mist:0,dirt:0}));
 let model=null,next=0,time=0,power=0,carry=0;
 const drop=(p,mist,size,life,dirt)=>{const d=state[next=(next+1)%DROPS];d.life=d.all=life;d.p.copy(p);d.mist=mist;d.s=size;d.dirt=dirt;return d;};
 const local=(x,z)=>{x-=spot.x;z-=spot.z;const c=Math.cos(spot.yaw),s=Math.sin(spot.yaw);return {x:x*c-z*s,z:x*s+z*c};},world=(x,z)=>{const c=Math.cos(spot.yaw),s=Math.sin(spot.yaw);return {x:spot.x+x*c+z*s,z:spot.z-x*s+z*c};};
 return {
  root,tool,stand,local,world,top:TOP,yaw:spot.yaw,
  // Quem estiver em cima da laje ou na frente dela sai da cena enquanto outro é lavado.
  over(x,z,r=0){const q=local(x,z);return Math.abs(q.x)<3.3*M+r&&q.z>-3*M-r&&q.z<5*M+r;},
  // Veículo de ré para a parede, com espaço para dar a volta nele.
  start(copy,size){model=copy;const z=Math.max(0,-1.25*M+size.z/2);stand.position.z=z;stand.add(copy);tool.visible=true;rest.visible=false;power=0;for(const d of state)d.life=0;return z;},
  stop(){model?.removeFromParent();model=null;tool.visible=false;rest.visible=true;pool.uniforms.uMud.value=.45;},
  // aim: ponto no mundo; hit: bateu na lataria; dirt: 0 água limpa, 1 barro saindo; part: quanto já foi lavado.
  update(dt,camera,aim,{on=false,hit=false,dirt=0,radius=.3,part=0,light=1,step=0}={}){
   if(!tool.visible)return;
   time+=dt;power+=((on?1:0)-power)*Math.min(1,dt*(on?16:11));
   const tall=camera.aspect<1,kick=power*.006;
   a.set((tall?.085:.17)+Math.sin(step)*.004,-.155+Math.abs(Math.cos(step))*.005,-.30+kick).applyMatrix4(camera.matrixWorld);gun.position.copy(a);
   gun.position.x+=(Math.random()-.5)*.0022*power;gun.position.y+=(Math.random()-.5)*.0022*power;
   m.lookAt(aim,a,UP);q.setFromRotationMatrix(m);hand.slerp(q,Math.min(1,dt*22));if(Math.abs(hand.dot(q))<.8)hand.copy(q);gun.quaternion.copy(hand);gunMat.color.setScalar(Math.max(.75,light));
   b.set(0,0,.625*M*.95).applyQuaternion(gun.quaternion).add(gun.position);back.subVectors(b,aim).normalize();
   fan.set(1,0,0).applyQuaternion(gun.quaternion);side.crossVectors(back,fan).normalize();
   const J=jet.uniforms;jet.mesh.visible=power>.02;J.uFrom.value.copy(b);J.uTo.value.copy(aim);J.uFan.value.copy(fan);J.uSpread.value=radius*.62;J.uTime.value=time;J.uPower.value=power;J.uLight.value=light;splash.uniforms.uLight.value=light;
   if(on&&hit){
    carry+=dt*210;const n=Math.min(12,Math.floor(carry));carry-=n;
    for(let i=0;i<n;i++){
     const u=(Math.random()*2-1)*radius*.55;a.copy(aim).addScaledVector(fan,u).addScaledVector(back,.03);
     if(i%4===0){const d=drop(a,1,radius*(.28+.3*Math.random()),.45+.4*Math.random(),dirt*.55);d.v.copy(back).multiplyScalar(.5+.6*Math.random()).addScaledVector(fan,u*2.2);d.v.y+=.35+.5*Math.random();}
     else if(i%4===1){const d=drop(a,0,.0045+.005*Math.random(),.7,Math.random()<dirt?.9:0);d.v.set((Math.random()-.5)*.3,-.5-Math.random()*.5,(Math.random()-.5)*.3).addScaledVector(back,.2);}
     else{const d=drop(a,0,.0035+.0065*Math.random(),.28+.4*Math.random(),Math.random()<dirt?.9:0),t=Math.random()*Math.PI*2;d.v.copy(back).multiplyScalar(.5+1.5*Math.random()).addScaledVector(fan,Math.cos(t)*(1+Math.random()*1.6)).addScaledVector(side,Math.sin(t)*(1+Math.random()*1.6));d.v.y+=.7;}
    }
   }
   const floor=spot.y+TOP+.01;
   state.forEach((d,i)=>{
    let s=0,alpha=0;
    if(d.life>0){
     d.life-=dt;const k=Math.max(0,d.life/d.all);
     if(d.mist){d.v.multiplyScalar(1-Math.min(1,dt*2.6));d.v.y-=.5*dt;s=d.s*(1+1.9*(1-k));alpha=.30*k*Math.min(1,(1-k)*9);}
     else{d.v.y-=5.3*dt;s=d.s;alpha=.92*Math.min(1,k*3);}
     d.p.addScaledVector(d.v,dt);if(d.p.y<floor&&!d.mist){d.p.y=floor;d.v.set(0,0,0);d.life=Math.min(d.life,.06);}
     if(d.life<=0)s=0;
    }
    splash.at.setXYZ(i,d.p.x,d.p.y,d.p.z);splash.speed.setXYZ(i,d.v.x,d.v.y,d.v.z);splash.look.setXYZW(i,s,alpha,d.mist,d.dirt);
   });
   splash.at.needsUpdate=splash.speed.needsUpdate=splash.look.needsUpdate=true;
   const P=pool.uniforms;P.uTime.value=time;P.uLight.value=light;const full=.42+.5*part;P.uAmount.value+=(full-P.uAmount.value)*Math.min(1,dt*.9);P.uMud.value=.45+.5*Math.sin(Math.PI*Math.min(1,part*1.1))-.25*part;
  },
  lod(camera){const d=Math.hypot(camera.x-spot.x,camera.z-spot.z);root.visible=d<130;near.visible=d<48;piece.Detail.visible=d<26;}
 };
}
