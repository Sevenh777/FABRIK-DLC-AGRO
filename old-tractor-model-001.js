import * as T from 'three';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';

// Trator velho da cabana: utilitário amarelo enferrujado, posto aberto com teto.
// Medidas em unidades de modelo (frente +Z, altura +Y, +X é o lado esquerdo).
// O engate de três pontos fica na mesma posição do FABSE7 em relação à origem,
// para o arado, a semeadeira e a adubadora atuais servirem sem ajuste.
export const UNIT=.014, LOCK=28*Math.PI/180, BASE=99*UNIT;
// O corpo tem escala própria (cerca de 2,75 m de altura); entre-eixos de direção e engate não mudam.
export const OLD_SCALE=.85;
export const HITCH=Object.freeze({pivot:[0,26,-58],socket:19});
const pi=Math.PI,clamp=T.MathUtils.clamp;
// Tinta e ferro levam a textura de ferrugem; a cor do vértice só escurece ou tinge.
const PAINT=0xffffff,PAINT_SHADE=0xbdb3a6,PAINT_DARK=0x8f8476,WEIGHT=0xb4704e,
 IRON=0x6a6158,DARK=0x4b433b,BLACK=0x2c2926,STEEL=0x9a9286,RUBBER=0x403a35,LUG=0x4a433d,
 WIRE=0xb0281a,VINYL=0x4a3426,HOSE=0x26231f,DIAL=0xe2dccb;
