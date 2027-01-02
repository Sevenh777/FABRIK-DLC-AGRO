// SET7 • BRASA X6. Frente +Z. O trator tem escala própria; o engate segue a unidade do FABSE7,
// porque os implementos são os mesmos e precisam tocar o chão na mesma altura.
// A origem fica entre os dois eixos traseiros: é o centro de giro do 6×6.
import * as T from 'three';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';
import {SET7_GLYPHS} from './set7-identity-001.js?v=005';
export const BRASA_SCALE=1.3;
const HITCH=.014*1.03,U=HITCH*BRASA_SCALE,PI=Math.PI,clamp=T.MathUtils.clamp;
const black=0x15171b,coal=0x272b31,carbon=0x383e46,slate=0x4b525b,steel=0x666e77,silver=0xa3acb3,
 rubber=0x1b1c1f,lug=0x292b2f,mesh=0x1e2126;
const NEON=0xff2010,CORE=0xff5a34;
const Y=new T.Vector3(0,1,0);
const FRONT={r:34,w:28,x:42,z:131},REAR={r:25,w:20,x:41};
// Ordem dos apoios: dianteiro, central e traseiro; esquerda e direita.
const AXLES=[[FRONT,131],[REAR,23],[REAR,-31]];
export const BRASA_BASE=FRONT.z*U,BRASA_LOCK=.54;
// Quanto os pinos ficam atrás do ponto usado pelo FABSE7.
export const BRASA_HITCH_BACK=58*(U-HITCH);
export const BRASA_WHEELS=Object.freeze(AXLES.flatMap(([q,z])=>[-1,1].map(s=>Object.freeze({u:s*q.x*U,v:z*U,r:q.r*U,w:q.w*U}))));

