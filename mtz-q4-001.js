// SET7 • MTZ Q4. Frente +Z. O trator tem escala própria; o engate segue a unidade do FABSE7,
// porque os implementos são os mesmos e precisam tocar o chão na mesma altura.
import * as T from 'three';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';
export const Q4_SCALE=1.55;
const HITCH=.014*1.03,U=HITCH*Q4_SCALE,PI=Math.PI,TAU=2*PI,clamp=T.MathUtils.clamp;
const red=0xcc2829,hot=0xf34337,blood=0x941e24,black=0x101217,coal=0x20232a,
 rubber=0x191a1e,iron=0x393c42,grey=0x595e64,silver=0x9ea8ac,white=0xfdf4e2;
const Y=new T.Vector3(0,1,0);
export const Q4_BASE=81*U;
// Quanto os pinos ficam atrás do ponto usado pelos outros tratores.
export const Q4_HITCH_BACK=58*(U-HITCH);

// Tangentes exteriores entre os três tambores. O parâmetro é distância,
// inclusive nas curvas, para a velocidade da banda não variar nos cantos.
function loopPath(){
 const drums=[[-21,10,9.45],[-4,27,12.25],[21,10,9.45]];
 const angles=drums.map(([z,y,r],i)=>{
  const [Z,H,R]=drums[(i+1)%3],dz=Z-z,dy=H-y;
  return Math.atan2(-dy,dz)+Math.asin((r-R)/Math.hypot(dz,dy));
 });
 const path=[];let length=0;
 function section(d,fn){path.push({start:length,end:length+d,fn});length+=d;}
 for(let i=0;i<3;i++){
  const [z,y,r]=drums[i],[Z,H,R]=drums[(i+1)%3];
  const a=angles[(i+2)%3],b=angles[i];
  section(((b-a+TAU)%TAU)*r,d=>{
   const t=a+d/r;return [y+r*Math.cos(t),z+r*Math.sin(t),t];
  });
  section(Math.sqrt((Z-z)**2+(H-y)**2-(R-r)**2),d=>
   [y+r*Math.cos(b)-d*Math.sin(b),z+r*Math.sin(b)+d*Math.cos(b),b]);
 }
 function at(d){
  d=((d%length)+length)%length;
  for(const s of path)if(d<s.end)return s.fn(d-s.start);
  return path[0].fn(0);
 }
 return {length,at};
}
const belt=loopPath();