// Ruído que emenda nas bordas, para a textura repetir sem costura.
function dice(seed){let s=seed>>>0;return ()=>{s=s+0x6D2B79F5>>>0;let t=Math.imul(s^s>>>15,1|s);t^=t+Math.imul(t^t>>>7,61|t);return ((t^t>>>14)>>>0)/4294967296;};}
function textures(){
 const S=256,r=dice(71),table=Float32Array.from({length:4096},r),soft=t=>t*t*(3-2*t),mix=(a,b,t)=>a+(b-a)*t;
 const noise=(x,y,nx,ny,o)=>{x*=nx;y*=ny;const i=Math.floor(x),j=Math.floor(y),u=soft(x-i),v=soft(y-j),
  q=(a,b)=>table[(((a%nx)+nx)%nx*37+(((b%ny)+ny)%ny)*131+o*517)&4095];
  return mix(mix(q(i,j),q(i+1,j),u),mix(q(i,j+1),q(i+1,j+1),u),v);};
 const fbm=(x,y,o)=>noise(x,y,2,2,o)*.48+noise(x,y,5,5,o+1)*.27+noise(x,y,11,11,o+2)*.16+noise(x,y,26,26,o+3)*.09;
 const make=pixel=>{
  const px=new Uint8Array(S*S*4);
  for(let j=0;j<S;j++)for(let i=0;i<S;i++){const c=pixel(i/S,j/S,r()),o=(j*S+i)*4;px[o]=c[0];px[o+1]=c[1];px[o+2]=c[2];px[o+3]=255;}
  const t=new T.DataTexture(px,S,S);
  t.wrapS=t.wrapT=T.RepeatWrapping;t.magFilter=T.LinearFilter;t.minFilter=T.LinearMipmapLinearFilter;
  t.generateMipmaps=true;t.anisotropy=4;t.colorSpace=T.SRGBColorSpace;t.needsUpdate=true;return t;
 };
 const byte=v=>Math.max(0,Math.min(255,v|0));
 // Tinta amarela desbotada, lascada, com manchas e escorridos de ferrugem.
 const paint=make((x,y,g)=>{
  const n=fbm(x,y,1),drip=noise(x,y,17,3,9),fade=noise(x,y,2,2,13),grain=noise(x,y,64,64,17),grime=noise(x,y,5,5,23);
  const m=n*.92+(drip-.5)*.14,rust=soft(clamp((m-.415)/.07,0,1)),edge=Math.exp(-(((m-.415)/.028)**2));
  const pr=162+30*fade-14*grain+6*g,pg=117+26*fade-12*grain+5*g,pb=48+18*fade-6*grain;
  const deep=noise(x,y,9,9,21),pit=g>.94?.6:1;
  const rr=(92+52*deep)*pit,rg=(48+28*deep)*pit,rb=(26+13*deep)*pit;
  const k=(1-.45*edge)*(.8+.2*grime);
  return [byte(mix(pr,rr,rust)*k),byte(mix(pg,rg,rust)*k),byte(mix(pb,rb,rust)*k)];
 });
 // Ferro e borracha: encardido neutro com ferrugem alaranjada nas manchas.
 const metal=make((x,y,g)=>{
  const n=fbm(x,y,31),streak=noise(x,y,30,3,41),spot=soft(clamp((n*.8+streak*.3-.5)/.12,0,1));
  const base=168+64*noise(x,y,9,9,45)+10*g;
  return [byte(mix(base,206,spot)),byte(mix(base*.97,122,spot)),byte(mix(base*.92,76,spot))];
 });
 // Mancha macia para a fumaça e o brilho dos faróis.
 const puff=(S2,rough)=>{
  const px=new Uint8Array(S2*S2*4);
  for(let j=0;j<S2;j++)for(let i=0;i<S2;i++){
   const dx=(i+.5)/S2*2-1,dy=(j+.5)/S2*2-1,d=Math.hypot(dx,dy),o=(j*S2+i)*4;
   const a=Math.max(0,1-d)**1.6*(rough?.62+.38*noise(i/S2,j/S2,6,6,51):1);
   px[o]=px[o+1]=px[o+2]=255;px[o+3]=byte(a*255);
  }
  const t=new T.DataTexture(px,S2,S2);t.magFilter=T.LinearFilter;t.minFilter=T.LinearFilter;t.needsUpdate=true;return t;
 };
 return {paint,metal,smoke:puff(64,true),glow:puff(32,false)};
}
export function createOldTractor(scene,scale=1.03,{smoke:smokeOn=true}={}){
 const batches=new Map(),meshes=[],rand=dice(1957),tex=textures();
 const paint=new T.MeshStandardMaterial({vertexColors:true,map:tex.paint,bumpMap:tex.paint,bumpScale:.9,roughness:.84,metalness:.14,flatShading:true});
 const metal=new T.MeshStandardMaterial({vertexColors:true,map:tex.metal,bumpMap:tex.metal,bumpScale:.6,roughness:.9,metalness:.22,flatShading:true});
 const chrome=new T.MeshStandardMaterial({color:0xb9b3a6,roughness:.32,metalness:.78,flatShading:true});
 const lamp=off=>new T.MeshBasicMaterial({color:off});
 const lamps={front:lamp(0x6f6a56),work:lamp(0x77786e),tail:lamp(0x5a1610),reverse:lamp(0x8a8a80),amber:lamp(0x8a4710),dash:lamp(0x2f3a30)};
 function group(parent,name,x=0,y=0,z=0){const g=new T.Group();g.name=name;g.position.set(x,y,z);parent.add(g);return g;}
 const root=group(scene,'Trator velho da cabana'),frame=group(root,'chassi');
 root.scale.setScalar(scale);frame.scale.setScalar(UNIT*OLD_SCALE);
 root.userData.vehicleName=root.name;
 const a=new T.Vector3(),b=new T.Vector3(),c=new T.Vector3();
 // Coordenadas de textura projetadas pela face, com a mesma densidade em todas as peças.
 function project(g){
  const p=g.attributes.position,uv=new Float32Array(p.count*2);
  for(let i=0;i<p.count;i+=3){
   a.fromBufferAttribute(p,i);b.fromBufferAttribute(p,i+1);c.fromBufferAttribute(p,i+2);
   const n=b.clone().sub(a).cross(c.clone().sub(a)),ax=Math.abs(n.x),ay=Math.abs(n.y),az=Math.abs(n.z);
   for(let k=0;k<3;k++){
    const v=k===0?a:k===1?b:c,[u,w]=ax>=ay&&ax>=az?[v.z,v.y]:ay>=az?[v.x,v.z]:[v.x,v.y];
    uv[(i+k)*2]=u/46;uv[(i+k)*2+1]=w/46;
   }
  }
  g.setAttribute('uv',new T.BufferAttribute(uv,2));
 }
 function put(p,color,g,x=0,y=0,z=0,rx=0,ry=0,rz=0,m=metal){
  if(color?.isMaterial){m=color;color=0;}
  if(g.index){const h=g.toNonIndexed();g.dispose();g=h;}
  g.deleteAttribute('uv');g.rotateX(rx).rotateY(ry).rotateZ(rz).translate(x,y,z);
  if(!g.attributes.normal)g.computeVertexNormals();
  project(g);
  const rgb=new T.Color(color),arr=new Float32Array(g.attributes.position.count*3);
  for(let i=0;i<arr.length;i+=3)rgb.toArray(arr,i);
  g.setAttribute('color',new T.BufferAttribute(arr,3));
  if(!m.vertexColors)g.deleteAttribute('color');
  if(!batches.has(p))batches.set(p,new Map());
  const batch=batches.get(p);if(!batch.has(m))batch.set(m,[]);batch.get(m).push(g);
 }
 const mat=c=>c?.isMaterial?c:c===PAINT||c===PAINT_SHADE||c===PAINT_DARK||c===WEIGHT?paint:metal;
 const box=(p,col,x,y,z,w,h,d,rx=0,ry=0,rz=0)=>put(p,col,new T.BoxGeometry(w,h,d),x,y,z,rx,ry,rz,mat(col));
 const cyl=(p,col,x,y,z,r,h,axis='y',n=12,r2=r)=>put(p,col,new T.CylinderGeometry(r,r2,h,n),x,y,z,axis==='z'?pi/2:0,0,axis==='x'?pi/2:0,mat(col));
 const shiny=(p,x,y,z,r,h,axis='y',n=10)=>put(p,0,new T.CylinderGeometry(r,r,h,n),x,y,z,axis==='z'?pi/2:0,0,axis==='x'?pi/2:0,chrome);
 const up=new T.Vector3(0,1,0);
 function rod(p,col,from,to,r,n=8){
  const A=new T.Vector3(...from),B=new T.Vector3(...to),v=B.clone().sub(A);
  put(p,col,new T.CylinderGeometry(r,r,v.length(),n).applyQuaternion(new T.Quaternion().setFromUnitVectors(up,v.normalize())),...A.lerp(B,.5).toArray(),0,0,0,mat(col));
 }
 // Seções de oito lados ao longo de Z: [z, meia largura, base, topo, chanfro].
 function loft(p,col,...rows){
  const pos=[];let last;
  for(const [z,w,lo,hi,k] of rows){
   const ring=[[-w+k,lo],[w-k,lo],[w,lo+k],[w,hi-k],[w-k,hi],[-w+k,hi],[-w,hi-k],[-w,lo+k]].map(([x,y])=>[x,y,z]);
   if(last)for(let i=0;i<8;i++){const j=(i+1)%8;pos.push(...last[i],...last[j],...ring[i],...last[j],...ring[j],...ring[i]);}
   if(!last||z===rows.at(-1)[0])for(let i=1;i<7;i++)pos.push(...ring[0],...ring[last?i:i+1],...ring[last?i+1:i]);
   last=ring;
  }
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.computeVertexNormals();put(p,col,g,0,0,0,0,0,0,mat(col));
 }
 // ---------- Chassi rígido: eixos, carcaça da transmissão, rodas e engate ----------
 const cabin=group(frame,'corpo vibrante'),axle=group(frame,'eixo oscilante',0,18,58);
 const drive=[];
 for(const front of [false,true]){
  const r=front?18:32,w=front?8.5:15,x=front?27:31;
  for(const s of [-1,1]){
   const hub=group(front?axle:frame,front?'manga de direção':'cubo traseiro',s*x,front?0:r,front?0:-41);
   const wheel=group(hub,front?'roda dianteira':'roda traseira');
   drive.push({hub,wheel,s,r,front});
   const half=w/2,f=r*(front?.52:.6);
   // Pneu: perfil arredondado e banda gasta; garras em V no traseiro, frisos no dianteiro.
   const profile=front?[[f,-half+.3],[r-2.4,-half],[r-.8,-half+1.6],[r,-1.4],[r,1.4],[r-.8,half-1.6],[r-2.4,half],[f,half-.3],[f,-half+.3]]
    :[[f,-half+.4],[r-4,-half],[r-1.4,-half+2.2],[r-1.4,half-2.2],[r-4,half],[f,half-.4],[f,-half+.4]];
   put(wheel,RUBBER,new T.LatheGeometry(profile.map(([u,v])=>new T.Vector2(u,v)),front?22:26),0,0,0,0,0,pi/2);
   if(front){
    for(const v of [-2.6,0,2.6])put(wheel,LUG,new T.TorusGeometry(r-.25,.55,4,22),v,0,0,0,pi/2);
   }else for(let i=0;i<20;i++)for(const k of [-1,1]){
    const lug=new T.BoxGeometry(half*1.02,3.4,3.3);
    lug.rotateY(k*.58).translate(k*half*.47,r-1.5,0).rotateX((i+(k>0?.5:0))*pi/10);
    put(wheel,LUG,lug);
   }
   // Aro: disco amarelo enferrujado, cubo e porcas; o dianteiro tem calota abaulada.
   const face=s*(half-.8);
   cyl(wheel,PAINT_DARK,0,0,0,f+.2,w-1.6,'x',22);
   put(wheel,PAINT,new T.TorusGeometry(f-.5,.9,6,22),face,0,0,0,pi/2,0,paint);
   cyl(wheel,PAINT,face-s*.6,0,0,f-.7,1,'x',22);
   cyl(wheel,PAINT_SHADE,face+s*.2,0,0,f*.46,1.6,'x',14);
   cyl(wheel,IRON,face+s*1.1,0,0,f*.26,front?3.2:2.6,'x',10);
   if(front)put(wheel,DARK,new T.SphereGeometry(f*.26,8,4,0,pi*2,0,pi/2),face+s*2.7,0,0,0,0,-s*pi/2);
   const holes=front?5:8;
   for(let i=0;i<holes;i++)cyl(wheel,STEEL,face+s*1.2,Math.cos(i*2*pi/holes)*f*.36,Math.sin(i*2*pi/holes)*f*.36,front?.6:.8,1.2,'x',6);
   if(!front)for(let i=0;i<6;i++)cyl(wheel,DARK,face+s*.5,Math.cos(i*pi/3+.3)*f*.74,Math.sin(i*pi/3+.3)*f*.74,1.5,1.4,'x',8);
   cyl(wheel,BLACK,face,f*.82,0,.45,2,'x',6);
   if(front){
    rod(hub,IRON,[-s*4,-4,0],[-s*4,5,0],1.3);
    rod(hub,IRON,[-s*4,-1,0],[-s*4,-1,-7],.9);
   }
  }
 }
 // Eixo traseiro, trombetas e carcaça da transmissão.
 cyl(frame,DARK,0,32,-41,6.2,40,'x',12);
 for(const s of [-1,1]){
  cyl(frame,IRON,s*22,32,-41,3.6,7,'x',10,5.2);
  cyl(frame,DARK,s*20,32,-41,7.2,2,'x',12);
  for(let i=0;i<6;i++)cyl(frame,STEEL,s*21,32+Math.cos(i*pi/3)*5.8,-41+Math.sin(i*pi/3)*5.8,.6,1.4,'x',6);
 }
 loft(frame,IRON,[-54,11,20,44,3],[-30,12,19,44,3],[-2,10,22,42,3],[20,9.5,24,42,3]);
 box(frame,DARK,0,32,-55,24,22,3);
 for(let i=0;i<5;i++)box(frame,STEEL,-9+i*4.5,43.8,-40,1,.8,20);
 // Suporte dianteiro, eixo oscilante e direção.
 box(frame,DARK,0,27,82,17,17,22);
 box(frame,IRON,0,22,62,14,6,22);
 cyl(axle,DARK,0,0,0,2.6,52,'x',8);
 box(axle,IRON,0,-1.5,0,48,4.6,4.4);
 cyl(axle,STEEL,0,3.2,0,2.3,9,'z',8);
 for(const s of [-1,1])cyl(axle,IRON,s*24,0,0,2.3,9,'y',8);
 rod(axle,STEEL,[-23,-1,-7],[23,-1,-7],.75);
 rod(frame,IRON,[11,40,40],[23,19,57],.9);
 // ---------- Engate de três pontos, igual ao do FABSE7 ----------
 // O engate mantém o tamanho e o lugar de antes: os implementos e as partidas salvas contam com ele.
 const rear3p=group(frame,'engate traseiro');rear3p.scale.setScalar(1/OLD_SCALE);
 box(rear3p,IRON,0,31,-52,19,18,13);box(rear3p,DARK,0,41,-52,13,3,12);
 const lift=group(rear3p,'braços inferiores',...HITCH.pivot);
 const socket=group(lift,'engate_3p',0,0,-HITCH.socket);
 const upper=group(rear3p,'terceiro ponto',0,42,-58);
 const links=[],latches=[];
 const towPin=group(rear3p,'pino de reboque',0,23,-71);
 box(rear3p,DARK,0,35,-60,22,22,7);
 cyl(rear3p,BLACK,0,28,-64,4.5,4,'z',10);cyl(rear3p,STEEL,0,28,-67,2.4,5,'z',8);
 box(rear3p,IRON,0,20,-66,9,2,13);shiny(rear3p,0,22,-71,1.35,6);
 rod(upper,IRON,[0,0,0],[0,0,-19],1.2);
 cyl(upper,DARK,0,0,-8,1.7,9,'z',8);
 cyl(upper,STEEL,0,0,-19,1.9,4,'x',8);
 cyl(rear3p,DARK,0,48.5,-52,2.6,26,'x',8);box(rear3p,DARK,0,45,-52,20,3,7);
 for(const s of [-1,1]){
  box(rear3p,IRON,s*10,37,-62,4,16,5);
  for(let j=0;j<2;j++)cyl(rear3p,j?WIRE:STEEL,s*(4+j*3),39,-65,1.13,3,'z',8);
  box(rear3p,IRON,s*10,48,-57.5,3,3.4,11);rod(rear3p,IRON,[s*10,47,-62],[s*10,42,-67],1.55);
  box(lift,IRON,s*10,0,-9,3,3.2,19);
  cyl(lift,DARK,s*10,0,-19,2.5,3.4,'x',10);
  shiny(lift,s*10,0,-19,1.35,4,'x');
  const latch=group(lift,'trava do engate',s*10,1,-20);latches.push(latch);
  box(latch,IRON,0,1.45,0,3,3.1,1.5);box(latch,STEEL,0,3,.75,2.6,1,2.8);
  const link=group(rear3p,'cilindro hidráulico',s*10,42,-67),piston=group(link,'haste cromada');
  cyl(link,DARK,0,4,0,1.7,8,'y',10);cyl(link,STEEL,0,7.6,0,1.9,1.1,'y',10);
  shiny(piston,0,.5,0,.9,1);
  cyl(lift,STEEL,s*10,0,-13,1.4,4,'x',8);
  links.push({link,piston});
 }
 // ---------- Corpo vibrante: motor, capô, paralamas, posto e teto ----------
 // Motor exposto embaixo do capô, com cárter, alternador, motor de partida e fios.
 box(cabin,DARK,0,35,45,17,20,52);
 box(cabin,IRON,0,23,36,14,6,28);
 for(let i=0;i<4;i++)box(cabin,BLACK,0,35,24+i*13,17.4,1.2,1.4);
 cyl(cabin,STEEL,-10.5,44,77,3,4.5,'z',10);
 rod(cabin,HOSE,[-10,46,79.5],[-3,40,81],.5);
 cyl(cabin,IRON,10.2,29,22,2.6,9,'z',10);
 cyl(cabin,WIRE,-10.4,32,50,2.2,5.5,'y',10);
 box(cabin,IRON,10.4,40,48,4,7,12);
 for(let i=0;i<3;i++)rod(cabin,STEEL,[10.4,44,44+i*4],[8,49,40+i*5],.35,5);
 box(cabin,BLACK,17,50,-3,7,6,9);box(cabin,DARK,17,53.3,-3,5,.8,7);
 for(const [p,q] of [[[17,53,0],[11,32,22]],[[16,53,-5],[11,47,-9]],[[-6,56,4],[-10,44,76]]])rod(cabin,WIRE,p,q,.45,5);
 // Capô com nariz arredondado, faixa lateral de venezianas e grade frontal.
 loft(cabin,PAINT,[5,14,50,74,4],[22,14,50,73.6,4.5],[70,13.6,50,72,5],[86,13.4,48,70,6],[91,12.6,45,66,6.5]);
 for(const s of [-1,1]){
  box(cabin,PAINT_SHADE,s*14.1,56,71,.7,20,34);
  for(let i=0;i<7;i++)box(cabin,PAINT,s*14.5,47.8+i*2.7,71,.9,1.15,31.5,0,0,s*.35);
  box(cabin,PAINT_DARK,s*14.2,45.5,71,1,1.4,34.5);
  box(cabin,PAINT_DARK,s*14.05,55,40,.5,1.2,62);
  cyl(cabin,lamps.amber,s*12.8,60,88.6,1.3,1.4,'z',8);
 }
 box(cabin,BLACK,0,55.5,91.2,19.5,13,.8);
 for(let i=0;i<6;i++)box(cabin,PAINT_SHADE,0,50.2+i*2.2,91.8,19,1,1);
 box(cabin,PAINT,0,55.5,92,1.4,13,1.4);
 box(cabin,PAINT_DARK,0,62.6,91.6,17,1.2,1.2);
 box(cabin,DARK,0,47,89,25,4,6);
 // Faróis redondos embaixo da grade.
 box(cabin,DARK,0,40,90.8,23,10,2.6);
 const lenses=[];
 for(const s of [-1,1]){
  put(cabin,STEEL,new T.TorusGeometry(3.5,.75,6,16),s*5.8,40.5,92.4);
  cyl(cabin,BLACK,s*5.8,40.5,91.6,3.7,2.2,'z',14);
  cyl(cabin,lamps.front,s*5.8,40.5,92.6,3.1,.7,'z',14);
  lenses.push([s*5.8,40.5,93.4]);
 }
 // Pesos de frente e para-choque de cano.
 box(cabin,IRON,0,28,93.5,24,10,3);
 for(let i=0;i<6;i++){
  const x=-8.75+i*3.5;
  box(cabin,WEIGHT,x,28.5,99,3.1,13,10);
  box(cabin,DARK,x,36,102.5,2.4,1.4,3.2);
 }
 for(const s of [-1,1])rod(cabin,IRON,[s*12.5,23,93],[s*12.5,23,105.5],1.25);
 rod(cabin,IRON,[-12.5,23,105.5],[12.5,23,105.5],1.25);
 // Escapamento vertical com silencioso e tampa basculante; filtro de ar ao lado.
 const exhaust=group(cabin,'escapamento',9,73,36),cap=group(exhaust,'tampa do escapamento',0,47,-2.1);
 cyl(exhaust,DARK,0,3,0,2,6,'y',10);
 cyl(exhaust,BLACK,0,14,0,3.3,16,'y',12);
 for(const y of [7,21])cyl(exhaust,STEEL,0,y,0,3.6,1.1,'y',12);
 cyl(exhaust,DARK,0,34.5,0,1.9,25,'y',10);
 cyl(exhaust,BLACK,0,46.4,0,2.2,1.2,'y',10);
 cyl(cap,DARK,0,.3,2.1,2.4,.5,'y',12);
 box(cap,IRON,0,.3,.1,2,1,1);
 const tip=new T.Vector3(0,48,0);
 const filter=group(cabin,'pré-filtro de ar',-8,73,24);
 cyl(filter,DARK,0,5,0,1.6,10,'y',8);
 cyl(filter,IRON,0,13,0,3,6,'y',12);
 cyl(filter,BLACK,0,17.2,0,3.4,1.6,'y',12,2.6);
 cyl(cabin,BLACK,-4,74.4,12,2,1.6,'y',10);
 // Painel, coluna e volante.
 box(cabin,PAINT,0,64,2.5,22,28,7);
 box(cabin,PAINT_SHADE,0,78,2.5,18,2,6);
 for(const s of [-1,1]){cyl(cabin,BLACK,s*4.6,71,-1.4,2.4,.8,'z',12);cyl(cabin,DIAL,s*4.6,71,-1.9,1.9,.3,'z',12);
  box(cabin,BLACK,s*4.6+.6,71.4,-2.1,.25,1.6,.2,0,0,s*.6);}
 cyl(cabin,lamps.dash,0,65.5,-1.4,.9,.6,'z',8);
 box(cabin,BLACK,0,46,-8,39,2,34);
 for(const s of [-1,1]){box(cabin,IRON,s*16,30,-6,7,1.4,10);rod(cabin,IRON,[s*16,30.5,-6],[s*16,45,-6],.7);}
 rod(cabin,BLACK,[0,74,-1],[0,87.5,-11],1.4);
 const steering=group(cabin,'volante',0,88,-12);steering.rotation.x=.95;
 put(steering,BLACK,new T.TorusGeometry(7,.8,6,20));
 for(let i=0;i<3;i++){const g=new T.BoxGeometry(6.8,.9,.8);g.translate(3.4,0,0).rotateZ(i*2*pi/3+pi/2);put(steering,STEEL,g);}
 cyl(steering,DARK,0,0,0,1.5,1.6,'z',10);
 rod(cabin,DARK,[4,46,-6],[6.5,63,-13],.55);
 put(cabin,BLACK,new T.SphereGeometry(1.4,8,6),6.5,63.6,-13.3);
 rod(cabin,DARK,[-19,58,-34],[-15,68,-38],.45);
 put(cabin,WIRE,new T.SphereGeometry(1,6,5),-15,68.6,-38.3);
 // Assento de concha, rasgado, sobre a mola.
 cyl(cabin,DARK,0,52,-44,1.6,14,'y',8);
 rod(cabin,STEEL,[0,47,-36],[0,58,-44],.8);
 box(cabin,VINYL,0,61.5,-45,19,3,15);
 box(cabin,VINYL,0,70,-54,18,13,2.8,-.18);
 box(cabin,DARK,0,61.3,-38,16,1.2,1.5);
 box(cabin,PAINT_DARK,0,58.5,-46,20,1.2,16);
 // Paralamas largos de topo reto, com lanternas.
 for(const s of [-1,1]){
  box(cabin,PAINT,s*31,71,-42,23,2,57);
  box(cabin,PAINT,s*31,63.5,-9.4,23,2,17.5,1.05);
  box(cabin,PAINT,s*31,61.8,-75.4,23,2,22,-1.12);
  box(cabin,PAINT_SHADE,s*20,56.85,-42,1.2,29.7,61);
  box(cabin,PAINT_DARK,s*42.4,68.6,-42,1,4.6,57);
  box(cabin,BLACK,s*37,71.4,-14.2,6,3.6,3);
  box(cabin,lamps.work,s*37,71.4,-12.6,4.4,2.4,.4);
  box(cabin,lamps.amber,s*30.6,71.8,-13.9,2.8,2,.4);
  box(cabin,BLACK,s*35,59,-79,7,4.2,3);
  box(cabin,lamps.tail,s*36.4,59.2,-80.6,3.4,2.6,.4);
  box(cabin,lamps.amber,s*33.2,59.2,-80.6,1.8,2.6,.4);
  box(cabin,lamps.reverse,s*35,57.3,-80.6,5.2,.8,.4);
  for(const z of [-28,-56])cyl(cabin,STEEL,s*20.8,64,z,.7,1.2,'x',6);
 }
 // Arco de proteção com teto de chapa solto, que balança mais que o resto.
 for(const s of [-1,1]){
  box(cabin,PAINT_SHADE,s*25,95,-64,3.2,46,3.4);
  box(cabin,IRON,s*25,72.6,-64,6,1.2,6);
  rod(cabin,PAINT_DARK,[s*25,104,-64],[s*25,118.6,-44],.9);
  box(cabin,BLACK,s*25,107,-67,3.4,3.4,3);
  box(cabin,lamps.work,s*25,107,-68.6,2.6,2.6,.4);
 }
 box(cabin,PAINT_SHADE,0,112,-64,53,3,3);
 const roof=group(cabin,'teto',0,118,-64);
 box(roof,PAINT,0,1.2,30,66,1.4,86);
 box(roof,PAINT_DARK,0,-.6,30,66.4,2.6,1.2);
 box(roof,PAINT_DARK,0,-.6,-12.6,66.4,2.6,1.2);
 box(roof,PAINT_DARK,0,-.6,72.6,66.4,2.6,1.2);
 for(const s of [-1,1])box(roof,PAINT_DARK,s*33,-.6,30,1.2,2.6,85.6);
 for(const z of [8,30,52])box(roof,PAINT_SHADE,0,.1,z,64,.9,1.6);
 box(roof,PAINT_SHADE,0,-.2,0,50,1,3);
 // ---------- Malhas: uma por grupo e material ----------
 for(const [p,materials] of batches)for(const [m,parts] of materials){
  const mesh=new T.Mesh(mergeGeometries(parts),m);p.add(mesh);meshes.push(mesh);
  for(const g of parts)g.dispose();
 }
 batches.clear();
 // Faróis halógenos: luz amarelada, brilho no vidro e leve oscilação com o motor.
 function beam(name,parent,y,z,to,color){
  const light=new T.SpotLight(color,0,10,.6,.62,1.2);
  light.name=name;light.position.set(0,y,z);light.target.position.set(0,0,to);
  parent.add(light,light.target);light.visible=false;return light;
 }
 const headlights=beam('faróis',cabin,41,94,260,0xffb75a),rear=beam('luz de trabalho',cabin,107,-70,-190,0xffd28c);
 const glowMat=new T.SpriteMaterial({map:tex.glow,color:0xffad48,transparent:true,opacity:0,depthWrite:false,blending:T.AdditiveBlending});
 const glows=lenses.map(p=>{const s=new T.Sprite(glowMat);s.name='brilho do farol';s.position.set(...p);s.scale.setScalar(13);s.visible=false;cabin.add(s);return s;});
 // Fumaça: baforadas no mundo, para ficarem para trás quando o trator anda.
 const smokeRoot=new T.Group();smokeRoot.name='fumaça do escapamento';scene.add(smokeRoot);
 const puffs=Array.from({length:smokeOn?26:0},()=>{
  const m=new T.SpriteMaterial({map:tex.smoke,color:0x6c6760,transparent:true,opacity:0,depthWrite:false});
  const s=new T.Sprite(m);s.visible=false;smokeRoot.add(s);
  return {s,m,age:0,life:0,vel:new T.Vector3(),from:.1,to:.5,peak:.5,spin:0};
 });
 const state={brake:false,reverse:false,flash:false,engine:false,rpm:0,shake:0};
 let t=0,brakeHold=0,angle=.29,attached=false,lastSpeed=0,bounce=0,velocity=0,previousHeight=null;
 let phase=0,crank=0,cough=0,nextCough=2+rand()*4,spawn=0,flap=0,roofX=0,roofZ=0,roofVX=0,roofVZ=0,running=false;
 const eye=new T.Vector3(0,94,-40),tipWorld=new T.Vector3();
 function animateHitch(dt,down){
  const target=down?-.48:attached?.17:.29;
  if(!dt)angle=target;
  angle+=clamp(target-angle,-dt*1.16,dt*1.16);
  for(const latch of latches){const goal=attached?1.22:0;if(!dt)latch.rotation.x=goal;latch.rotation.x+=clamp(goal-latch.rotation.x,-dt*3,dt*3);}
  lift.rotation.x=angle;socket.rotation.x=-angle;upper.rotation.x=angle;
  const dy=13*Math.sin(angle)-16,dz=9-13*Math.cos(angle);
  for(const {link,piston} of links){link.rotation.x=Math.atan2(dz,dy);piston.position.y=7;piston.scale.y=Math.hypot(dy,dz)-7;}
 }
 function emit(dark,boost=1){
  const p=puffs.find(q=>q.age>=q.life);if(!p)return;
  exhaust.localToWorld(tipWorld.copy(tip));
  p.age=0;p.life=(1.5+rand()*1.1)*(1+dark*.5);
  p.s.position.copy(tipWorld).add({x:(rand()-.5)*.03,y:0,z:(rand()-.5)*.03});
  p.vel.set((rand()-.5)*.14,(.5+rand()*.35)*boost,(rand()-.5)*.14);
  p.from=.08+rand()*.04;p.to=(.45+rand()*.25)*(1+dark*.7);p.peak=(.44+dark*.4)*(.8+rand()*.3);p.spin=(rand()-.5)*1.4;
  p.m.color.setHex(0x7a766e).lerp(new T.Color(0x1f1c19),Math.min(1,dark));p.m.rotation=rand()*pi*2;p.s.visible=true;
  flap=Math.min(1.15,flap+.35+dark*.5);
 }
 function render({x,z,yaw=0,ground=0,pitch=0,roll=0,dt=0,steer=0,speed=0,travel=0,occupied=false,engine=occupied,throttle=null,
  braking=false,lights=0,warning=true,down=false,contacts=null,bellyLift=0}){
  dt=clamp(dt,0,.1);
  const unit=UNIT*scale*OLD_SCALE;
  let twist=0;
  if(contacts){
   const [fl,fr,rl,rr]=contacts;
   const rearAngle=clamp(Math.atan2(rr-rl,62*unit),-.45,.45),frontAngle=clamp(Math.atan2(fr-fl,54*unit),-.45,.45);
   twist=clamp(frontAngle-rearAngle,-.2,.2);roll=rearAngle;
   pitch=clamp(-Math.atan2(fl+fr-rl-rr,2*BASE*scale*OLD_SCALE),-.48,.48);
   ground=(fl+fr+rl+rr)*.25+Math.max(0,Math.abs(fr-fl)/2-Math.abs(Math.tan(roll+twist))*27*unit)+bellyLift;
  }
  root.position.set(x,ground+.027,z);root.rotation.set(pitch,yaw,roll,'YXZ');axle.rotation.z=twist;
  if(previousHeight===null||!dt||Math.abs(ground-previousHeight)>.32)velocity=bounce=0;
  else{
   bounce=clamp(bounce-(ground-previousHeight)/unit,-1.6,1.6);
   for(let left=dt;left>0;left-=.01){const h=Math.min(.01,left);velocity-=(150*bounce+12*velocity)*h;bounce+=velocity*h;}
  }
  previousHeight=ground;
  // Motor: ao ligar, tosse e treme forte; em marcha lenta, falha de vez em quando.
  const starting=engine&&!running,stopping=!engine&&running;
  if(starting)crank=1.2;
  running=engine;
  const load=throttle===null?clamp(Math.abs(speed)/2.6,0,1):clamp(Math.abs(throttle),0,1);
  state.rpm+=clamp((engine?.22+.78*load:0)-state.rpm,-dt*1.6,dt*2.2);
  crank=Math.max(0,crank-dt);
  let coughed=false;
  if(engine){nextCough-=dt;if(nextCough<=0){cough=.32;nextCough=2.5+rand()*5;coughed=true;}}
  cough=Math.max(0,cough-dt);
  const target=engine?.85*(1-.35*state.rpm)+cough*2.4+crank*1.3:0;
  state.shake+=clamp(target-state.shake,-dt*(engine?3:1.4),dt*6);
  phase+=dt*2*pi*(9+8*state.rpm);
  const s=state.shake,jx=(rand()-.5)*.35*s,jy=(rand()-.5)*.35*s;
  cabin.position.set(Math.sin(phase*.5)*.22*s+jx,bounce+Math.sin(phase)*s+.45*Math.sin(phase*1.7+1)*s+jy,0);
  cabin.rotation.set(Math.sin(phase*.83+.4)*.0035*s,0,Math.sin(phase*.61)*.006*s+jx*.004);
  // Teto e escapamento soltos: mola fraca, atrasam e sobram no movimento.
  const kick=cabin.rotation.z*1.6+(cough>0?(rand()-.5)*.03:0);
  for(let left=dt;left>0;left-=.01){const h=Math.min(.01,left);
   roofVZ+=(-(1900*roofZ)-14*roofVZ+kick*900)*h;roofZ+=roofVZ*h;
   roofVX+=(-(1500*roofX)-12*roofVX+cabin.rotation.x*700)*h;roofX+=roofVX*h;}
  roof.rotation.set(-.035+clamp(roofX,-.03,.03),0,clamp(roofZ,-.035,.035));
  exhaust.rotation.set(Math.sin(phase*.9)*.012*s,0,Math.sin(phase*.7+2)*.018*s);
  steering.rotation.set(.95+Math.sin(phase*1.3)*.004*s,0,clamp(steer,-LOCK,LOCK)*3.6);
  // Fumaça: cinza na lenta, preta com carga e na falha.
  root.updateMatrixWorld(true);
  if(starting)for(let i=0;i<4;i++)emit(1,1.4);
  if(stopping)emit(.8);
  if(coughed)emit(.95,1.2);
  if(engine&&puffs.length){
   spawn+=dt*(3.2+9*state.rpm+(crank>0?10:0));
   while(spawn>=1){spawn--;emit(.18+.6*load+(cough>0?.7:0)+(crank>0?.5:0),1+.6*state.rpm);}
  }
  flap=Math.max(engine?.12+.15*state.rpm:0,flap-dt*3.2);
  cap.rotation.x=-flap*(.9+.1*Math.sin(phase*2));
  for(const p of puffs){
   if(p.age>=p.life){p.s.visible=false;continue;}
   p.age+=dt;const k=Math.min(1,p.age/p.life);
   p.vel.y*=1-dt*.55;p.vel.x+=dt*.12;p.vel.z+=dt*.04;
   p.s.position.addScaledVector(p.vel,dt);
   p.s.scale.setScalar(p.from+(p.to-p.from)*Math.sqrt(k));
   p.m.opacity=p.peak*(k<.12?k/.12:1-(k-.12)/.88);p.m.rotation+=p.spin*dt;
   if(p.age>=p.life)p.s.visible=false;
  }
  steer=clamp(steer,-LOCK,LOCK);
  const curvature=Math.tan(steer)/99;
  for(const w of drive){
   const ratio=1-w.s*(w.front?27:31)*curvature;
   w.hub.rotation.y=w.front?clamp(Math.atan(Math.tan(steer)/ratio),-LOCK,LOCK):0;
   w.wheel.rotation.x+=travel*ratio/(unit*w.r*Math.cos(w.hub.rotation.y));
  }
  animateHitch(dt,down);
  t+=dt;
  const power=occupied||engine;
  brakeHold=power&&(braking||Math.abs(lastSpeed)-Math.abs(speed)>.04)?.3:Math.max(0,brakeHold-dt);
  lastSpeed=speed;
  state.brake=power&&brakeHold>1e-6;state.reverse=power&&speed<-.035;state.flash=power&&warning&&t%.82<.36;state.engine=engine;
  const on=power&&lights>0,work=power&&lights===2;
  // Halógena: amarelada, oscila com a rotação e cai na falha do motor.
  const sag=engine?1-.06*Math.abs(Math.sin(phase*.5))-cough*.9-crank*.12:.92;
  lamps.front.color.setHex(on?0xffd685:0x6f6a56);if(on)lamps.front.color.multiplyScalar(clamp(sag,.55,1));
  lamps.work.color.setHex(work?0xfff0c4:0x77786e);
  lamps.tail.color.setHex(state.brake?0xff2a12:on?0xb31d10:0x5a1610);
  lamps.reverse.color.setHex(state.reverse?0xfff3dc:0x8a8a80);
  lamps.amber.color.setHex(state.flash?0xffb21c:0x8a4710);
  lamps.dash.color.setHex(on?0x9fe08a:engine?0x5f8a52:0x2f3a30);
  headlights.visible=on;headlights.intensity=on?36*clamp(sag,.5,1):0;
  glowMat.opacity=on?.55*clamp(sag,.5,1):0;for(const g of glows)g.visible=on;
  rear.visible=work||state.reverse;rear.intensity=work?22:state.reverse?8:0;
 }
 return {root,render,axle,cabin,drive,lamps,state,socket,lift,roof,exhaust,cap,headlights,
  smoke:{root:smokeRoot,active:()=>puffs.filter(p=>p.age<p.life).length},
  eye:out=>cabin.localToWorld(out.copy(eye)),
  towPoint:out=>towPin.getWorldPosition(out),
  setInterior(){},
  setAttached(value){attached=!!value;},
  dispose(){
   root.removeFromParent();smokeRoot.removeFromParent();
   for(const m of meshes)m.geometry.dispose();
   for(const m of [paint,metal,chrome,glowMat,...Object.values(lamps),...puffs.map(p=>p.m)])m.dispose();
   for(const k of Object.values(tex))k.dispose();
   headlights.dispose();rear.dispose();
  }
 };
}
export {textures as rustTextures};
