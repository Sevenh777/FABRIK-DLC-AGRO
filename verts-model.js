import * as T from 'three';
import {bays,exhibits,vertsLayout} from './verts-site.js?v=013';
import {showroomModel} from './verts-stock.js?v=025';

export function buildVerts(scene,site){
 const layout=vertsLayout(site),root=new T.Group(),inside=new T.Group(),stock=new T.Group();
 root.name='VERTS · Máquinas agrícolas';root.position.set(site.x,0,site.z);
 root.add(inside,stock);scene.add(root);
 const pine=0x274c39,green=0x49744a,edge=0x183c32,oak=0xca9255,wood=0x8b542f,
  sand=0xdec397,cream=0xf8e9c9,stone=0xb4a38a,steel=0x8f989e,iron=0x303841,
  blue=0x37627b,gold=0xd3a049,led=0x96f8cf,black=0x212527,red=0xab402a;
 const cube=new T.BoxGeometry(),tube=new T.CylinderGeometry(.5,.5,1,14),
  tire=new T.TorusGeometry(.37,.125,7,20),bush=new T.IcosahedronGeometry(.5),
  matte=new T.MeshStandardMaterial({roughness:.89,flatShading:true}),
  // O piso fica rente ao terreno, na altura em que as rodas e os pés apoiam, e é desenhado por cima dele.
  ground=[1,2,3,4].map(n=>new T.MeshStandardMaterial({roughness:.89,flatShading:true,polygonOffset:true,polygonOffsetFactor:-n,polygonOffsetUnits:-n*6})),
  glass=new T.MeshBasicMaterial({transparent:true,opacity:.23,depthWrite:false}),
  lit=new T.MeshBasicMaterial(),shade=new T.MeshBasicMaterial({transparent:true,opacity:.22,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-4}),
  spot=new T.MeshBasicMaterial({transparent:true,opacity:.22,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-5,polygonOffsetUnits:-32});
 // Duas peças de cores diferentes nunca dividem o mesmo plano: a mais de 5 mm uma da outra, não piscam.
 const batches=[],o=new T.Object3D();
 let layer=root;
 function part(g,c,x,y,z,w,h,d,rz=0,ry=0,m=matte,rx=0){
  let b=batches.find(b=>b.parent===layer&&b.g===g&&b.m===m);
  if(!b){b={parent:layer,g,m,parts:[]};batches.push(b);}
  o.position.set(x,y,z);o.rotation.set(rx,ry,rz,'YXZ');o.scale.set(w,h,d);o.updateMatrix();
  b.parts.push([o.matrix.clone(),new T.Color(c)]);return [b,b.parts.length-1];
 }
 const box=(...a)=>part(cube,...a),cyl=(...a)=>part(tube,...a);
 const flat=(n,c,x,z,w,d,ry=0)=>box(c,x,n*.004-.01,z,w,.02,d,0,ry,ground[n-1]);
 function sign(text,x,y,z,w,h,fg='#fff7da',bg='#254731'){
  const canvas=document.createElement('canvas');canvas.width=768;canvas.height=192;
  const ctx=canvas.getContext('2d');ctx.fillStyle=bg;ctx.fillRect(0,0,768,192);
  ctx.fillStyle=fg;ctx.font='900 155px Arial,sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';
  ctx.fillText(text,384,103,714);
  const map=new T.CanvasTexture(canvas);map.colorSpace=T.SRGBColorSpace;map.anisotropy=4;
  const panel=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map}));
  panel.position.set(x,y,z);layer.add(panel);
 }
 // A gravel court with inset concrete bays and chamfered planting strips.
 flat(1,0xcdb794,-.5,11.5,30,24);
 for(let i=0;i<290;i++){
  const x=(i*7.358)%29-15,z=(i*3.7563)%23;
  flat(2,i%3?0xb39e7f:0xe0ccae,x,z,.03+i%4*.022,.044,i);
 }
 function pad(x,z,w,d){
  for(const [y,c,r] of [[.065,0xc1bba9,0],[.092,0x92aa52,.14]]){
   box(c,x,y,z,w-.8-r*.1,.042,d-2*r);box(c,x,y-.001,z,w-2*r,.042,d-.8-r*.1);
   for(const a of [-1,1])for(const b of [-1,1])
    box(c,x+a*(w/2-.4),y,z+b*(d/2-.4),.565-r*1.42,.04,.565-r*1.42,0,Math.PI/4);
  }
 }
 pad(5.3,9.2,10.1,2.5);
 for(const [x,z,w,d] of [[-12.52,10.66,5.35,12.9],[-9.65,20.92,4.35,4.12],[6.25,20.95,7.45,4.08],[11.2,14.1,5.4,7.9],[-6.6,10,2.3,3.9]]){
  flat(2,0xa49d8d,x,z,w,d);
  for(const s of [-1,1])flat(3,cream,x+s*(w/2-.055),z,.074,d);
 }
 for(const z of [4.25,6.55,9.96,13.28,17])flat(3,cream,-12.5,z,5.26,.076);
 for(const z of [10.2,14.72,18])flat(3,cream,11.2,z,5.26,.076);
 flat(2,0x998e77,1,20.95,2.8,4.08);
 for(const x of [-.36,2.38])flat(3,gold,x,20.95,.087,4.04);
 flat(3,gold,1,22.84,2.78,.086);
 flat(3,cream,6.25,20.95,.08,4.04);
 for(const x of [-4.3,-3.43,-2.56,-1.69])for(let j=0;j<5;j++)flat(2,0xc8bba4,x,7.86+.79*j,.851,.77);
 for(const x of [-8.03,-7.74,-5.15,-1,-9.55,-9.06,12.75,13.3,-13.6,-12.9]){
  const z=x>11?20.9:x<-12?21.8:x<-8.1?6.35:8.08;
  part(bush,x<0?0x597039:0x68824a,x,.32,z,.86,.72,.83,.12,x);
 }
 // Dark bay with a red light line for the flagship. It is flush, so the tractor can roll out.
 // Uma camada acima do piso cinza e por dentro das faixas brancas: na mesma altura, os dois piscariam.
 flat(3,black,11.2,16.36,5.19,3.1);
 for(const e of [-1,1]){flat(4,0xff2010,11.2,16.36+e*1.5,5.19,.06);flat(4,0xff2010,11.2+e*2.565,16.36,.06,2.94);}
 // Rails stop at the driveway. The two end posts carry amber reflectors.
 function fence(x,z,n,dx,dz){
  for(let i=0;i<=n;i++){
   const a=x+dx*i,b=z+dz*i;
   box(wood,a,.54,b,.16,1,.16);
   box(oak,a,1.05,b,.17,.04,.17);
   if(i<n)for(const y of [.32,.63,.9])box(0x9f7145,a+dx/2,y,b+dz/2,dx||.086,.115,dz||.086);
  }
 }
 fence(-15.1,-.2,13,2,0);fence(12.75,-.2,1,1.35,0);for(const x of [-15.1,14.1])fence(x,-.2,11,0,23.35/11);
 fence(-15.1,23.15,5,9.6/5,0);fence(-.5,23.15,7,14.6/7,0);
 for(const x of [-5.5,-.5])box(gold,x,.85,23.25,.13,.23,.03,0,0,lit);
 // Warehouse and sales hall. Gables use narrow vertical boards under standing seams.
 function roof(x,z,w,d,eave,rise,boards){
  const slope=Math.atan2(rise,w/2),length=Math.hypot(w/2,rise);
  for(const s of [-1,1]){
   const a=x+s*w/4,y=eave+rise/2,angle=-s*slope;
   box(green,a,y,z,length,.14,d,angle);
   for(let j=0;j<d-.1;j+=.35)box(0x385f3c,a,y+.083,z-d/2+j,length,.038,.033,angle);
   for(const side of [-1,1])box(wood,a,y-.02,z+side*d/2,length,.19,.105,angle);
   box(edge,x+s*w/2,eave-.04,z,.13,.19,d-.03);
  }
  box(pine,x,eave+rise+.074,z,.21,.13,d+.16);
  for(let j=-w/2+.3;j<w/2-.2;j+=.19){
   const h=rise*(1-2*Math.abs(j)/w);
   for(const side of [-1,1])box(boards,x+j,eave+h/2-.075,z+side*(d/2-.39),.193,h+.09,.14);
  }
 }
 box(0xb6aa92,1.25,.07,4.3,18.65,.076,6.8);
 box(oak,-3,1.72,1,10,3.3,.18);
 for(const x of [-8,2]){
  box(stone,x,.38,4.3,.19,.66,6.6);
  box(oak,x,2.96,4.3,.19,1.04,6.6);
  box(0x7dafa6,x,1.58,4.3,.036,1.75,6.6,0,0,glass);
  for(let z=1;z<7.71;z+=1.1)box(pine,x,1.64,z,.15,2.28,.08);
  for(let z=1;z<7.65;z+=.22)box(wood,x,2.97,z,.21,1.04,.024);
 }
 box(oak,-3,2.99,7.6,10,1.06,.17);
 for(let i=0;i<50;i++)box(i%4?0xb47e43:0xb98550,-7.9+.2*i,3,7.697,.023,1.02,.04);
 for(const x of [-8,2]){
  box(wood,x,1.77,7.58,.27,3.45,.32);
  for(let i=0;i<5;i++)box(i%2?stone:0xc7b597,x,.14+.175*i,7.58,.41,.163,.43);
  box(cream,x,1,7.58,.47,.093,.48);
 }
 for(const s of [-1,1]){
  const x=-3+2.98*s;
  box(0x83b4aa,x,1.3,7.6,3.98,2.33,.035,0,0,glass);
  for(const y of [.17,1.94,2.46])box(pine,x,y,7.6,4,.087,.13);
  for(let j=0;j<=3;j++)box(pine,-3+s*(.96+1.32*j),1.3,7.6,.09,2.39,.115);
  box(wood,-3+s*1.64,3.98,7.65,.14,1.72,.155,-s*.84);
 }
 box(0x83b4aa,-3,2.19,7.6,1.91,.46,.045,0,0,glass);
 box(pine,-3,1.94,7.6,2,.12,.13);box(pine,-3,2.47,7.6,2,.09,.13);
 box(wood,-3,4.23,7.654,.15,1.54,.17);
 roof(-3,4.29,10.74,7.45,3.47,1.85,oak);
 box(wood,-3,3.47,7.805,5.29,1.47,.21);
 box(gold,-3,3.47,7.926,5.04,1.29,.06);
 box(pine,-3,3.47,7.985,4.93,1.19,.1);
 sign('VERTS',-3,3.47,8.045,4.82,1.13);
 for(const x of [-6.62,-5.7]){
  box(steel,x,4.267+(x+6.62)*.345,3,.88,.1,1.84,.333);
  box(blue,x,4.331+(x+6.62)*.345,3,.78,.065,1.73,.333);
 }
 cyl(iron,-7.02,4.52,1.9,.19,1.25,.19);cyl(steel,-7.02,5.16,1.9,.3,.1,.3);
 // Side parts room and lean-to.
 box(oak,-9,1.21,3.75,2.13,2.28,4.33);box(stone,-9,.36,3.75,2.24,.57,4.46);
 box(pine,-9,2.51,4,2.88,.15,5.53,.235);
 for(let i=0;i<15;i++)box(green,-9,2.61,1.39+.37*i,2.86,.04,.04,.235);
 for(const z of [2.4,3.7,5]){
  box(wood,-10.09,1.36,z,.09,1.24,1.08);box(0x3e5954,-10.15,1.36,z,.04,1.1,.92);
  box(pine,-10.19,1.36,z,.041,1.1,.06);
 }
 // Framed side entrance and a stone base under the canopy.
 box(wood,-8.84,1.04,5.95,.97,1.88,.11);
 box(pine,-8.84,1.02,6.03,.85,1.79,.07);box(0x4b716b,-8.84,1.42,6.08,.63,.74,.044);
 box(gold,-9.17,.92,6.11,.12,.052,.06);
 for(const x of [-10.04,-8.08]){
  box(wood,x,1.19,6.42,.14,2.28,.15);
  for(let j=0;j<4;j++)box(stone,x,.13+j*.175,6.42,.27,.16,.28);
 }
 box(iron,-9,2.17,6.45,2.18,.15,.16);
 box(0x473827,-3,.118,4.26,10,.006,6.68,0,0,shade);
 box(0x3a3023,6.25,.112,4.25,8.49,.005,6.67,0,0,shade);
 for(const x of [-8,-3.98,-2,2,6.25,10.32])cyl(black,x,.052,7.85,.69,.006,.55,0,0,shade);
 for(const x of [-3.95,-2.05]){
  box(gold,x,1,7.74,.045,.41,.047);
  box(pine,x,1,7.71,.073,1.86,.076);
 }
 for(const x of [-7.99,1.99]){
  box(wood,x,2.84,7.79,1.36,.113,.12,x<0?.74:-.74);
 }
 // Two open service bays.
 box(cream,6.2625,1.58,1,8.525,3,.17);box(cream,10.5,1.58,4.2,.18,3,6.5);
 for(let z=1;z<7.4;z+=.27)box(stone,10.6,1.6,z,.034,2.9,.033);
 roof(6.25,4.18,9.15,7.09,3.08,1.03,cream);
 box(cream,6.25,2.75,7.36,8.64,.78,.22);
 for(const x of [2.27,6.25,10.23]){
  box(cream,x,1.47,7.36,.55,2.82,.24);box(stone,x,.32,7.36,.63,.53,.33);
 }
 for(const x of [4.25,8.25]){
  for(const s of [-1,1]){
   box(pine,x+1.69*s,1.3,7.44,.09,2.42,.14);
   box(gold,x+1.24*s,.114,4.8,.055,.009,4.3);
  }
  for(let j=0;j<3;j++)box(steel,x,2.38-j*.11,7.36,3.32,.106,.09);
  box(iron,x,2.79,7.54,.5,.14,.23);box(cream,x,2.73,7.56,.39,.05,.21,0,0,lit);
 }
 // Sales counter, register, receipt printer, illuminated Vértice service strip.
 layer=inside;
 for(let x=-7.5;x<2;x++)for(let z=1.5;z<7.4;z++)box(0xa99376,x,.108,z,.984,.014,.984);
 box(blue,-3,.47,4.05,4.5,.71,.7);box(iron,-3,.164,4.05,4.56,.1,.73);
 for(let i=0;i<28;i++)box(oak,-5.13+i*.157,.44,4.41,.137,.46,.044);
 box(gold,-3,.71,4.435,4.48,.055,.04);box(wood,-3,.825,4.05,4.68,.101,.83);
 box(led,-3,.761,4.45,4.45,.024,.025,0,0,lit);
 box(black,-3.9,.905,4,.32,.04,.21);box(iron,-3.9,1.04,4,.056,.26,.06);
 box(black,-3.9,1.22,4,.62,.38,.076);box(blue,-3.9,1.22,4.044,.57,.325,.014,0,0,lit);
 for(let j=0;j<4;j++)box(j?cream:led,-4.01,1.31-.05*j,4.056,.25,.018,.01,0,0,lit);
 box(iron,-3.93,.896,4.27,.51,.031,.17);
 for(let j=0;j<3;j++)for(let i=0;i<10;i++)box(steel,-4.14+i*.046,.913,4.22+.042*j,.033,.005,.03);
 box(iron,-1.41,.999,4.06,.31,.25,.31);box(cream,-1.41,1.15,4.06,.24,.14,.02);
 box(black,-2.21,.934,4.27,.147,.102,.2);box(led,-2.21,.991,4.23,.115,.01,.084,0,0,lit);
 sign('VERTS',-3,1.82,1.122,3.02,.78);
 box(blue,-3,1.82,1.105,3.27,.97,.018);
 for(const x of [-5.61,-.39]){
  box(iron,x,.56,1.4,1.42,.9,.47);box(oak,x,1.02,1.4,1.49,.07,.55);
  for(let j=0;j<4;j++)box(steel,x,.26+j*.196,1.65,1.19,.031,.038);
 }
 for(const x of [-7.58,1.59]){
  for(const z of [1.55,3.65,5.75])box(iron,x,.995,z,.64,1.79,.071);
  for(const y of [.18,.92,1.67])box(wood,x,y,3.65,.66,.064,4.24);
  for(let j=0;j<10;j++){
   const z=1.81+j*.404;
   if(x<0){
    for(const y of [.55,1.29]){
     part(tire,black,x,y,z,.68,.68,1.34);
     for(const a of [-1,1])part(tire,iron,x,y,z+a*.099,.565,.565,.37);
    }
   }else{
    for(const y of [.35,.62])cyl(j%3?iron:gold,x,y, z,.29,.25,.29);
    box(j%2?blue:red,x,1.18,z,.34,.45,.31);box(cream,x-.174,1.18,z,.015,.21,.23);
    cyl(gold,x,1.44,z,.11,.08,.11);
   }
  }
 }
 for(const x of [-5.4,-.6,4.25,8.25])for(const z of [2.74,5.71]){
  box(iron,x,2.6,z,1.42,.093,.2);box(0xffedc7,x,2.541,z,1.34,.04,.16,0,0,lit);
 }
 for(const x of [4.25,8.25]){
  box(iron,x,.52,1.47,3.48,.88,.71);box(wood,x,1,1.47,3.6,.12,.8);
  box(blue,x,1.65,1.14,3.4,1.08,.067);
  for(let j=0;j<9;j++){
   const a=x-1.41+j*.355;
   box(steel,a,1.73,1.2,.048,.37+(j%4)*.08,.059);
   cyl(steel,a,1.93+(j%4)*.04,1.2,.107,.14,.107,Math.PI/2);
   box(j%2?red:gold,a,1.48,1.21,.077,.19,.074);
  }
 }
 for(const [x,z] of [[2.4,3.25],[10.15,4.5]]){
  box(red,x,.54,z,.58,.89,1.15);box(black,x,1,z,.6,.075,1.2);
  for(let i=0;i<5;i++)box(steel,x+(x<5?.3:-.3),.28+.14*i,z,.04,.037,.91);
 }
 for(const x of [2.45,10.12])for(let j=0;j<4;j++)
  part(tire,black,x,.206+j*.203,2.39,.76,.76,.8,0,0,matte,Math.PI/2);
 layer=root;
 const onPad=id=>id==='plow'||id==='seed'||id==='fertilizer',shadows={};
 for(const [id,x,z,,w,d] of exhibits){
  const y=onPad(id)?.116:.02,m=onPad(id)?shade:spot;
  shadows[id]=[cyl(0x322a1f,x+.1,y,z+.09,w*1.17,.004,d*1.05,0,0,m),cyl(0x211e18,x,y+.004,z,w,.004,d*.92,0,0,m)];
 }
 for(const b of batches){
  const {g,m,parts,parent}=b,mesh=b.mesh=new T.InstancedMesh(g,m,parts.length);
  parts.forEach(([matrix,color],i)=>{mesh.setMatrixAt(i,matrix);mesh.setColorAt(i,color);});
  parent.add(mesh);
 }
 // Render only the nearby inventory, independent of the simulation and saves.
 let next=0;const models={},gone=new T.Matrix4().makeScale(0,0,0);
 function update(camera){
  const dist=Math.hypot(camera.x-site.x,camera.z-site.z-12,camera.y);
  inside.visible=dist<44;stock.visible=dist<52;
  if(!stock.visible||next===exhibits.length)return;
  show(exhibits[next++]);
 }
 function show([id,x,z,yaw]){
  if(layout.sold.has(id)||models[id])return;
  const model=models[id]=showroomModel(id);
  model.position.set(x,onPad(id)?.115:.004,z);model.rotation.y=yaw;
  stock.add(model);
 }
 // Vendido: o modelo de exposição sai e o veículo de verdade assume a mesma vaga.
 function sell(id){
  if(layout.sold.has(id))return;
  layout.sold.add(id);if(models[id]){stock.remove(models[id]);delete models[id];}
  for(const [b,i] of shadows[id]){b.mesh.setMatrixAt(i,gone);b.mesh.instanceMatrix.needsUpdate=true;}
 }
 function unsell(id){
  if(!layout.sold.delete(id))return;
  show(exhibits.find(e=>e[0]===id));
  for(const [b,i] of shadows[id]){b.mesh.setMatrixAt(i,b.parts[i][0]);b.mesh.instanceMatrix.needsUpdate=true;}
 }
 // Pose de direção do veículo exatamente onde ele está exposto.
 function bayPose(id){
  const bay=bays.find(b=>b[0]===id);if(!bay)return null;
  const [,x,z,yaw]=bay,o=showroomModel(id).userData.offset,c=Math.cos(yaw),s=Math.sin(yaw);
  return {x:site.x+x+o.x*c+o.z*s,z:site.z+z-o.x*s+o.z*c,yaw};
 }
 return {...layout,root,stock,update,sell,unsell,bayPose};
}