// O chassi acompanha o plano médio. Cada conjunto oscila sobre seu próprio trecho.
function suspension(contacts,bellyLift){
 const h=[],tilts=[];
 for(let i=0;i<12;i+=3){
  const a=contacts[i],b=contacts[i+2];
  h.push(Math.max(contacts[i+1],(a+b)/2));
  tilts.push(-Math.atan2(a-b,42*U));
 }
 const pitch=clamp(-Math.atan2(h[0]+h[1]-h[2]-h[3],2*Q4_BASE),-.48,.48);
 const roll=clamp(Math.atan2(h[1]+h[3]-h[0]-h[2],132*U),-.45,.45);
 const ground=(h[0]+h[1]+h[2]+h[3])/4-1.5*U*Math.sin(pitch)+bellyLift;
 const supports=h.map((y,i)=>{
  const off=(i<2?39:-42)*U*Math.sin(pitch)-(i%2?33:-33)*U*Math.sin(roll);
  return {y:clamp((y-ground+off)/Math.cos(pitch),-.13*Q4_SCALE,.13*Q4_SCALE),pitch:clamp(tilts[i]-pitch,-.31,.31)};
 });
 return {pitch,roll,ground,supports};
}
export function createQ4(scene){
 const root=new T.Group(),batches=new Map(),color=new T.Color(),geos=new Set(),moving=[];
 root.name='SET7 MTZ Q4';root.userData.brand='SET7';root.userData.vehicle='q4';
 root.scale.setScalar(U);scene.add(root);
 const solid=new T.MeshStandardMaterial({vertexColors:true,roughness:.69,metalness:.17,flatShading:true});
 const glass=new T.MeshStandardMaterial({color:0x719fa8,transparent:true,opacity:.34,depthWrite:false,roughness:.17});
 const lamps=Object.fromEntries(['front','tail','reverse','amber','work','signature'].map(k=>[k,new T.MeshBasicMaterial()]));
 const mat=k=>typeof k==='number'?solid:k==='glass'?glass:lamps[k];
 function group(parent,name,x=0,y=0,z=0){
  const p=new T.Group();p.name=name;p.position.set(x,y,z);parent.add(p);return p;
 }
 function put(parent,k,g,x=0,y=0,z=0,rx=0,ry=0,rz=0){
  if(g.index){const non=g.toNonIndexed();g.dispose();g=non;}
  g.rotateX(rx).rotateY(ry).rotateZ(rz).translate(x,y,z);
  if(typeof k==='number'){
   const a=new Float32Array(g.attributes.position.count*3);color.setHex(k);
   for(let i=0;i<a.length;i+=3)color.toArray(a,i);
   g.setAttribute('color',new T.BufferAttribute(a,3));
  }
  if(!batches.has(parent))batches.set(parent,new Map());
  const bucket=batches.get(parent);k=mat(k);
  if(!bucket.has(k))bucket.set(k,[]);
  bucket.get(k).push(g);
 }
 const box=(p,k,x,y,z,w,h,d,...rot)=>put(p,k,new T.BoxGeometry(w,h,d),x,y,z,...rot);
 const cyl=(p,k,x,y,z,r,h,axis='x',n=10)=>put(p,k,new T.CylinderGeometry(r,r,h,n),x,y,z,axis==='z'?PI/2:0,0,axis==='x'?PI/2:0);
 function beam(p,k,a,b,w,d=w){
  const u=new T.Vector3(...a),v=new T.Vector3(...b),dir=v.clone().sub(u);
  const g=new T.BoxGeometry(w,dir.length(),d);
  g.applyQuaternion(new T.Quaternion().setFromUnitVectors(Y,dir.normalize()));u.lerp(v,.5);
  put(p,k,g,u.x,u.y,u.z);
 }
 function faces(p,k,tris){
  const g=new T.BufferGeometry(),v=tris.flat(2);
  g.setAttribute('position',new T.Float32BufferAttribute(v,3));g.setAttribute('uv',new T.BufferAttribute(new Float32Array(v.length/3*2),2));
  g.computeVertexNormals();put(p,k,g);
 }
 function quad(p,k,a,b,c,d){faces(p,k,[[a,b,c],[a,c,d],[a,c,b],[a,d,c]]);}
 function side(p,k,x,w,points){
  const shape=new T.Shape(points.map(([z,y])=>new T.Vector2(-z,y)));
  put(p,k,new T.ExtrudeGeometry(shape,{depth:w,bevelEnabled:false}),x-w/2,0,0,0,PI/2);
 }
 // Seções do capô e dos para-lamas com chanfros.
 function shell(p,k,sections){
  const rings=sections.map(([z,x,b,t,w,wt=w,c=2])=>
   [[x-w,b,z],[x+w,b,z],[x+wt,t-c,z],[x+wt-c,t,z],[x-wt+c,t,z],[x-wt,t-c,z]]);
  const tris=[];
  for(let j=1;j<rings.length;j++)for(let i=0;i<6;i++){
   const a=rings[j-1],b=rings[j],n=(i+1)%6;
   tris.push([a[i],a[n],b[n]],[a[i],b[n],b[i]]);
  }
  for(let i=1;i<5;i++){
   const a=rings[0],b=rings.at(-1);
   tris.push([a[0],a[i+1],a[i]],[b[0],b[i],b[i+1]]);
  }
  faces(p,k,tris);
 }
 const B=(...a)=>box(root,...a),L=(...a)=>beam(root,...a),D=(...a)=>cyl(root,...a);
 // Monograma MTZ em relevo.
 function mark(x,y,z,normal=0,r=1){
  const points=[[[-5,-1.2],[-5,1.2],[-3.6,0],[-2.2,1.2],[-2.2,-1.2]],[[-1.5,1.2],[1.3,1.2]],[[-.1,1.2],[-.1,-1.2]],[[2,1.2],[4.9,1.2],[2,-1.2],[4.9,-1.2]]];
  const pos=([u,v])=>[x+(normal?0:u*r),y+v*r,z-normal*u*r];
  for(const row of points)for(let i=1;i<row.length;i++)L(white,pos(row[i-1]),pos(row[i]),.42*r);
 }
 // Chassi, caixas laterais, nariz e contrapeso.
 B(black,0,24,0,30,12,119);
 B(iron,0,31,-1,33,13,60);
 B(coal,0,42,30,34,20,68);
 shell(root,blood,[[-59,0,34,51,14,16,3],[-53,0,33,55,19,19,3],[-31,0,33,55,19,19,2]]);
 B(iron,0,32,-59,21,15,3);
 for(const z of [39,-42])D(iron,0,25,z,5,66);
 shell(root,coal,[[55,0,19,32,13,14],[70,0,19,31,14,14],[76,0,20,28,11,12]]);
 B(black,0,23,76.2,15,6,2);
 shell(root,red,[[9,0,46,67,16,14,3],[27,0,45,66,18,17,4],[45,0,39,63,18,17,4],[60,0,32,60,14,16,4],[71,0,30,56,10,15,3],[74,0,31,54,9,13,2]]);
 // Grade trapezoidal e assinatura luminosa.
 quad(root,black,[-7,30,74.35],[7,30,74.35],[9,54,74.35],[-9,54,74.35]);
 B(coal,0,54,74.4,26,2,1);
 mark(0,50.7,74.8,0,.94);
 for(const s of [-1,1]){
  L('signature',[s*7.9,49,74.75],[s*3.6,36,74.75],.86);
  L('signature',[s*3.6,36,74.75],[s*6.5,30.5,74.75],.83);
  L('front',[s*8,54,75],[s*13,53.7,75],1.55);
  L('front',[s*13,53.7,75],[s*16,53.6,70.1],.9);
  B(grey,s*10.4,26,75.1,3,1.2,2);
  side(root,coal,s*16.5,2,[[12,44],[14,64],[24,62],[28,60],[40,58],[52,51],[68,49],[70,32],[59,34],[36,46]]);
  side(root,iron,s*17.7,1.2,[[23,47],[26,60],[39,57],[43,48],[34,46]]);
  mark(s*18.5,53,33,s,.61);
  L(hot,[s*18,60,25],[s*18,58,40],.9);
  for(let j=0;j<5;j++){
   const z=31+2.6*j,y=66-(z-27)/6;
   L(black,[s*.95,y+.24,z+1.6],[s*10.5,y+.38,z-1],1.77,.67);
  }
  L(coal,[s*16,65,15],[s*17,61,41],1.6);
  for(let j=0;j<4;j++)L(black,[s*17.7,39,59+j*2],[s*17.7,44,57+j*2],1);
  B(coal,s*18,30,-2,8,24,19);
  D(grey,s*22,38,6,2,1);D(0x307fc0,s*22.6,38,6,1.2,1);
  L(coal,[s*15,42,32],[s*32,46,32],3);
  L(coal,[s*14,35,51],[s*32,37,51],2.8);
  side(root,coal,s*15,5,[[-59,27],[-53,40],[-30,48],[-12,45],[-12,20],[-22,20],[-30,30],[-46,33]]);
  // Dianteira alta sobre o tambor de tração.
  const f=(z,b,t,w)=>[z,s*32,b,t,w,w-.6,2.1];
  shell(root,red,[f(14,33,36,7),f(23,39.5,46,9),f(31,42,51,9.8),f(54,34,43,10),f(67,26,32,9),f(70,26,29,8)]);
  side(root,iron,s*41.1,1.1,[[18,34],[31,48],[53,40],[65,29],[53,34],[32,41],[22,34]]);
  for(let j=0;j<5;j++)L(black,[s*41.9,42-j*.5,33+1.5*j],[s*41.9,45-j*.5,34+1.5*j],.7);
  L('signature',[s*24,26.6,70.4],[s*39,28.3,70.4],.84);
  L('front',[s*40,28.3,69],[s*41,30,64],.9);
  // Arco traseiro, saia grafite e lanternas.
  shell(root,coal,[f(-67,35,39,8),f(-54,45,50,10),f(-34,45,51,11),f(-25,40,47,11),f(-15,29,34,9)]);
  shell(root,red,[f(-61,41,46,9),f(-53,48,54,10),f(-35,48.5,56,10.5),f(-25,40,52,10),f(-14.8,31,36,8.7)]);
  shell(root,red,[[-64,s*31,41,48,10,9,1.6],[-56,s*31,42,52,10,10,2]]);
  B(coal,s*31,44.8,-64.3,15,4.7,1.3);
  shell(root,grey,[[-66,s*31,35,41,9.8,9.8,1],[-59,s*31,36,44,9.8,9.8,1]]);
  L(iron,[s*16,38,-48],[s*28,43,-48],4);
  B('tail',s*32.8,44.8,-65.2,5.7,2.9,1);
  B('reverse',s*27.4,44.8,-65.2,3.4,2.6,1);
  D('amber',s*37.3,44.8,-65.2,1.4,1,'z',8);
  B('tail',s*31,37,-66.25,6,1,1);
  D(coal,s*34,54,-51,1.5,4,'y');
  B(black,s*24,53,-46,6,2,12);
  for(let j=0;j<6;j++)B(grey,s*24,54.3,-41-j*1.8,5,.6,.6);
 }
 // Cabine envidraçada, soleiras, montantes e escotilha.
 B(coal,0,44,-10,41,4,45);
 B(black,0,85,-10,40,3,43);
 shell(root,red,[[-33,0,86,88,17,16,1.2],[-29,0,86,90,21,20,2],[6,0,86,90,21,20,2],[13,0,85,88,18,17,1.6]]);
 B(black,0,90,-1,20,1.4,15);B(iron,0,90.78,-1,18,.4,13);
 B(red,0,45.5,11,38,4,4);
 for(const s of [-1,1]){
  const u=s*18.6;
  L(hot,[s*13,90,-27],[s*13,90,6],.36);
  L(iron,[s*9,19,-59],[s*9,29,-60],2);
  L(iron,[s*9,19,-59],[0,19,-68],2);
  B(black,s*18,56,-32,4,3,2);B('work',s*18,56,-33.1,3,1.9,.5);
  L(coal,[u,45,8],[s*17.6,85,11],2.25);
  L(black,[u,44,-31],[s*17.6,85,-27],2.65);
  L(coal,[u,46,-12],[s*17.6,85,-12],1.45);
  quad(root,'glass',[u,46,8],[u,46,-31],[s*17.6,84,-27],[s*17.6,84,11]);
  side(root,coal,s*18.9,2,[[-32,46],[-31,63],[-14,63],[-4,52],[-4,45]]);
  side(root,blood,s*20,1,[[-30,61],[-15,61],[-6,52],[-6,46],[-8,46],[-8,51],[-16,59],[-29,59]]);
  mark(s*20.7,56,-19,s,.56);
  L(black,[u,62,-13],[u,62,8],1.1);
  L(coal,[u,83,7],[s*31,82.5,9],.93);
  L(coal,[s*31,82.5,9],[s*32,78,9],1);
  B(black,s*32,76,9.3,4.1,7,2);B(grey,s*32,76,8.15,3.5,6,.5);
  for(const sign of [-1,1]){
   B(black,s*13,85,-10+sign*22,8,3,3);
   for(const d of [-1,1])B('work',s*13+d*1.85,85,-10+sign*23.65,2.9,1.8,.6);
  }
  D(black,s*18,89,10,1.9,2,'y');D('amber',s*18,91.6,10,1.47,3.5,'y');
  L(coal,[s*19,61,5],[s*21,71,5],.8);
  L(coal,[s*21,71,5],[s*19,72,5],.8);
 }
 quad(root,'glass',[-18.6,46,8],[18.6,46,8],[17.6,84,11],[-17.6,84,11]);
 quad(root,'glass',[-18.6,46,-31],[18.6,46,-31],[17.6,84,-27],[-17.6,84,-27]);
 L(black,[-13,83,11.7],[2,67,10.7],.56);L(coal,[-2,71,11],[10,59,10],.72);
 L(black,[15,83,-28],[-4,65,-30],.62);
 B(black,0,55,-14,9,17,9);B(iron,0,63,-15,14,4,13);
 B(coal,0,69,-21,13.7,15,4,.1);B(iron,0,76,-22,9,4,4);
 for(const s of [-1,1])B(coal,8*s,66,-14,2,2,13);
 L(coal,[0,48,6],[0,66,0],2.5);
 const wheel=group(root,'q4_volante',0,66,0);wheel.rotation.x=.73;
 put(wheel,black,new T.TorusGeometry(5,.62,6,16));
 for(const a of [-.2,Math.PI+.2,PI*1.5])beam(wheel,grey,[0,0,0],[5*Math.cos(a),5*Math.sin(a),0],.83);
 cyl(wheel,coal,0,0,0,1.75,1.5,'z');cyl(wheel,red,0,0,-.81,.8,.3,'z',6);
 B(coal,0,59,7,32,9,6);
 B(iron,0,63,6,15,3,6);
 L(iron,[10,60,3],[10,68.5,3],1.1);
 const panel=group(root,'q4_terminal',10,68.5,2);panel.rotation.set(.38,.41,0,'YXZ');
 box(panel,black,0,0,0,9.2,5.85,1.1);box(panel,0x124550,0,0,-.57,8.35,5,.1);
 // Só a câmera interna precisa do texto do painel. Reutiliza a mesma textura.
 let display,lastReadout;
 function instruments(speed,lights,down){
  if(!display?.visible)return;
  const velocity=Math.round(Math.abs(speed)*3.6),gear=speed<-.035?'R':speed>.035?'D':'N';
  const value=gear+velocity+'/'+lights+'/'+down;
  if(lastReadout===value)return;
  lastReadout=value;
  const map=display.material.map,c=map.image.getContext('2d');
  c.fillStyle='#0c212a';c.fillRect(0,0,256,152);
  c.fillStyle='#78eed6';c.font='bold 23px sans-serif';c.fillText('SET7   /   Q4',12,27);
  for(let i=0;i<3;i++){c.fillStyle=i<=lights?'#95efcb':'#355064';c.fillRect(181+i*22,13,17,12);}
  c.fillStyle='#f0faff';c.font='bold 68px sans-serif';c.fillText(gear,10,97);c.fillText(String(velocity).padStart(2,'0'),76,97);
  c.font='bold 22px sans-serif';c.fillText('km/h',165,96);
  c.fillStyle='#18424d';c.fillRect(0,112,256,40);
  c.fillStyle='#9deed1';c.fillText(down?'ENGATE   BAIXO':'ENGATE   ALTO',12,140);map.needsUpdate=true;
 }
 function setInterior(on){
  glass.opacity=on?.035:.34;
  if(on&&!display&&typeof document!=='undefined'){
   const canvas=document.createElement('canvas');canvas.width=256;canvas.height=152;
   const map=new T.CanvasTexture(canvas);map.colorSpace=T.SRGBColorSpace;
   display=new T.Mesh(new T.PlaneGeometry(8.35,5),new T.MeshBasicMaterial({map}));
   display.rotation.y=PI;display.position.z=-.64;panel.add(display);
  }
  if(display)display.visible=on;
 }
 B(iron,10.5,60,-9,5,8,14);
 L(black,[10,64,-7],[10,69,-6],.8);B(hot,10,69,-6,1.7,2,2);
 // Escada e escapamento.
 for(const s of [-1,1]){
  for(const z of [-8,2]){
   L(iron,[s*24,13,z],[s*23,45,z],1.1);
   L(iron,[s*23,44,z],[s*18,44,z],1.4);
  }
  for(let i=0;i<5;i++)B(grey,s*24,13+i*7.5,-3,6,1,11);
 }
 D(coal,-20,59,17,2.9,32,'y',10);D(iron,-20,77,17,1.55,10,'y');
 L(coal,[-20,81,17],[-20,85,20],2.7);
 L(grey,[-20,62,14],[-20,62,18],.6);
 // Engate de três pontos, com hastes telescópicas e travas independentes.
 const rear3p=group(root,'q4_engate',0,0,-58*(1-1/Q4_SCALE));rear3p.scale.setScalar(1/Q4_SCALE);
 // Quadro que liga o chassi ao engate.
 B(coal,0,24,-55,25,25,6);B(iron,0,12.5,-55,19,3,7);
 const lift=group(rear3p,'q4_lower',0,26,-58),socket=group(lift,'engate_3p',0,0,-19);
 const upper=group(rear3p,'q4_upper',0,42,-58),links=[],locks=[];
 box(rear3p,coal,0,34,-59,21,18,5);cyl(rear3p,iron,0,30,-63,5.3,5,'z');
 cyl(rear3p,black,0,30,-66,3.4,3,'z');cyl(rear3p,silver,0,30,-68,1.7,2,'z',6);
 box(rear3p,iron,0,20,-64,7,3,15);
 box(rear3p,coal,0,16,-68,11,2,9);
 for(const s of [-1,1])beam(rear3p,grey,[s*5,16,-67],[s*5,25,-63],1.25);cyl(rear3p,grey,0,21,-70,1.4,6,'y');
 box(upper,grey,0,0,-9.5,2,2,19);cyl(upper,black,0,0,-19,2.15,4);
 for(const s of [-1,1]){
  box(lift,grey,s*10,0,-9.5,2.3,2.8,19);
  cyl(lift,coal,s*10,0,-19,2.5,3.6);cyl(lift,silver,s*10,0,-19,1.3,4);
  const lock=group(lift,'q4_hook',s*10,0,-20);locks.push(lock);
  box(lock,grey,0,1.8,-1,2,4,1.3);box(lock,grey,0,3.4,0,2,1,3);
  const link=group(rear3p,'q4_cylinder',s*10,42,-64);
  cyl(link,iron,0,3.7,0,1.5,7.4,'y');cyl(link,grey,0,7,0,1.72,1,'y');
  const rod=group(link,'q4_rod',0,7,0);cyl(rod,silver,0,.5,0,.92,1,'y');links.push({link,rod});
  cyl(lift,grey,s*10,0,-13,1.6,4);
  beam(rear3p,iron,[s*12,45,-55],[s*10,42,-64],3);
 }
 // O corpo da borracha é contínuo. Apenas as nervuras e os cubos giram.
 function merge(list){const g=mergeGeometries(list);list.forEach(x=>x.dispose());geos.add(g);return g;}
 function instances(parent,name,count,draw){
  const tmp=new T.Group();draw(tmp);
  const g=merge(batches.get(tmp).get(solid));batches.delete(tmp);
  const obj=new T.InstancedMesh(g,solid,count);obj.name=name;obj.boundingSphere=new T.Sphere(new T.Vector3(0,18,0),38);
  obj.instanceMatrix.setUsage(T.DynamicDrawUsage);parent.add(obj);moving.push(obj);return obj;
 }
 const pods=[],padCount=42,step=belt.length/padCount;
 const shellFaces=[],ring=(i,x,depth)=>{
  const [y,z,t]=belt.at(i*step);
  return [x,y+depth*Math.cos(t),z+depth*Math.sin(t)];
 };
 for(let j=0;j<padCount;j++){
  const corners=[[-10.2,0],[10.2,0],[10.2,-1.65],[-10.2,-1.65]];
  for(let k=0;k<4;k++){
   const a=corners[k],b=corners[(k+1)%4];
   const p=ring(j,...a),q=ring(j+1,...a),r=ring(j+1,...b),u=ring(j,...b);
   shellFaces.push([p,q,r],[p,r,u]);
  }
 }
 const wheels=[[-21,10,7.87],[21,10,7.87],[-4,27,10.66],[-8.6,5.98,3.91],[0,5.98,3.91],[8.6,5.98,3.91]];
 for(const z of [39,-42])for(const s of [-1,1]){
  const p=group(root,'q4_bogie_'+pods.length,s*33,0,z);
  faces(p,rubber,shellFaces);
  side(p,black,0,10,[[-21,11],[-4,27],[21,11],[19,6],[-19,6]]);
  box(p,blood,0,12,0,15,4,34);
  box(p,red,s*7.85,12,0,.6,2.8,31);
  for(const [a,b] of [[-13,-7],[10,5]])beam(p,iron,[s*7,12,a],[s*7,17,b],3);
  for(const [v,h,r] of wheels){
   const n=r<5?10:16;
   cyl(p,coal,0,h,v,r,16,'x',n);
   cyl(p,grey,s*8,h,v,r*.88,.72,'x',n);
   cyl(p,black,s*8.42,h,v,r*.79,.4,'x',n);
   cyl(p,iron,s*8.7,h,v,r*.53,.66,'x',n);
   cyl(p,grey,s*9.1,h,v,r*.31,.34,'x',8);
  }
  beam(p,iron,[s*9.6,23,-5],[s*9.6,17,7],2.4);
  beam(p,blood,[s*10,23.1,-5.2],[s*10,16.9,7.2],.9);
  const pads=instances(p,'q4_tread',padCount,tmp=>{
   for(const sign of [-1,1])box(tmp,0x2b2c30,sign*5.16,.15,0,10.2,.86,1.52,0,sign*.242);
  });
  const bolts=instances(p,'q4_hubs',wheels.length,tmp=>{
   for(let j=0;j<8;j++){
    const a=j*PI/4;
    box(tmp,grey,0,.643*Math.cos(a),.643*Math.sin(a),.052,.143,.11,a);
   }
  });
  pods.push({p,s,z,pads,bolts,distance:0});
 }
 const meshes=[];
 for(const [part,byMaterial] of batches)for(const [material,list] of byMaterial){
  const mesh=new T.Mesh(merge(list),material);part.add(mesh);meshes.push(mesh);
 }
 batches.clear();
 function projector(x,y,z,target,angle){
  const l=new T.SpotLight(0xfff5db,0,9,angle,.53,1.6);
  l.position.set(x,y,z);l.target.position.set(0,0,target);root.add(l,l.target);return l;
 }
 const front=projector(0,56,76,290,.63),rear=projector(0,84,-34,-240,.78);
 const state={brake:false,reverse:false,flash:false},dummy=new T.Object3D();
 let t=0,attached=false,angle=.29,lastSpeed=0,hold=0;
 function shift(pod,ds){
  const {s,pads,bolts}=pod;
  pod.distance+=ds/U;
  for(let i=0;i<padCount;i++){
   const [y,z,a]=belt.at(i*step+pod.distance);
   dummy.position.set(0,y,z);dummy.rotation.set(a,0,0);dummy.scale.setScalar(1);dummy.updateMatrix();pads.setMatrixAt(i,dummy.matrix);
  }
  for(let i=0;i<wheels.length;i++){
   const [z,y,r]=wheels[i];
   dummy.position.set(s*8.85,y,z);dummy.rotation.set(pod.distance/r,0,0);
   dummy.scale.setScalar(r);dummy.updateMatrix();bolts.setMatrixAt(i,dummy.matrix);
  }
  pads.instanceMatrix.needsUpdate=bolts.instanceMatrix.needsUpdate=true;
 }
 function render({x=0,z=0,ground=0,yaw=0,roll=0,pitch=0,dt=0,speed=0,travel=0,steer=0,down=false,
  occupied=false,warning=true,lights=0,braking=false,contacts,bellyLift=0}={}){
  let supports;
  if(contacts?.length===12)({pitch,roll,ground,supports}=suspension(contacts,bellyLift));
  root.position.set(x,ground,z);root.rotation.set(pitch,yaw,roll,'YXZ');
  wheel.rotation.z=steer*3.8;instruments(speed,lights,down);
  const delta=travel*Math.tan(steer)/Q4_BASE;
  for(let i=0;i<pods.length;i++){
   const pod=pods[i],support=supports?.[i];
   pod.p.position.y=(support?.y??0)/U;
   pod.p.rotation.x=support?.pitch??0;
   if(travel||!pod.ready)shift(pod,travel-delta*pod.s*33*U);
   pod.ready=true;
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
  lamps.front.color.setHex(on?0xfff9ed:0x99acb0);
  lamps.signature.color.setHex(occupied?0xe5fbff:0x64757b);
  lamps.tail.color.setHex(state.brake?0xff2010:on?0xdc241a:0x701818);
  lamps.reverse.color.setHex(state.reverse?0xffffff:0x706d6b);
  lamps.work.color.setHex(work?0xfff9df:0x88959b);
  lamps.amber.color.setHex(state.flash?0xffae16:0x92491e);
  front.visible=on;front.intensity=on?15:0;rear.visible=work||state.reverse;rear.intensity=work?11:state.reverse?5:0;
 }
 render();
 const eye=new T.Vector3(0,77,-16),tow=new T.Vector3(0,21,-70);
 return {root,pods,state,lift,socket,lamps,render,eye:v=>root.localToWorld(v.copy(eye)),towPoint:v=>rear3p.localToWorld(v.copy(tow)),hitchBack:Q4_HITCH_BACK,
  setAttached(on){attached=on;},setInterior,
  stats:{batches:meshes.length+moving.length,triangles:[...meshes,...moving].reduce((n,m)=>n+m.geometry.attributes.position.count*(m.count??1)/3,0)},
  dispose(){
   if(display){display.material.map.dispose();display.material.dispose();display.geometry.dispose();}
   root.removeFromParent();for(const g of geos)g.dispose();for(const m of moving)m.dispose();for(const m of [solid,glass,...Object.values(lamps),front,rear])m.dispose();}
 };
}
