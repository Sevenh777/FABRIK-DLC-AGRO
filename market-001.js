import * as T from 'three';

// The point used by the truck and the guide stays in front of the sliding doors.
export const roadsideMarket={x:4,z:12};
export function roadside(p){return p.x===roadsideMarket.x&&p.z===roadsideMarket.z;}
export function marketSite(p,career){
 if(roadside(p))return {x:p.x,z:p.z-3,apron:3.6,road:9.5};
 if(career&&p.x===118&&p.z===97)return {x:p.x,z:p.z-3,apron:2.3,road:9.65};
 return {x:p.x+(career?3.6:-.8),z:p.z-(career?1.9:1.65),apron:career?4.78:2.26};
}
export function driveway(p,x,z,r=0){
 return !!p.road&&Math.abs(x-p.x)<=3+r&&z>=p.z+p.apron-r&&z<=p.z+p.road+r;
}
// Follow the dry strip between the river and deposits. The guide uses
// four-neighbour cells. Preflight the entire strip before changing the network.
export function marketRoad(world,blocked){
 const {mask,clear,spine}=world.publicRoads;
 const path=[],tiles=new Set();
 let x=roadsideMarket.x,z=roadsideMarket.z;
 for(const [X,Z] of [[4,23],[17,23],[17,29],[38,29],[38,33]]){
  while(x!==X||z!==Z){
   path.push(world.idx(x,z));
   for(let i=x-1;i<=x+1;i++)for(let j=z-1;j<=z+1;j++){
    const cell=world.idx(i,j);
    if(cell<0||blocked(cell,i,j))return null;
    if(j>=19&&!mask[cell])tiles.add(cell);
   }
   x+=Math.sign(X-x);z+=Math.sign(Z-z);
  }
 }
 if(!spine.includes(world.idx(x,z)))return null;
 return {tiles,connect(scene){
  const surface=new T.InstancedMesh(new T.BoxGeometry(1,.046,1),
   new T.MeshStandardMaterial({roughness:1}),tiles.size);
  surface.name='Estrada da cooperativa';
  let n=0;
  for(const i of tiles){
   const q=world.coords(i);
   surface.setMatrixAt(n,new T.Matrix4().makeTranslation(q.x,-.007,q.z));
   surface.setColorAt(n++,new T.Color(i%3===0?0xb39a79:0xb69e7b));
   mask[i]=clear[i]=1;
  }
  for(const i of path)mask[i]=clear[i]=1;
  world.publicRoads.spine=[...spine,...path];
  scene.add(surface);
 }};
}
export function buildMarket(scene,p){
 const root=new T.Group(),detail=new T.Group(),inside=new T.Group();
 root.name='FABRIK AGRO · Cooperativa Agrícola';root.position.set(p.x,0,p.z);
 root.add(detail,inside);scene.add(root);
 const green=0x244530,leaf=0x456638,ivory=0xeacfa0,cream=0xffedcc,iron=0x283637,metal=0x85908f,
 timber=0x854325,oak=0xbc743a,honey=0xd79850,red=0xaa3925,rust=0x773024,gold=0xf3ae23,
 dark=0x202424,cement=0x958778,black=0x151d21,white=0xf4efdc;
 const boxGeo=new T.BoxGeometry(),rodGeo=new T.CylinderGeometry(.5,.5,1,12),
 coneGeo=new T.CylinderGeometry(.08,.5,1,16),fruitGeo=new T.IcosahedronGeometry(.5),
 matte=new T.MeshStandardMaterial({roughness:.88,flatShading:true}),
 glass=new T.MeshBasicMaterial({color:0x94d9dc,transparent:true,opacity:.17,depthWrite:false}),
 light=new T.MeshBasicMaterial(),batches=[],o=new T.Object3D();
 let layer=root;
 function part(g,c,x,y,z,w,h,d,rz=0,ry=0,m=matte){
  let batch=batches.find(b=>b.layer===layer&&b.g===g&&b.m===m);
  if(!batch){batch={layer,g,m,items:[]};batches.push(batch);}
  o.position.set(x,y,z);o.scale.set(w,h,d);o.rotation.set(0,ry,rz,'YXZ');o.updateMatrix();
  batch.items.push([o.matrix.clone(),c]);
 }
 const box=(...a)=>part(boxGeo,...a),rod=(c,x,y,z,w,h,r=0)=>part(rodGeo,c,x,y,z,w,h,w,r);
 const obstacles=[];
 function block(x,z,w,d){obstacles.push({x,z,w:w/2,d:d/2});}
 const atlas=document.createElement('canvas');atlas.width=2048;atlas.height=1024;
 const ctx=atlas.getContext('2d'),tex=new T.CanvasTexture(atlas);
 tex.colorSpace=T.SRGBColorSpace;tex.anisotropy=4;
 const signs=new T.MeshBasicMaterial({map:tex}),boards=[],interiorBoards=[];
 function sign(str,x,y,z,w,h,bg=green,fg=cream,angle=0){
  const n=boards.length+interiorBoards.length,W=1024,H=n===0?256:100,X=n===0?0:(n-1)%2*1024,Y=n===0?0:256+Math.floor((n-1)/2)*108;
  ctx.fillStyle='#'+bg.toString(16).padStart(6,'0');ctx.fillRect(X,Y,W,H);
  ctx.fillStyle='#'+fg.toString(16).padStart(6,'0');ctx.textAlign='center';ctx.textBaseline='middle';
  ctx.font='bold '+Math.floor(H*.72)+'px sans-serif';ctx.fillText(str,X+W/2,Y+H*.54,W*.94);
  const g=new T.PlaneGeometry(w,h),uv=g.attributes.uv;
  for(let i=0;i<4;i++)uv.setXY(i,(X+2+uv.getX(i)*(W-4))/2048,1-(Y+2+(1-uv.getY(i))*(H-4))/1024);
  g.rotateY(angle);g.translate(x,y,z);(layer===inside?interiorBoards:boards).push(g);
 }
 // Gravel access and lighter verges. Keep clear of the deposit east of the drive.
 if(p.road){
  const d=p.road-p.apron,z=p.apron+d/2;
  box(0xb6a07f,0,-.032,z,6,.095,d);
  for(const s of [-1,1]){
   box(0xa18a69,s*2.88,.017,z,.24,.006,d);
   box(0xab9371,s*.75,.017,z,.26,.006,d);
   for(const u of [p.apron+.42,p.road-.54]){
    box(cream,2.84*s,.24,u,.098,.48,.098);
    box(green,2.84*s,.346,u,.102,.132,.102);
    box(gold,2.84*s,.44,u,.103,.045,.103);

   }
  }
  for(let i=0;i<145;i++){
   const x=2.6*Math.sin(31.1*i),a=z+(d-.16)*.5*Math.cos(8.342*i);
   box(i%2?0x9f896c:0xcab493,x,.023,a,.048+.019*(i%4),.005,.039,0,i);
  }
 }
 // Level apron.
 const end=p.apron;
 box(0xb6a07f,2,-.032,(end-5.43)/2,11.98,.095,end+5.43);
 layer=detail;
 for(let i=0;i<112;i++){
  const x=2+5.87*Math.sin(i*145.67),z=1.36+(end-1.42)*(.5+.5*Math.cos(i*3.91));
  box(i%2?0x9c886d:0xc4ae8c,x,.017,z,.043+i%4*.029,.005,.039,0,i);
 }
 layer=root;
 // Slab, porch and tiled shop floor.
 // Timber fascia and wall trim
 box(cement,0,-.044,-2.61,7.75,.22,7.85);
 box(0x756453,0,.068,-2.14,7.54,.01,4.38);
 layer=inside;
 for(let i=0;i<12;i++)for(let j=0;j<7;j++)box([0xb7a185,0xc1ac91,0xbca588][(i*5+j)%3],(i-5.5)*.62,.077,-.31-j*.62,.611,.012,.611);
 layer=root;
 box(ivory,-3.75,1.31,-3.22,.14,2.52,6.44);box(leaf,0,1.31,-6.4,7.62,2.52,.14);
 for(const [z,d] of [[-1.95,3.9],[-6.15,.5]]){
  box(leaf,3.75,1.31,z,.14,2.52,d);box(cement,3.76,.31,z,.15,.49,d);
  for(let a=z-d/2+.06;a<z+d/2;a+=.14)box(green,3.83,1.54,a,.025,2,.026);
 }
 box(green,3.75,2.38,-4.9,.17,.36,2.08);
 // Clerestory to the warehouse.
 box(ivory,0,.5,-4.34,7.52,.88,.12);box(green,0,2.08,-4.34,7.52,.98,.12);
 for(let i=-3;i<=3;i++)box(timber,i,1.25,-4.34,.06,.73,.13);
 box(white,0,1.26,-4.34,7.5,.7,.012,0,0,glass);
 box(0xb29673,0,2.54,-3.2,7.6,.085,6.42);
 for(let i=0;i<13;i++)box(i%2?oak:0xb16a32,0,2.57+i*.099,-3.2,7.65-i*.584,.1,6.43);
 const pitch=.337;
 for(const s of [-1,1]){
  box(red,s*2.06,3.19,-3.2,4.4,.09,7.08,-s*pitch);
  box(green,s*2.05,3.12,.37,4.42,.125,.12,-s*pitch);
  box(green,s*4.13,2.45,-3.2,.11,.12,7.1);
  box(ivory,s*2.31,.31,0,3.03,.47,.14);
  box(ivory,s*2.31,1.98,0,3.03,1.1,.14);
  box(ivory,s*3.5,1.02,0,.6,1.05,.14);
  box(white,s*2,1,0,2.4,.95,.016,0,0,glass);
  for(const a of [.79,1.61,2.42,3.21])box(green,s*a,1,0,.058,1.07,.18);
  for(const a of [.52,1.24,1.47])box(green,s*2,a,0,2.5,.057,.185);
  box(green,s*3.75,1.27,.06,.15,2.55,.16);
  box(green,s*2.38,2.757,.06,.819,.1,.09,-s*.53);
  box(green,s*1.95,2.84,.04,.12,.7,.14);
  box(green,s*.62,3.303,.055,1.34,.11,.1,-s*.62);
  rod(green,s*3.88,1.26,-6.25,.09,2.52);
  layer=detail;
  for(let i=0;i<=32;i++)box(0xc14a30,s*2.06,3.245,.28-i*.218,4.4,.034,.032,-s*pitch);
  layer=root;
 }
 box(rust,0,3.94,-3.2,.19,.12,7.14);box(green,0,3.23,.055,.14,1.31,.15);
 box(green,0,2.52,.12,7.56,.13,.12);box(ivory,0,2.02,0,1.63,1.04,.16);
 box(green,0,1.54,0,1.65,.09,.19);
 box(green,0,2.44,.195,4.04,.9,.11);
 sign('FABRIK AGRO',.24,2.57,.252,3.39,.55);
 sign('COOPERATIVA AGRÍCOLA',.23,2.18,.253,3.22,.23);
 box(gold,-1.56,2.44,.267,.028,.68,.025,-.32);
 for(let i=0;i<6;i++)part(fruitGeo,gold,-1.75+.04*i+.164*(i%2),2.29+i*.084,.27,.116,.246,.058,i%2?-.98:.34);
 for(const x of [-1.56,1.56]){
  box(iron,x,3,.25,.047,.047,.47);rod(iron,x,2.93,.46,.05,.15);
  part(coneGeo,green,x,2.83,.46,.26,.12,.26);part(rodGeo,0xffe59c,x,2.768,.46,.18,.022,.18,0,0,light);
 }
 const awning=new T.Mesh(new T.BoxGeometry(7.87,.075,1.52),new T.MeshStandardMaterial({color:red}));
 awning.rotation.x=.21;awning.position.set(0,1.78,.69);root.add(awning);
 for(let i=-19;i<=19;i++){
  o.position.set(i*.202,1.827,.69);o.rotation.set(.21,0,0);o.scale.set(.023,.025,1.52);o.updateMatrix();
  batches.find(b=>b.layer===root&&b.g===boxGeo&&b.m===matte).items.push([o.matrix.clone(),0xc44e32]);
 }
 box(timber,0,1.562,1.22,7.65,.115,.14);
 for(const x of [-3.62,-1.35,1.35,3.62]){
  box(cement,x,.2,1.16,.245,.34,.245);box(oak,x,.94,1.16,.127,1.22,.127);
  for(const s of [-1,1])if(Math.abs(x+s*.44)<3.8)box(timber,x+s*.2,1.36,1.16,.56,.081,.093,s*.77);
  block(x,1.16,.18,.18);
 }
 for(let j=0;j<5;j++)box(cement,0,.032-j*.005,1.36+j*.084,1.61,.06-j*.01,.085);
 // Automatic glazed sliding doors.
 const doors=[];
 for(const s of [-1,1]){
  layer=new T.Group();doors.push(layer);root.add(layer);
  box(white,0,.79,0,.766,1.413,.015,0,0,glass);
  for(const a of [-1,1]){
   box(green,a*.365,.79,0,.043,1.41,.048);box(green,0,.79+a*.67,0,.77,.085,.048);
  }
  rod(gold,-s*.295,.78,.048,.026,.32);
  layer.position.set(s*.39,0,.133);
 }
 layer=detail;
 function pallet(x,y,z,w,d){
  for(const s of [-1,0,1])box(timber,x+s*w*.405,y+.045,z,.07,.09,d);
  for(let i=0;i<6;i++)box(oak,x,y+.104,z+(i-2.5)*d/6,w,.04,d*.148);
 }
 function sacks(x,y,z,n,c){
  pallet(x,y,z,.95,.57);
  for(let j=0;j<n;j++)for(const a of [-1,1]){
   const X=x+a*.224,Y=y+.205+.146*j;
   box(j%2?cream:white,X,Y,z,.419,.144,.5,0,.02*a);
   box(c,X,Y,z+.256,.113,.126,.015);box(c,X,Y+.074,z,.113,.008,.49);
   box(honey,X,Y+.011,z+.267,.041,.04,.01,.78);
  }
 }
 sacks(2.12,.067,.59,4,leaf);sacks(3.13,.067,.59,3,red);block(2.6,.6,1.98,.64);
 for(let k=0;k<2;k++){
  const x=-3.03+k*.85;
  for(let j=0;j<4;j++)box(j%2?oak:timber,x,.14+.115*j,.61,.796,.104,.64);
  for(const s of [-1,1])box(timber,x+.36*s,.3,.61,.06,.48,.67);
  for(let j=0;j<5;j++)for(let a=0;a<4;a++)part(fruitGeo,(k?[0x91ac32,0x588426]:[0xff8b0b,0xffb11e])[(a+j)%2],x+(j-2)*.144,.565+.042*Math.sin(j+a),.61+(a-1.5)*.143,.156,.151,.159);
 }
 block(-2.6,.61,1.7,.69);
 for(const s of [-1,1]){
  rod(cement,s*1.12,.23,.47,.31,.31);
  for(let j=0;j<7;j++)part(fruitGeo,j%2?leaf:0x77a544,s*1.12+.12*Math.sin(j),.49,.47+.09*Math.cos(j),.12,.42,.13,.78,j);
  block(s*1.12,.47,.31,.31);
 }
 box(timber,3.47,1.08,.1,.51,.46,.06);
 for(let j=0;j<3;j++)box(j===1?honey:white,3.32+.148*j,1.08+.04*Math.cos(j*3),.134,.12,.2,.01,.1-j*.09);
 // Shop. Labels share one atlas, products share geometry and vertex colours.
 layer=inside;
 for(const z of [-.58,-2.12,-3.86]){
  box(timber,0,2.43,z,7.42,.14,.13);
  for(const x of [-2.45,0,2.45]){
   box(iron,x,2.33,z,1.03,.065,.19);box(0xffefbd,x,2.29,z,.96,.032,.16,0,0,light);
  }
 }
 function goods(x,y,z,c,j,bag){
  if(bag){
   box(c,x,y+.119,z,.181,.238,.15);box(cream,x,y+.243,z,.19,.021,.156);
   box(white,x,y+.115,z+.077,.151,.122,.008);
   box(leaf,x,y+.197,z+.077,.163,.03,.007);
   box(j%2?gold:green,x,y+.115,z+.084,.066,.068,.01,.77);
   box(timber,x,y+.05,z+.084,.15,.009,.01);
  }else{
   rod(c,x,y+.087,z,.157,.174);rod(white,x,y+.098,z,.159,.079);
   rod(c,x,y+.189,z,.119,.037);rod(j%2?red:green,x,y+.224,z,.084,.043);
   box(leaf,x,y+.097,z+.08,.045,.047,.013,.7);
  }
 }
 for(const s of [-1,1]){
  const x=s*2.42;
  box(timber,x,1.04,-4.19,2.22,1.96,.15);block(x,-4.06,2.26,.52);
  for(const a of [-1,0,1])box(green,x+a*1.096,1,-4.02,.054,1.92,.38);
  for(let j=0;j<5;j++){
   const y=.186+j*.335;
   box(oak,x,y,-4.02,2.26,.048,.425);
   for(let i=0;i<10;i++)goods(x+(i-4.5)*.21,y+.025,-3.975,[cream,honey,leaf,white,red][(j+Math.floor(i/5))%5],j,s<0||j>2);
  }
  box(green,x,1.932,-3.99,2.29,.235,.403);
  sign(s<0?'SEMENTES':'NUTRIÇÃO',x,1.93,-3.784,1.65,.198);
  // Wall racks and island displays leave a central aisle and side aisles.
  box(timber,3.56*s,.87,-1.94,.181,1.6,3.6);block(3.46*s,-1.94,.45,3.6);
  for(let j=0;j<4;j++){
   const y=.16+.37*j;
   box(oak,3.48*s,y,-1.95,.43,.055,3.55);
   for(let i=0;i<15;i++){
    const z=-.39-i*.22;
    if(s<0){rod(i%3?cream:leaf,s*3.414,y+.13,z,.184,.215);rod(red,s*3.414,y+.258,z,.16,.041);}
    else{box(j%2?gold:green,s*3.413,y+.156,z,.185,.25,.188);box(cream,s*3.314,y+.16,z,.016,.13,.181);rod(white,s*3.412,y+.298,z,.09,.04);}
   }
  }
  const X=s*1.84;
  block(X,-1.43,.82,1.65);
  box(green,X,.39,-1.55,.51,.6,1.12);
  for(const a of [-1,1])for(let j=0;j<2;j++)for(let i=0;i<6;i++)
   rod(j?cream:leaf,X+a*.334,.296+.296*j,-.99-i*.213,.148,.204);
  for(let j=0;j<3;j++){
   const y=.164+.296*j;
   box(oak,X,y,-1.43,.86,.056,1.68);
   for(let a=0;a<4;a++)goods(X+(a-1.5)*.197,y+.029,-.735,s<0?leaf:gold,j,s<0);
  }
  for(let j=0;j<5;j++)for(let a=0;a<4;a++)goods(X+(a-1.5)*.197,.79,-1.03-j*.235,[cream,leaf,red,white,gold][j],j,s<0);
  box(green,X,1.189,-1.96,.793,.17,.067);
  box(iron,X,1.02,-1.96,.032,.28,.032);
  sign(s<0?'HORTA':'ADUBO',X,1.193,-1.922,.715,.14);
 }
 box(oak,0,.4,-2.67,2.32,.63,.65);block(0,-2.67,2.4,.75);
 for(let i=0;i<15;i++)box(i%3?honey:oak,(i-7)*.15,.42,-2.33,.141,.53,.036);
 box(timber,0,.14,-2.29,2.33,.1,.07);box(timber,0,.744,-2.67,2.47,.087,.78);
 box(honey,0,.788,-2.67,2.48,.024,.79);
 box(green,0,.442,-2.297,1.4,.264,.04);sign('FABRIK AGRO',0,.44,-2.274,1.31,.22);
 box(iron,.42,.82,-2.68,.32,.035,.21);box(iron,.42,.95,-2.69,.07,.27,.065);
 box(dark,.42,1.106,-2.67,.6,.35,.058);box(0x33464b,.42,1.105,-2.639,.56,.31,.012);
 sign('FABSE7',.42,1.139,-2.63,.355,.085,0x33464b,white);
 for(let j=0;j<8;j++)box(0x728189,.29+.035*j,1.02,-2.63,.014,.036,.011);
 box(cream,-.58,.821,-2.63,.35,.043,.29,0,.16);box(leaf,-.58,.852,-2.63,.36,.02,.3,0,.16);
 rod(iron,-.92,.887,-2.78,.12,.16);
 for(let i=0;i<3;i++)rod([red,gold,green][i],-.95+i*.032,.991,-2.78,.018,.196,(1-i)*.17);
 // Framed field map, pushpins and an analog wall clock.
 box(timber,-.39,1.274,-4.209,1.12,.62,.06);
 box(cream,-.39,1.274,-4.17,1.049,.553,.027);
 for(let i=0;i<5;i++)for(let j=0;j<3;j++)
  box([leaf,0x91a156,honey,0xc3b264][(i+j*j)%4],-.778+i*.191,1.114+j*.158,-4.148,.181,.15,.012);
 for(const x of [-.63,-.25,.01])part(fruitGeo,red,x,1.25+.13*Math.sin(x*12),-4.122,.049,.049,.049);
 for(const [z,c,w] of [[-4.19,iron,.535],[-4.14,cream,.47]]){
  const disk=new T.Mesh(new T.CylinderGeometry(w/2,w/2,.055,24),new T.MeshStandardMaterial({color:c}));
  disk.rotation.x=Math.PI/2;disk.position.set(.589,1.28,z);inside.add(disk);
 }
 for(let i=0;i<12;i++)box(iron,.589+.193*Math.sin(i*Math.PI/6),1.28+.193*Math.cos(i*Math.PI/6),-4.106,.012,.04,.01,-i*Math.PI/6);
 box(iron,.657,1.321,-4.09,.17,.018,.013,.55);box(iron,.534,1.318,-4.09,.132,.022,.014,-.6);
 box(green,0,1.858,-4.21,2.51,.44,.09);sign('COOPERATIVA',0,1.857,-4.158,2.29,.322);
 // Back stock, loading dock, steps and forklift
 layer=root;
 box(cement,.94,.205,-5.4,9.36,.55,2.2);box(cement,4.69,.204,-2.71,1.84,.55,3.3);
 block(4.7,-3.78,1.83,5.45);
 for(let i=0;i<6;i++){
  const h=.079*(6-i);
  box(cement,4.27,h/2,-.98+i*.15,.8,h,.153);
 }
 block(4.26,-.59,.82,.93);
 box(iron,3.918,.66,-1.16,.043,.53,.043);box(iron,3.918,.296,-.19,.043,.55,.043);
 for(let i=0;i<7;i++)box(iron,3.918,.916-i*.063,-1.16+i*.16,.05,.055,.19);
 for(let j=0;j<26;j++)box(j%2?gold:dark,5.621,.412,-1.185-j*.202,.025,.119,.203);
 box(iron,3.89,2.27,-4.5,.14,.085,3.72);
 for(let j=0;j<16;j++)box(j%2?green:leaf,3.91,1.345,-3.84+j*.108,.096,1.704,.109);
 sign('EXPEDIÇÃO',3.851,2.418,-4.89,1.69,.209,green,cream,Math.PI/2);
 layer=detail;
 for(let i=0;i<5;i++){
  const x=-3+i*1.34;
  for(let j=0;j<3;j++){
   const y=.51+.628*j;box(oak,x,y,-5.95,1.33,.054,.7);
   for(const a of [-1,1])box(i%2?0xa37d57:honey,x+a*.298,y+.26,-5.94,.561,.44,.576);
  }
  box(green,x-.64,1.48,-5.59,.06,1.98,.08);
 }
 sacks(2.65,.48,-4.87,4,leaf);
 for(const a of [4.36,5.12]){
  box(white,a,.884,-5.91,.681,.705,.683);rod(black,a,1.265,-5.91,.19,.059);
  for(let j=0;j<=4;j++){
   box(iron,a,.54+j*.17,-5.91,.707,.021,.705);
   box(iron,a-.34+j*.17,.88,-5.91,.017,.7,.707);
   box(iron,a,.88,-6.25+j*.17,.708,.7,.018);
  }
 }
 for(const s of [-1,1]){
  for(const z of [-2.27,-3.095]){
   rod(black,4.8+s*.297,.662,z,.364,.15,Math.PI/2);rod(metal,4.8+s*.38,.662,z,.19,.038,Math.PI/2);
   box(iron,4.8+s*.29,1.167,z,.041,.92,.041);
  }
  box(iron,4.8+s*.189,1.17,-3.307,.067,1.365,.084);
  box(iron,4.8+s*.18,.512,-3.74,.098,.049,.91);
 }
 box(gold,4.8,.859,-2.671,.61,.331,1.122);box(gold,4.8,1.062,-2.235,.662,.26,.398);
 box(dark,4.8,1.195,-2.49,.43,.415,.095);box(dark,4.8,1.078,-2.685,.43,.112,.423);
 rod(iron,4.8,1.187,-3.01,.042,.325);rod(dark,4.8,1.34,-3.01,.279,.038);
 box(iron,4.8,1.64,-2.66,.72,.08,1.009);
 // Twin silos and elevator
 layer=root;
 for(const x of [.54,2.85]){
  const h=3.63;
  rod(metal,x,h/2,-7.69,2,h);part(coneGeo,metal,x,h+.339,-7.69,2.16,.68,2.16);
  for(let i=0;i<=8;i++)rod(0x69777a,x,.108+i*.432,-7.69,2.028,.038);
  rod(iron,x,4.37,-7.69,.147,.22);box(metal,(x+1.69)/2,4.48,-7.69,1.2,.14,.14);
  block(x,-7.69,2,2);
 }
 box(iron,1.69,2.36,-7.69,.261,4.72,.351);box(metal,1.69,4.78,-7.69,.55,.41,.53);
 for(const s of [-1,1])box(gold,1.69+s*.142,2.45,-7.402,.034,4.85,.046);
 for(let j=0;j<25;j++)box(gold,1.69,j*.192+.13,-7.402,.31,.027,.044);
 // Contact shading on the tiled floor and porch without dynamic shadow maps.
 const shade=new T.MeshBasicMaterial({transparent:true,opacity:.19,depthWrite:false});
 for(const [x,z,w,d] of [[0,-2.67,2.65,.89],[-1.84,-1.43,1,1.79],[1.84,-1.43,1,1.79],[-3.4,-2.1,.62,4.05],[3.4,-2.1,.62,4.05],[0,-4.02,7.4,.71],[-2.61,.61,1.88,.84],[2.61,.61,2.19,.85]]){
  box(0x321a0e,x,z>0?.07:.086,z,w,.004,d,0,0,shade);
 }
 // Drive-through scale.
 box(cement,6.86,.013,-2.33,2.12,.051,5.76);
 for(let j=0;j<7;j++)box(j%2?0x52595a:0x636967,6.86,.046,-4.694+j*.788,1.81,.024,.771);
 for(const s of [-1,1])box(gold,6.86+s*.957,.073,-2.33,.103,.132,5.6);
 for(const b of batches){
  const mesh=new T.InstancedMesh(b.g,b.m,b.items.length);
  b.items.forEach(([matrix,color],i)=>{mesh.setMatrixAt(i,matrix);mesh.setColorAt(i,new T.Color(color));});
  b.layer.add(mesh);
 }
 for(const [parent,planes] of [[root,boards],[inside,interiorBoards]]){
  const geo=new T.BufferGeometry(),faces=planes.map(g=>g.toNonIndexed());
  for(const k of ['position','uv']){
   const data=faces.flatMap(g=>Array.from(g.attributes[k].array));
   geo.setAttribute(k,new T.Float32BufferAttribute(data,k==='uv'?2:3));
  }
  parent.add(new T.Mesh(geo,signs));
 }
 let opening=0;
 const yard=(x,z,r=0)=>driveway(p,x,z,r)||covered(x,z,r)||x>=p.x-3.92-r&&x<=p.x+8+r&&z>=p.z&&z<=p.z+p.apron+r;
 const covered=(x,z,r=0)=>x>=p.x-3.95-r&&x<=p.x+8+r&&z>=p.z-8.85-r&&z<=p.z+1.33+r;
 function blocks(x,z,drive=false){
  x-=p.x;z-=p.z;
  if(x< -4.2||x>5.92||z< -9||z>(p.road??1.58))return false;
  if(z>1.58)return Math.abs(Math.abs(x)-2.84)<.18&&
   (Math.abs(z-p.apron-.42)<.18||Math.abs(z-p.road+.54)<.18);
  if(drive&&x<3.96&&z> -6.6)return true;
  if(Math.abs(x)<3.94&&z<.16&&z> -6.57){
   if(Math.abs(x)>3.51||z< -4.09||(z>-.2&&Math.abs(x)>.6))return true;
  }
  return obstacles.some(q=>Math.abs(x-q.x)<q.w+.13&&Math.abs(z-q.z)<q.d+.13);
 }
 function update(cam,walker,dt){
  const x=cam.x-p.x,z=cam.z-p.z;
  root.visible=x*x+z*z<40000;detail.visible=x*x+z*z<900;inside.visible=x*x+z*z<225&&cam.y<5;
  const d=walker&&Math.abs(walker.x-p.x)<1.33?Math.abs(walker.z-p.z):10;
  opening=T.MathUtils.clamp(opening+(d<1.24?1:-1)*dt*5,0,1);
  if(d<.48)opening=1;
  doors.forEach((door,i)=>door.position.x=(i?1:-1)*(.39+.732*opening));
 }
 return {root,blocks,covered,yard,update,doors,inside,
  floor:(x,z)=>Math.abs(x-p.x)<3.85&&z>p.z-4.4&&z<p.z+1.31 ? .081 : 0,
  service:(x,z)=>Math.abs(x-p.x)<3.68&&z>p.z-4.3&&z<p.z+1.37};
}