// O chassi segue o plano médio dos seis pneus; cada roda copia o resto do relevo.
function suspension(contacts,bellyLift){
 const n=contacts.length,mean=a=>a.reduce((p,q)=>p+q,0)/n;
 const vs=BRASA_WHEELS.map(q=>q.v),us=BRASA_WHEELS.map(q=>q.u),h0=mean(contacts),v0=mean(vs);
 const slope=(a,m)=>a.reduce((p,q,i)=>p+(q-m)*(contacts[i]-h0),0)/a.reduce((p,q)=>p+(q-m)**2,0);
 const pitch=clamp(-Math.atan(slope(vs,v0)),-.48,.48),roll=clamp(Math.atan(slope(us,0)),-.45,.45);
 const ground=h0+v0*Math.sin(pitch)+bellyLift;
 const travel=contacts.map((h,i)=>clamp((h-ground+vs[i]*Math.sin(pitch)-us[i]*Math.sin(roll))/Math.cos(pitch),-.075*BRASA_SCALE,.075*BRASA_SCALE));
 return {pitch,roll,ground,travel};
}
export function createBrasa(scene){
 const root=new T.Group(),batches=new Map(),color=new T.Color(),geos=new Set();
 root.name='SET7 BRASA X6';root.userData.brand='SET7';root.userData.vehicle='brasa';
 root.scale.setScalar(U);scene.add(root);
 const solid=new T.MeshStandardMaterial({vertexColors:true,roughness:.52,metalness:.28,flatShading:true});
 const glass=new T.MeshStandardMaterial({color:0x4f6169,transparent:true,opacity:.5,depthWrite:false,roughness:.14,metalness:.2});
 // Neon: filete opaco, sem luz da cena, e halo vermelho translúcido. Sem luz dinâmica por filete.
 const neon=new T.MeshBasicMaterial({vertexColors:true,toneMapped:false});
 const halo=new T.MeshBasicMaterial({vertexColors:true,toneMapped:false,transparent:true,depthWrite:false,side:T.DoubleSide});
 neon.userData.neon=halo.userData.neon=true;
 const lamps=Object.fromEntries(['front','tail','reverse','amber','work','signature'].map(k=>[k,new T.MeshBasicMaterial({toneMapped:false})]));
 for(const k of ['front','tail','signature'])lamps[k].userData.neon=true;
 const mat=k=>typeof k==='number'?solid:k==='glass'?glass:lamps[k];
 function group(parent,name,x=0,y=0,z=0){
  const p=new T.Group();p.name=name;p.position.set(x,y,z);parent.add(p);return p;
 }
 function tint(g,c){
  const a=new Float32Array(g.attributes.position.count*3);color.setHex(c);
  for(let i=0;i<a.length;i+=3)color.toArray(a,i);
  g.setAttribute('color',new T.BufferAttribute(a,3));
 }
 function bucket(parent,m,g){
  if(!batches.has(parent))batches.set(parent,new Map());
  const b=batches.get(parent);if(!b.has(m))b.set(m,[]);b.get(m).push(g);
 }
 function put(parent,k,g,x=0,y=0,z=0,rx=0,ry=0,rz=0,material=mat(k),paint=k){
  if(g.index){const non=g.toNonIndexed();g.dispose();g=non;}
  g.rotateX(rx).rotateY(ry).rotateZ(rz).translate(x,y,z);
  if(typeof paint==='number')tint(g,paint);
  bucket(parent,material,g);
 }
 const box=(p,k,x,y,z,w,h,d,...rot)=>put(p,k,new T.BoxGeometry(w,h,d),x,y,z,...rot);
 const cyl=(p,k,x,y,z,r,h,axis='x',n=10,r2=r)=>put(p,k,new T.CylinderGeometry(r,r2,h,n),x,y,z,axis==='z'?PI/2:0,0,axis==='x'?PI/2:0);
 function beam(p,k,a,b,w,d=w,material,paint){
  const u=new T.Vector3(...a),v=new T.Vector3(...b),dir=v.clone().sub(u);
  const g=new T.BoxGeometry(w,dir.length(),d);
  g.applyQuaternion(new T.Quaternion().setFromUnitVectors(Y,dir.normalize()));u.lerp(v,.5);
  put(p,k,g,u.x,u.y,u.z,0,0,0,material,paint);
 }
 function faces(p,k,tris){
  const g=new T.BufferGeometry(),v=tris.flat(2);
  g.setAttribute('position',new T.Float32BufferAttribute(v,3));g.setAttribute('uv',new T.BufferAttribute(new Float32Array(v.length/3*2),2));
  g.computeVertexNormals();put(p,k,g);
 }
 const quad=(p,k,a,b,c,d)=>faces(p,k,[[a,b,c],[a,c,d],[a,c,b],[a,d,c]]);
 // Contorno convexo no plano YZ, extrudado em X.
 function side(p,k,x,w,points){
  const shape=new T.Shape(points.map(([z,y])=>new T.Vector2(-z,y)));
  put(p,k,new T.ExtrudeGeometry(shape,{depth:w,bevelEnabled:false}),x-w/2,0,0,0,PI/2);
 }
 function join(p,k,rings){
  const tris=[],n=rings[0].length;
  for(let j=1;j<rings.length;j++)for(let i=0;i<n;i++){
   const a=rings[j-1],b=rings[j],m=(i+1)%n;
   tris.push([a[i],a[m],b[m]],[a[i],b[m],b[i]]);
  }
  for(let i=1;i<n-1;i++){
   const a=rings[0],b=rings.at(-1);
   tris.push([a[0],a[i+1],a[i]],[b[0],b[i],b[i+1]]);
  }
  // As seções podem ir para a frente ou para trás: a normal aponta sempre para fora.
  if(rings.at(-1)[0][2]>rings[0][0][2])for(const t of tris)t.reverse();
  faces(p,k,tris);
 }
 // Casco simétrico: cada seção lista a metade direita, de baixo para cima [x,y,recuo].
 const hull=(p,k,sections)=>join(p,k,sections.map(([z,...half])=>[
  ...half.map(([x,y,d=0])=>[x,y,z+d]),...[...half].reverse().map(([x,y,d=0])=>[-x,y,z+d])]));
 // Caixa com chanfro superior: z, centro x, base, topo, meia largura embaixo e em cima.
 const shell=(p,k,sections)=>join(p,k,sections.map(([z,x,b,t,w,wt=w,c=2])=>
  [[x-w,b,z],[x+w,b,z],[x+wt,t-c,z],[x+wt-c,t,z],[x-wt+c,t,z],[x-wt,t-c,z]].reverse()));
 // Filete de neon com halo em duas fitas cruzadas que apagam até a borda.
 function glow(p,path,w=1,spread=2.9,power=.5){
  for(let i=1;i<path.length;i++){
   const a=new T.Vector3(...path[i-1]),b=new T.Vector3(...path[i]);
   beam(p,NEON,path[i-1],path[i],w,w,neon);
   const dir=b.clone().sub(a).normalize();
   // O miolo passa das pontas e dos lados do tubo: no mesmo plano, os dois vermelhos piscavam.
   const tip=dir.clone().multiplyScalar(.16);
   beam(p,CORE,a.clone().sub(tip).toArray(),b.clone().add(tip).toArray(),w+Math.min(.24,w*.6),w*.42,neon);
   const n1=new T.Vector3(1,0,0).cross(dir);if(n1.lengthSq()<.02)n1.set(0,1,0).cross(dir);n1.normalize();
   const n2=dir.clone().cross(n1),pos=[],col=[],inset=dir.clone().multiplyScalar(Math.min(spread*.7,a.distanceTo(b)*.3));
   for(const n of [n1,n2])for(const s of [-1,1]){
    const o=n.clone().multiplyScalar(s*spread),c=a.clone().add(o).add(inset),d=b.clone().add(o).sub(inset);
    for(const [v,l] of [[a,1],[b,1],[d,0],[a,1],[d,0],[c,0]]){pos.push(...v);col.push(1,.05,.015,power*l);}
   }
   const g=new T.BufferGeometry();
   g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('uv',new T.BufferAttribute(new Float32Array(pos.length/3*2),2));
   g.computeVertexNormals();g.setAttribute('color',new T.Float32BufferAttribute(col,4));bucket(p,halo,g);
  }
 }
 // Anel de neon no plano da roda, com o clarão espalhado pelo aro.
 function ring(p,x,r,w,inner,outer,power=.6,n=24){
  const pos=[],col=[],c=[[inner,0],[r-w,.5],[r-w,1],[r+w,1],[r+w,.5],[outer,0]];
  const hue=l=>l===1?[1,.045,.012,1]:[1,.03,.008,power*l];
  for(let k=1;k<c.length;k++){
   if(c[k][0]===c[k-1][0])continue;
   for(let i=0;i<n;i++){
    const at=(q,j)=>[x,q*Math.cos(j*2*PI/n),q*Math.sin(j*2*PI/n)];
    const [ra,la]=c[k-1],[rb,lb]=c[k];
    for(const [q,j,l] of [[ra,i,la],[rb,i,lb],[rb,i+1,lb],[ra,i,la],[rb,i+1,lb],[ra,i+1,la]]){pos.push(...at(q,j));col.push(...hue(l));}
   }
  }
  const g=new T.BufferGeometry();
  g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('uv',new T.BufferAttribute(new Float32Array(pos.length/3*2),2));
  g.computeVertexNormals();g.setAttribute('color',new T.Float32BufferAttribute(col,4));bucket(p,halo,g);
 }
 const B=(...a)=>box(root,...a),L=(...a)=>beam(root,...a),D=(...a)=>cyl(root,...a),N=(...a)=>glow(root,...a);

 // Chassi: longarina, túnel central e mesa traseira do engate.
 B(black,0,27,42,17,13,196);
 B(coal,0,24,-4,30,12,96);
 B(coal,0,38,-11.8,40,12,83.6);
 shell(root,carbon,[[34,0,42,60,19,17,3],[12,0,42,56,19,16,3],[-20,0,42,50,18,15,2],[-54,0,40,47,16,13,2]]);
 for(let j=0;j<6;j++)B(black,0,56.6-j*1.35,8-j*5,20,1.4,2.4);
 B(slate,0,53,-28,17,5,16);B(black,0,55.8,-28,12,1,11);
 for(const s of [-1,1]){B(steel,s*10.5,51.5,-45,5,4,8);L(black,[s*14,51,-10],[s*10,50,-47],1.7);}
 for(const [q,z] of AXLES.slice(1))D(slate,0,q.r,z,5,58);
 D(slate,0,FRONT.r,FRONT.z,5.4,34);B(coal,0,FRONT.r,FRONT.z,22,17,17);

 // Capô em gota: largo sobre o eixo, estreito junto à cabine e face frontal avançada.
 hull(root,carbon,[
  [172,[5,37,-9],[17,69,0],[13,75.6,-2]],
  [156,[8,39],[21,71],[14.5,80]],
  [136,[9,43],[23,73],[15,84]],
  [117,[10,47],[19,71.5],[14,85]],
  [98,[11,50],[17,69],[12.5,82]]]);
 // Tampa central em composto, mais clara, com quina viva.
 hull(root,slate,[[171,[7,75.4],[5,77.2]],[156,[8.4,80],[6,82]],[136,[8.8,84],[6.4,86]],[117,[8,85],[6,86.8]],[101,[7,82.4],[5,84]]]);
 for(const s of [-1,1]){
  // Lâminas longitudinais acompanham a curva da lateral.
  const top=[[160,20,71.2,14,78.8],[148,22,72,14.8,81.6],[136,23,73,15,84],[124,20.6,72.2,14.6,84.7],[112,18.4,70.9,13.8,84.2]];
  for(let j=0;j<6;j++){
   const t=.06+j*.17,at=([z,x,y,X,H])=>[s*(x+(X-x)*t+.45),y+(H-y)*t+.45,z];
   for(let i=1;i<top.length;i++)L(j%2?black:mesh,at(top[i-1]),at(top[i]),1.25,1.7);
  }
  // Tomadas de ar escuras na face lateral inferior.
  for(let j=0;j<4;j++)L(black,[s*(14.4+j*.5),54,147-j*6],[s*(18.8+j*.4),66,143-j*6],1.3,2.1);
 }
 // Face frontal: escudo preto, lâminas de luz branca e nome em neon.
 quad(root,black,[-5.4,38,164.2],[5.4,38,164.2],[16.2,69,172.7],[-16.2,69,172.7]);
 quad(root,black,[-16.2,69,172.7],[16.2,69,172.7],[12.2,75.6,170.7],[-12.2,75.6,170.7]);
 for(const s of [-1,1]){
  // Bumerangue: filete horizontal que dobra e desce afinando até o queixo.
  L('signature',[s*20.5,69.8,166.5],[s*15.8,70.4,172.6],1.5,1.3);
  L('signature',[s*15.8,70.4,172.6],[s*7.6,66.8,172.6],1.6,1.1);
  L('signature',[s*7.6,66.8,172.5],[s*5.4,53,168.9],2.2,1);
  L('signature',[s*5.4,53,168.9],[s*3.9,40.5,165.4],1.4,1);
  L('front',[s*20.4,68,165.8],[s*22,69.2,157],1.2,1);
  // Vincos do capô: Z vermelho que nasce atrás do eixo e desce para a cabine.
  N([[s*19.6,72.4,118.5],[s*17.9,77.4,108],[s*16.7,77.2,99]],1.05);
  N([[s*20.6,66.6,122],[s*18.4,66.2,109],[s*15.4,51.5,97]],1.05);
 }
 // Nome da marca, letra a letra, em neon no topo da grade.
 SET7_GLYPHS.forEach((glyph,g)=>glyph.split(' ').forEach((row,j)=>[...row].forEach((bit,i)=>{
  if(bit==='1')put(root,NEON,new T.BoxGeometry(.86,.72,.5),g*3.7+i*.9-6.45,74.2-j*.7,171.8-j*.02,0,0,0,neon);
 })));
 // Queixo com contrapeso, gancho e dois filetes de posição.
 shell(root,black,[[150,0,28,38,11,10,2],[165,0,25,38,15,13,3],[172,0,27,36,12,10,2]]);
 B(slate,0,27.6,169.5,17,2.6,5.4);D(steel,0,24.5,169,2,5,'x',8);
 for(const s of [-1,1])N([[s*13.8,33.2,169.6],[s*15.6,31.4,164.4]],1.3,2.6,.35);

 // Cabine: banheira facetada, vidros inclinados e teto em lâmina.
 hull(root,coal,[[106,[12,48],[15,60],[13,70]],[98,[17,44],[23,59],[21,65]],[84,[20,41],[27,57],[25.6,60]],
  [50,[20,41],[27.4,57],[25.8,60]],[38,[17,44],[24.5,60],[22,64]]]);
 const base=[[13,64,104],[25.4,59.5,88],[25.8,59.5,50],[21,63,40]],crown=[[11,100,100],[22.4,100,86],[23.4,100,50],[19,100,41]];
 for(const s of [-1,1]){
  const a=base.map(([x,y,z])=>[s*x,y,z]),b=crown.map(([x,y,z])=>[s*x,y,z]);
  for(let i=0;i<3;i++)quad(root,'glass',a[i],a[i+1],b[i+1],b[i]);
  for(let i=0;i<4;i++)L(i===1||i===2?black:coal,a[i],b[i],i===0?1.5:2.5,i===0?1.5:2.2);
  for(let i=0;i<3;i++)L(black,a[i],a[i+1],1.6);
  // Porta: montante, maçaneta e o raio vermelho diagonal da soleira ao vidro.
  L(black,[s*26.2,59,69],[s*23.6,100,67],1.7);
  B(silver,s*26.6,63.2,64,.8,1.1,5);
  quad(root,coal,[s*26.7,59,86],[s*26.9,59,50.5],[s*26.2,66,50.5],[s*26.8,60.5,72]);
  N([[s*28,52,86],[s*27.5,60.5,74],[s*25.9,79,58]],1.15);
  N([[s*28.2,55.6,52],[s*28.2,58.4,46]],.9,2.4,.35);
  // Estribo e degraus.
  for(let j=0;j<3;j++)B(steel,s*(27.4+j*2),39-j*8.5,72,7,1.4,12);
  for(const z of [66,78])L(coal,[s*25,42,z],[s*33,20,z],1.3);
  // Retrovisor com braço longo.
  L(black,[s*21.6,98,90],[s*36,95.6,94],1.15);L(black,[s*36,95.6,94],[s*37.4,92,94],1.1);
  shell(root,black,[[92.2,s*38,81,93,2.6,2.8,1],[95.6,s*38,82,92.6,2,2.2,1]]);
  B(steel,s*38,87.2,91.9,4.2,9.4,.4);
 }
 quad(root,'glass',[-13,64,104],[13,64,104],[11,100,100],[-11,100,100]);
 quad(root,'glass',[-21,63,40],[21,63,40],[19,100,41],[-19,100,41]);
 L(black,[-10,65.6,104.8],[0,74,103.8],.6);L(black,[-21,63,39.6],[21,63,39.6],1.8);
 hull(root,black,[[108,[12,98.6],[15,100.4],[12,101.6]],[96,[21,98.6],[24,101],[17,106]],[66,[24,98.6],[28,102],[20,109]],
  [44,[24,98.6],[28,102.4],[20,108.4]],[34,[17,100],[20,102.6],[15,105]]]);
 hull(root,slate,[[92,[14,105],[11,107.2]],[66,[16.4,108.4],[13,110]],[48,[16,108],[13,109.4]]]);
 // Claraboia escura e LEDs nos cantos de trás do teto.
 quad(root,0x30414a,[-9.6,107.7,89],[9.6,107.7,89],[11.4,110.2,66],[-11.4,110.2,66]);
 for(const s of [-1,1]){
  N([[s*27,103.6,60],[s*27.2,104,46],[s*20.6,104.4,34.8]],.85,2.6,.36);
  D(black,s*21.5,105.6,82,2.2,2.4,'y',8);D('amber',s*21.5,109,82,1.75,4.6,'y',8);D(black,s*21.5,111.6,82,1.9,.7,'y',8);
  for(const d of [0,5]){B(black,s*(9+d),100.4,107.2-d*.7,4.4,2.6,2);B('work',s*(9+d),100.3,108.4-d*.7,3.6,1.8,.6);}
  B(black,s*11,101.6,34.4,8,3,2);B('work',s*11,101.5,33.2,6.6,1.9,.6);
 }
 // Escapamento e snorkel junto à coluna da frente.
 for(const [x,h] of [[-26,104],[26,96]]){
  D(black,x,83,99,1.7,h-66,'y',8);D(steel,x,72,99,2.3,13,'y',8);L(coal,[x,70,98],[x*.72,63,95],2.6);
  L(black,[x,h-.6,99],[x,h+3.8,95.5],2.8);
 }
 // Interior.
 B(black,0,58,56,13,12,12);B(coal,0,66,55,16,4,15);B(coal,0,79,47.5,15,22,4,.1);B(black,0,92,46.4,9,6,3.6);
 N([[-6,70,49.8],[-5,87,48.1]],.5,1.4,.3);N([[6,70,49.8],[5,87,48.1]],.5,1.4,.3);
 for(const s of [-1,1])B(slate,s*10,73,57,3,2.4,14);
 shell(root,black,[[96,0,58,70,19,15,2],[90,0,58,73,18,15,2],[86,0,58,70,17,14,2]]);
 L(coal,[0,62,84],[0,72,77],2.6);
 const wheel=group(root,'brasa_volante',0,73,76);wheel.rotation.x=.72;
 // Manche em arco, sem a parte de cima.
 put(wheel,black,new T.TorusGeometry(5.4,.68,6,16,PI*1.35),0,0,0,0,0,PI*.825);
 for(const a of [PI*.98,PI*2.02,PI*1.5])beam(wheel,steel,[0,0,0],[5.2*Math.cos(a),5.2*Math.sin(a),0],.9);
 cyl(wheel,coal,0,0,0,1.9,1.6,'z');put(wheel,NEON,new T.CylinderGeometry(.7,.7,.3,6),0,0,-.9,PI/2,0,0,neon);
 const panel=group(root,'brasa_terminal',9.6,75.5,82);panel.rotation.set(.28,.34,0,'YXZ');
 box(panel,black,0,0,0,10.4,6.4,1.1);box(panel,0x35120d,0,0,-.57,9.5,5.5,.1);
 B(slate,9.6,71.4,84,2,4,2);
 // O painel é texturizado só quando a câmera entra na cabine.
 let display,lastReadout;
 function instruments(speed,lights,down){
  if(!display?.visible)return;
  const velocity=Math.round(Math.abs(speed)*3.6),gear=speed<-.035?'R':speed>.035?'D':'N';
  const value=gear+velocity+'/'+lights+'/'+down;
  if(lastReadout===value)return;
  lastReadout=value;
  const map=display.material.map,c=map.image.getContext('2d');
  c.fillStyle='#120606';c.fillRect(0,0,256,152);
  c.fillStyle='#ff4a2c';c.font='bold 23px sans-serif';c.fillText('SET7   /   X6',12,27);
  for(let i=0;i<3;i++){c.fillStyle=i<=lights?'#ff7a55':'#4a201a';c.fillRect(181+i*22,13,17,12);}
  c.fillStyle='#fff3ef';c.font='bold 68px sans-serif';c.fillText(gear,10,97);c.fillText(String(velocity).padStart(2,'0'),76,97);
  c.font='bold 22px sans-serif';c.fillText('km/h',165,96);
  c.fillStyle='#3a120c';c.fillRect(0,112,256,40);
  c.fillStyle='#ff9b80';c.fillText(down?'ENGATE   BAIXO':'ENGATE   ALTO',12,140);map.needsUpdate=true;
 }
 function setInterior(on){
  glass.opacity=on?.05:.5;
  if(on&&!display&&typeof document!=='undefined'){
   const canvas=document.createElement('canvas');canvas.width=256;canvas.height=152;
   const map=new T.CanvasTexture(canvas);map.colorSpace=T.SRGBColorSpace;
   display=new T.Mesh(new T.PlaneGeometry(9.5,5.5),new T.MeshBasicMaterial({map,toneMapped:false}));
   display.rotation.y=PI;display.position.z=-.64;panel.add(display);
  }
  if(display)display.visible=on;
 }
 for(const s of [-1,1]){
  // Módulo lateral entre a roda da frente e a central: tubos aparentes e luz vermelha.
  shell(root,coal,[[88,s*37,20,37,10,10,3],[84,s*37,16,40,12,12,3],[60,s*37,16,40,12,12,3],[54,s*37,20,37,10,10,3]]);
  B(black,s*49,28,75,1,17,17);
  for(let j=0;j<3;j++)D(silver,s*49.8,34-j*6,75,1.5,16,'z',8);
  put(root,NEON,new T.BoxGeometry(.8,9,3.4),s*49.4,28,60.5,0,0,0,neon);
  N([[s*50,24,60.5],[s*50,32,60.5]],1.2,4,.34);
  B(coal,s*22,32,70,20,8,26);
  // Paralama central alto, descendo em cunha até o módulo lateral.
  const o=(x,z,b,t,w,wt=w-1.5,c=3)=>[z,s*x,b,t,w,wt,c];
  shell(root,carbon,[o(39,78,37,42,12),o(39.5,46,54,78,13.5),o(39.5,26,57,80,14),o(39.5,4,57,75,14),o(39.5,-3,55,64,13)]);
  // Chapa superior chanfrada, mais clara, separa os planos do paralama.
  shell(root,slate,[o(37.5,43,77,79,9.5,8.5,1),o(37.5,24,79.6,82,10.5,9.5,1),o(37.5,8,75.6,77.6,10,9,1)]);
  shell(root,carbon,[o(39.5,-2,56,62,13),o(39.5,-13,57,70,14),o(39.5,-41,57,68.6,14),o(39.5,-65,36,48,12)]);
  shell(root,slate,[o(37.5,-13,69.6,72,10,9,1),o(37.5,-37,68.8,71.2,10.4,9.2,1)]);
  // Bandejas internas ligam os paralamas ao chassi.
  shell(root,black,[[46,s*22,44,62,8,7,2],[6,s*22,44,64,8,7,2],[-6,s*22,44,60,8,7,2],[-40,s*22,44,60,8,7,2],[-56,s*22,42,50,8,7,2]]);
  // Filetes dos paralamas: borda inferior, corte frontal e pares sobre a traseira.
  N([[s*52,45,66],[s*53.4,56,48]],1,2.6,.4);
  N([[s*33,74.4,51],[s*46,74.4,51]],.9,2.6,.36);
  N([[s*30,68.6,-42.4],[s*45,68.6,-42.4]],.95,3,.36);
  N([[s*53.4,60,-44],[s*52.2,47.5,-60]],1,2.6,.4);
  for(const z of [14,-26]){B(black,s*39,z>0?81.8:72.4,z,6,3,9);B(steel,s*39,z>0?83.4:74,z,3.4,1.2,5);B('front',s*39,z>0?82:72.6,z+4.7,3.8,1.6,.5);}
  // Lanternas angulares traseiras.
  B(black,s*39.5,46,-64.6,21,7.4,1.6,-.22);
  L('tail',[s*48.6,47.6,-65.4],[s*38,46.6,-65.6],2.5,1.1);L('tail',[s*38,46.6,-65.6],[s*32.4,43.6,-66],1.8,1.1);
  B('reverse',s*45.6,43.4,-65.9,4.6,1.4,.9);B('amber',s*39.4,43.3,-65.9,3.4,1.2,.9);
  N([[s*33,38.8,-66],[s*46,38.8,-66]],.7,2.2,.3);
 }

 // Engate de três pontos, com hastes telescópicas e travas independentes.
 const rear3p=group(root,'brasa_engate',0,0,-58*(1-1/BRASA_SCALE));rear3p.scale.setScalar(1/BRASA_SCALE);
 // Quadro que liga o chassi ao engate.
 B(coal,0,27,-54,25,22,6);B(slate,0,14.5,-54,17,3,6);
 const lift=group(rear3p,'brasa_lower',0,26,-58),socket=group(lift,'engate_3p',0,0,-19);
 const upper=group(rear3p,'brasa_upper',0,42,-58),links=[],locks=[];
 box(rear3p,coal,0,35,-57,23,20,5);cyl(rear3p,steel,0,30,-61,5.3,6,'z');
 cyl(rear3p,black,0,30,-65,3.4,3,'z');cyl(rear3p,silver,0,30,-67,1.7,2,'z',6);
 box(rear3p,slate,0,20,-63,7,3,15);box(rear3p,coal,0,16,-68,11,2,9);
 for(const s of [-1,1])beam(rear3p,steel,[s*5,16,-67],[s*5,25,-62],1.25);cyl(rear3p,steel,0,21,-70,1.4,6,'y');
 box(upper,steel,0,0,-9.5,2,2,19);cyl(upper,black,0,0,-19,2.15,4);
 for(const s of [-1,1]){
  box(lift,slate,s*10,0,-9.5,2.3,2.8,19);
  cyl(lift,coal,s*10,0,-19,2.5,3.6);cyl(lift,silver,s*10,0,-19,1.3,4);
  const lock=group(lift,'brasa_trava',s*10,0,-20);locks.push(lock);
  box(lock,steel,0,1.8,-1,2,4,1.3);box(lock,steel,0,3.4,0,2,1,3);
  const link=group(rear3p,'brasa_cilindro',s*10,42,-64);
  cyl(link,slate,0,3.7,0,1.5,7.4,'y');cyl(link,steel,0,7,0,1.72,1,'y');
  const rod=group(link,'brasa_haste',0,7,0);cyl(rod,silver,0,.5,0,.92,1,'y');links.push({link,rod});
  cyl(lift,steel,s*10,0,-13,1.6,4);
  beam(rear3p,slate,[s*12,46,-54],[s*10,42,-64],3);
 }

 // Rodas: pivô de direção > cubo que gira. As geometrias são comuns ao par.
 function merge(list){const g=mergeGeometries(list);list.forEach(x=>x.dispose());geos.add(g);return g;}
 function tire(p,{r,w},s,bars){
  const h=w/2,rim=r*.63,profile=[[rim,-h*.8],[r*.86,-h],[r*.965,-h*.86],[r*.965,h*.86],[r*.86,h],[rim,h*.8]];
  const n=bars,rings=Array.from({length:n+1},(_,i)=>{
   const a=i*2*PI/n;return profile.map(([q,x])=>[x,q*Math.cos(a),q*Math.sin(a)]);
  }),tris=[];
  for(let i=0;i<n;i++)for(let j=0;j<5;j++){
   const a=rings[i],b=rings[i+1];tris.push([a[j],a[j+1],b[j+1]],[a[j],b[j+1],b[j]]);
  }
  faces(p,rubber,tris);
  // Garras em V, alternadas, dobrando sobre o ombro do pneu.
  for(let i=0;i<n;i++)for(const q of [-1,1]){
   const a=(i+(q>0?.5:0))*2*PI/n,g=new T.BoxGeometry(h*1.06,r*.085,r*.085);
   g.rotateY(q*.52).translate(q*h*.47,r*.957,0).rotateX(a);put(p,lug,g);
   const e=new T.BoxGeometry(w*.075,r*.13,r*.095);
   e.translate(q*h*.955,r*.885,-r*.155).rotateX(a);put(p,lug,e);
  }
  put(p,black,new T.CylinderGeometry(rim,rim,w*.62,n),-s*w*.05,0,0,0,0,PI/2);
 }
 const pods=[];
 AXLES.forEach(([q,z],axle)=>{for(const s of [-1,1]){
  const knuckle=group(root,'brasa_pivo_'+pods.length,s*q.x,q.r,z),hub=group(knuckle,'brasa_roda_'+pods.length);
  if(axle){
   tire(hub,q,s,16);
   // Aro em brasa: prato escuro, cinco raios e dois anéis de neon.
   const f=s*q.w*.4;
   cyl(hub,coal,f*.72,0,0,q.r*.6,1.2,'x',16);cyl(hub,black,f,0,0,q.r*.2,3.4,'x',10);cyl(hub,steel,f+s*2,0,0,q.r*.1,1,'x',6);
   for(let i=0;i<5;i++){
    const a=i*2*PI/5,g=new T.BoxGeometry(1.5,q.r*.42,q.r*.12);g.translate(f*.86,q.r*.38,0).rotateX(a);put(hub,black,g);
   }
   for(let i=0;i<8;i++){const a=i*PI/4;box(hub,silver,f+s*1.8,q.r*.155*Math.cos(a),q.r*.155*Math.sin(a),.8,.9,.9);}
   ring(hub,f+s*.9,q.r*.545,q.r*.042,q.r*.3,q.r*.74,.72);
   ring(hub,f+s*1.9,q.r*.235,q.r*.016,q.r*.2,q.r*.34,.5,16);
  }else{
   tire(hub,q,s,18);
   cyl(hub,slate,-s*q.w*.2,0,0,q.r*.4,2,'x',12);
   cyl(knuckle,slate,-s*q.w*.32,0,0,q.r*.17,q.w*.7);
   beam(knuckle,steel,[-s*12,4,-3],[-s*19,3,-12],2.2);
   // Carenagem externa: concha facetada que esterça com a roda, sem girar.
   const out=[[4,29.5],[14,25],[21,15],[24,2],[22,-12],[15,-23],[4,-30],[-14,-31],[-29,-25],[-36,-10],[-35,7],[-27,21],[-12,29.5]];
   const x0=s*14.4,x1=s*17.6,x2=s*19.4,face=(k,pts,x)=>pts.map(([a,b])=>[x,b*k,a*k-(1-k)*5]);
   const A=face(1,out,x0),C=face(.82,out,x1),M=[x2,2,-7],tris=[],dark=[],rim=[];
   out.forEach((_,i)=>{
    const j=(i+1)%out.length,flip=s<0?t=>t:t=>[...t].reverse();
    rim.push(flip([A[i],C[j],A[j]]),flip([A[i],C[i],C[j]]));
    (i>=4&&i<=7?dark:tris).push(flip([C[i],M,C[j]]));
   });
   faces(knuckle,coal,rim);faces(knuckle,carbon,tris);faces(knuckle,mesh,dark);
   faces(knuckle,black,A.slice(1,-1).map((p,i)=>s<0?[A[0],p,A[i+2]]:[A[0],A[i+2],p]));
   // Vincos claros em leque e nervuras pretas no pé da concha.
   for(const i of [0,2,9,11])beam(knuckle,black,C[i],[M[0],M[1],M[2]],.7,.7);
   for(let i=0;i<C.length;i++)beam(knuckle,i>=4&&i<=7?black:slate,C[i],C[(i+1)%C.length],.7,.7);
   for(let j=0;j<6;j++)beam(knuckle,coal,[s*18.7,-10,10-j*6],[s*17.5,-23+Math.abs(j-2.5)*1.1,5-j*5.2],1.5,1.6);
   for(let j=0;j<9;j++)put(knuckle,NEON,new T.BoxGeometry(.5,.6,j%3===1?4.4:2.2),s*19.1,-7.6,14-j*5,0,0,0,neon);
   glow(knuckle,[[s*18.9,-7.6,14],[s*18.9,-7.6,-27]],.18,1.9,.3);
  }
  pods.push({p:knuckle,hub,s,z,r:q.r,x:s*q.x,distance:0});
 }});
 const meshes=[];
 for(const [part,byMaterial] of batches)for(const [material,list] of byMaterial){
  const m=new T.Mesh(merge(list),material);if(material===halo)m.renderOrder=2;
  part.add(m);meshes.push(m);
 }
 batches.clear();
 function projector(x,y,z,target,angle){
  const l=new T.SpotLight(0xf3f7ff,0,11,angle,.53,1.6);
  l.position.set(x,y,z);l.target.position.set(0,0,target);root.add(l,l.target);return l;
 }
 const front=projector(0,69,176,420,.62),rear=projector(0,101,30,-190,.8);
 const state={brake:false,reverse:false,flash:false,neon:0};
 let t=0,attached=false,angle=.29,lastSpeed=0,hold=0,level=.78;
 function render({x=0,z=0,ground=0,yaw=0,roll=0,pitch=0,dt=0,speed=0,travel=0,steer=0,down=false,
  occupied=false,warning=true,lights=0,braking=false,contacts,bellyLift=0}={}){
  let lifts;
  if(contacts?.length===6)({pitch,roll,ground,travel:lifts}=suspension(contacts,bellyLift));
  root.position.set(x,ground,z);root.rotation.set(pitch,yaw,roll,'YXZ');
  wheel.rotation.z=steer*3.4;instruments(speed,lights,down);
  // Todas as rodas miram o mesmo centro de giro. Os eixos traseiros corrigem em sentidos opostos.
  const curve=Math.tan(steer)/FRONT.z;
  for(let i=0;i<pods.length;i++){
   const pod=pods[i],side=1-pod.x*curve;
   pod.p.position.y=pod.r+(lifts?.[i]??0)/U;
   pod.p.rotation.y=Math.atan2(pod.z*curve,side);
   const roll=travel/U*Math.hypot(pod.z*curve,side);
   pod.distance+=roll;pod.hub.rotation.x+=roll/pod.r;
  }
  dt=clamp(dt,0,.1);t+=dt;
  const target=down?-.48:attached?.17:.29;
  angle=dt?angle+clamp(target-angle,-1.16*dt,1.16*dt):target;
  lift.rotation.x=upper.rotation.x=angle;socket.rotation.x=-angle;
  for(const lock of locks){
   const aim=attached?1.19:0;
   lock.rotation.x=dt?lock.rotation.x+clamp(aim-lock.rotation.x,-3*dt,3*dt):aim;
  }
  const dy=13*Math.sin(angle)-16,dz=6-13*Math.cos(angle);
  for(const {link,rod} of links){link.rotation.x=Math.atan2(dz,dy);rod.scale.y=Math.hypot(dy,dz)-7;}
  hold=occupied&&(braking||Math.abs(lastSpeed)-Math.abs(speed)>.04)?.32:Math.max(0,hold-dt);lastSpeed=speed;
  state.brake=occupied&&hold>0;state.reverse=occupied&&speed<-.035;
  state.flash=occupied&&warning&&t%.82<.38;
  const on=occupied&&lights>0,work=occupied&&lights===2;
  // Estacionado, o neon fica em repouso; com motorista, acende por inteiro e respira de leve.
  const aim=occupied?1+.06*Math.sin(t*2.4):.78;
  level=dt?level+clamp(aim-level,-1.4*dt,1.4*dt):aim;state.neon=level;
  neon.color.setScalar(Math.min(1,level));halo.opacity=Math.min(1,level*.95);
  lamps.front.color.setHex(on?0xffffff:0xa9b6bf);
  lamps.signature.color.setHex(occupied?0xffffff:0xc6d3dc);
  lamps.tail.color.setHex(state.brake?0xff4a30:on?0xf0200f:0xa3150c);
  lamps.reverse.color.setHex(state.reverse?0xffffff:0x706d6b);
  lamps.work.color.setHex(work?0xfffbea:0x7d8890);
  lamps.amber.color.setHex(state.flash?0xffb01c:0xb0600f);
  front.visible=on;front.intensity=on?17:0;rear.visible=work||state.reverse;rear.intensity=work?12:state.reverse?5:0;
 }
 render();
 const eye=new T.Vector3(0,95.6,64),tow=new T.Vector3(0,21,-70);
 return {root,pods,state,lift,socket,lamps,neon,halo,render,eye:v=>root.localToWorld(v.copy(eye)),towPoint:v=>rear3p.localToWorld(v.copy(tow)),hitchBack:BRASA_HITCH_BACK,
  setAttached(on){attached=on;},setInterior,
  stats:{batches:meshes.length,triangles:meshes.reduce((n,m)=>n+m.geometry.attributes.position.count/3,0)},
  dispose(){
   if(display){display.material.map.dispose();display.material.dispose();display.geometry.dispose();}
   root.removeFromParent();for(const g of geos)g.dispose();for(const m of [solid,glass,neon,halo,...Object.values(lamps),front,rear])m.dispose();}
 };
}
