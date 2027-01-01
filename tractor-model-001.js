import {set7Identity,set7Sides,bakeSet7Badge} from './set7-brand-001.js?v=001';
import * as T from 'three';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';
import {parts as MODEL,keys as MODEL_KEYS,colors as MODEL_COLORS} from './modelos/trator-grande.js?v=001';
import {buildCompactImplement,EYE_HEIGHT} from './compact-implements-001.js?v=001';
import {buildTrackedBody,createCrawlerTracks,TRACKED_PAINT} from './tracked-tractor-model-001.js?v=001';

const paint={green:0x426f43,light:0x608653,shadow:0x294b32,gold:0xc89735,goldEdge:0xe0b657,
 steel:0x6a7371,dark:0x252e2d,rubber:0x252928,tread:0x363c3a,inside:0x4f5141,glass:0xabc4c4,lamp:0xffda96,red:0xc45943};
// Loader limits depend on both arm and bucket; +pitch dumps toward
// the cutting edge. 50° rollback and 64° dump in chassis coordinates.
export const LOADER_ROLLBACK=-.88,LOADER_DUMP=1.12;
export function loaderCurl(arm,tilt){return Math.max(Math.max(-1.32,LOADER_ROLLBACK-arm),Math.min(Math.min(1.72,LOADER_DUMP-arm),tilt));}
export const TRACTOR_EYE=Object.freeze([-.09,1.365,-.465]);
// Trator de pneus: corpo, rodas, pá e cabine vêm do Blender, uma malha por peça móvel.
// O de esteiras continua montado aqui embaixo. Pontos de engate, eixos e pinos são os mesmos nos dois.
// Unidade dos implementos grandes e ângulo do engate livre: iguais aos do FABSE7.
const HITCH_UNIT=.014,HITCH_UP=.29;
const WHEEL_EYE=Object.freeze([0,1.365,-.475]),MODEL_PAINT=Object.fromEntries(MODEL_KEYS.map((k,i)=>[k,parseInt(MODEL_COLORS[i],16)]));
const decoded=new Map();
function modelPart(name){
 if(!decoded.has(name)){
  const [n,raw]=MODEL[name],data=Uint8Array.from(atob(raw),c=>c.charCodeAt(0)),view=new DataView(data.buffer),byKey=new Map();
  for(let i=n*7;i<data.length;i+=6){
   const tri=[0,2,4].map(k=>view.getUint16(i+k,true)*7),key=MODEL_KEYS[data[tri[0]+6]];
   if(!byKey.has(key))byKey.set(key,[]);
   for(const v of tri)for(const k of [0,2,4])byKey.get(key).push(view.getInt16(v+k,true)/16000);
  }
  decoded.set(name,byKey);
 }
 return decoded.get(name);
}

/** Shared flat-shaded materials, with static surfaces merged per color and pivot. */
export function createAgroTractor(scene,{accent,scale=1,tracked=false}={}){
 const base0=tracked?{...paint,...TRACKED_PAINT}:MODEL_PAINT;
 const palette=tracked||!accent?base0:{...base0,green:accent,light:new T.Color(accent).multiplyScalar(1.24).getHex(),shadow:new T.Color(accent).multiplyScalar(.65).getHex()};
 const root=new T.Group();root.scale.setScalar(scale);root.name='agro_tractor';set7Identity(root,tracked?'tracked':accent?'medium':'tractor');scene.add(root);
 const groups=new Map(),meshes=[];
 const opaque=new T.MeshStandardMaterial({vertexColors:true,roughness:.79,metalness:.07,flatShading:true});
 const glass=new T.MeshStandardMaterial({color:palette.glass,opacity:.27,transparent:true,depthWrite:false,side:T.DoubleSide,roughness:.18,metalness:.05,flatShading:true});
 const tmp=new T.Vector3(),axis=new T.Vector3(0,1,0),eye=new T.Vector3(...tracked?TRACTOR_EYE:WHEEL_EYE);
 let tireRoll=0,arm=-.025,raised=false;
 function geom(parent,key,g,x=0,y=0,z=0,rx=0,ry=0,rz=0){
  if(g.index){const h=g.toNonIndexed();g.dispose();g=h;}
  g.rotateX(rx).rotateY(ry).rotateZ(rz).translate(x,y,z);
  if(!groups.has(parent))groups.set(parent,new Map());
  const m=groups.get(parent);if(!m.has(key))m.set(key,[]);
  m.get(key).push(g);return g;
 }
 const box=(p,k,x,y,z,w,h,d,rx=0,ry=0,rz=0)=>geom(p,k,new T.BoxGeometry(w,h,d),x,y,z,rx,ry,rz);
 const cyl=(p,k,x,y,z,a,b,l,n=10,rot=0)=>geom(p,k,new T.CylinderGeometry(a,b,l,n),x,y,z,0,0,rot);
 function prism(p,k,front,back){
  const pts=[],uv=[];
  const v=(a,b,c)=>{pts.push(...a,...b,...c);uv.push(0,0,1,0,1,1);};
  for(let i=1;i<front.length-1;i++){v(front[0],front[i],front[i+1]);v(back[0],back[i+1],back[i]);}
  for(let i=0;i<front.length;i++){const j=(i+1)%front.length;v(front[i],back[i],back[j]);v(front[i],back[j],front[j]);}
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pts,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.computeVertexNormals();geom(p,k,g);
 }
 function beam(p,k,a,b,w,d=w){
  const A=new T.Vector3(...a),B=new T.Vector3(...b),D=B.clone().sub(A);
  const geo=new T.BoxGeometry(w,D.length(),d);
  geo.applyQuaternion(new T.Quaternion().setFromUnitVectors(axis,D.normalize()));A.lerp(B,.5);
  geom(p,k,geo,A.x,A.y,A.z);
 }
 const hood=(z,w,b,h)=>[[-w,b,z],[w,b,z],[w,h-.075,z],[w-.072,h,z],[-w+.072,h,z],[-w,h-.075,z]];
 // Peça do Blender. O lado esquerdo é o direito espelhado, para o desenho do pneu sair certo.
 function piece(parent,name,mirror=false){
  for(const [key,points] of modelPart(name)){
   const p=new Float32Array(points);
   if(mirror)for(let i=0;i<p.length;i+=9){
    for(let k=0;k<3;k++){const v=p[i+3+k];p[i+3+k]=p[i+6+k];p[i+6+k]=v;}
    p[i]*=-1;p[i+3]*=-1;p[i+6]*=-1;
   }
   const g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(p,3));g.setAttribute('uv',new T.BufferAttribute(new Float32Array(p.length/3*2),2));g.computeVertexNormals();geom(parent,key,g);
  }
 }
 const wheels=[],crawler=tracked?createCrawlerTracks(root,{box,cyl,beam}):null;
 let steering,weights=null,mount=null;
 if(tracked){
 box(root,'dark',0,.34,-.04,.77,.27,1.67);box(root,'steel',0,.31,.82,.73,.13,.18);
 buildTrackedBody(root,{box,cyl,prism,beam,geom});
 // Cab frame, tinted individual panes, roof and lights.
 const base=[[-.319,.637,-.87],[.319,.637,-.87],[.319,.637,.119],[-.319,.637,.119]];
 const top=[[-.308,1.516,-.745],[.308,1.516,-.745],[.308,1.516,.012],[-.308,1.516,.012]];
 box(root,'dark',0,.626,-.34,.676,.081,1.02);
 for(let i=0;i<4;i++){
  const j=(i+1)%4;beam(root,'dark',base[i],top[i],.051);beam(root,'dark',top[i],top[j],.056);
  const pane=new T.BufferGeometry(),points=[base[i],base[j],top[j],base[i],top[j],top[i]].flat();
  pane.setAttribute('position',new T.Float32BufferAttribute(points,3));pane.setAttribute('uv',new T.Float32BufferAttribute([0,0,1,0,1,1,0,0,1,1,0,1],2));pane.computeVertexNormals();geom(root,'glass',pane);
 }
 const roof=([x,z],y,w,d)=>[[-w+x,y,-d+z+.074],[-w+x+.077,y,-d+z],[w+x-.077,y,-d+z],[w+x,y,-d+z+.074],[w+x,y,d+z-.074],[w+x-.077,y,d+z],[-w+x+.077,y,d+z],[-w+x,y,d+z-.074]];
 prism(root,'green',roof([0,-.365],1.522,.407,.485),roof([0,-.365],1.627,.368,.441));
 box(root,'light',0,1.629,-.385,.44,.012,.49);
 {
  box(root,'trim',0,1.638,-.331,.557,.030,.641);
  box(root,'chrome',0,1.660,-.330,.265,.014,.159);
  for(const side of [-1,1]){
   box(root,'trackSteel',side*.304,1.633,-.302,.040,.032,.641);
   cyl(root,'warning',side*.267,1.666,-.583,.024,.032,.047,8);
   box(root,'trackSteel',side*.255,1.493,.095,.146,.059,.066);
   box(root,'headlamp',side*.255,1.498,.134,.111,.036,.013);
  }
  beam(root,'trim',[.249,1.624,-.540],[.264,1.827,-.55],.008);
 }
 for(const s of [-1,1]){
  box(root,'lamp',s*.281,1.522,.104,.083,.052,.031);
  box(root,'goldEdge',s*.37,1.534,.052,.065,.034,.038);
  beam(root,'dark',[s*.315,1.4,.03],[s*.478,1.39,.103],.026);
  box(root,'dark',s*.478,1.329,.105,.075,.145,.043);
  box(root,'steel',s*.478,1.329,.081,.056,.116,.009);
  beam(root,'dark',[s*.322,.808,-.53],[s*.321,1.479,-.53],.027);
  box(root,'steel',s*.332,1.013,-.55,.019,.024,.105);
 }
 beam(root,'dark',[.27,1.461,.033],[.075,1.064,.068],.016,.012);
 // Visible from inside: padded seat, instrument panel and a pivoted three-spoke wheel.
 box(root,'inside',-.088,.825,-.396,.284,.111,.271);
 box(root,'inside',-.088,1.044,-.517,.279,.375,.091,-.119);
 box(root,'dark',-.088,.743,-.395,.146,.127,.177);
 box(root,'dark',-.058,.945,.060,.46,.152,.233,-.28);
 box(root,'steel',-.085,1.024,.067,.209,.012,.089,-.28);
 box(root,'lamp',-.116,1.034,.052,.088,.010,.038,-.28);
 for(const y of [.809,.825,.842])box(root,'gold',.193,y,-.233,.028,.015,.053);
 const column=new T.Group();column.position.set(-.082,1.152,-.028);column.rotation.x=.646;root.add(column);
 steering=new T.Group();steering.name='steering_wheel';column.add(steering);
 geom(steering,'dark',new T.TorusGeometry(.138,.017,5,16),0,0,0,Math.PI/2);
 cyl(steering,'steel',0,0,0,.037,.039,.03,8);
 for(let i=0;i<3;i++){const a=i*Math.PI*2/3;beam(steering,'dark',[0,0,0],[Math.sin(a)*.125,0,Math.cos(a)*.125],.022);}
 }else{
  piece(root,'Hull');piece(root,'Glass');
  const column=new T.Group();column.position.set(0,1.152,-.028);column.rotation.x=.646;root.add(column);
  steering=new T.Group();steering.name='steering_wheel';column.add(steering);piece(steering,'Steering');
  for(const [front,r,x,z] of [[false,.458,.522,-.572],[true,.29,.463,.607]])for(const s of [-1,1]){
   const pivot=new T.Group(),wheel=new T.Group();pivot.position.set(x*s,r,z);pivot.add(wheel);root.add(pivot);
   pivot.name=front?'front_steering':'rear_axle';wheel.name='wheel_roll';wheels.push({pivot,wheel,front,r,s});
   piece(wheel,front?'FrontWheel':'RearWheel',s<0);if(front)piece(pivot,'FrontFender',s<0);
  }
  // Os pesos do nariz ocupam o lugar por onde a pá passa: um ou outro.
  weights=new T.Group();weights.name='Pesos dianteiros';mount=new T.Group();mount.name='Suporte da pá';mount.visible=false;root.add(weights,mount);
  piece(weights,'Weights');piece(mount,'LoaderMount');
 }
 // Twin loader arms and a welded open bucket, with moving hydraulic rods.
 const frontImplement=new T.Group();frontImplement.name='Pá carregadeira removível';scene.add(frontImplement);frontImplement.visible=false;
 const loader=new T.Group();loader.position.set(0,.768,.127);frontImplement.add(loader);
 const cylinders=[],bucketCylinders=[];
 if(!tracked)piece(loader,'LoaderArms');
 for(const s of [-1,1]){
  const x=s*.362;
  if(tracked){
  beam(loader,'green',[x,0,0],[s*.38,.079,.776],.119,.137);
  beam(loader,'green',[s*.38,.079,.776],[s*.40,-.432,1.203],.121,.126);
  box(loader,'gold',s*.387,.071,.752,.157,.218,.16,.49);
  cyl(loader,'steel',s*.463,.108,.772,.038,.038,.036,8,Math.PI/2);
  cyl(loader,'gold',s*.411,-.48,1.245,.058,.058,.12,8,Math.PI/2);
  beam(loader,'green',[s*.40,-.432,1.203],[s*.411,-.48,1.245],.12,.12);
  }
  const basePin=new T.Vector3(s*.426,.486,.318),tipPin=new T.Vector3(s*.424,.076,.716);
  cylinders.push({basePin,tipPin});
 }
 if(tracked)beam(loader,'shadow',[-.377,.01,.68],[.377,.01,.68],.107);
 const bucket=new T.Group();bucket.position.set(0,-.48,1.245);loader.add(bucket);
 if(tracked){
 box(bucket,'dark',0,-.009,.128,1.15,.044,.48,.067);
 box(bucket,'dark',0,.145,-.106,1.145,.318,.053,-.269);
 box(bucket,'steel',0,.015,.383,1.18,.035,.112,.095);
 box(bucket,'steel',0,.279,-.154,1.16,.046,.088);
 }else piece(bucket,'Bucket');
 for(const s of [-1,1]){
  if(tracked){
  const x=s*.565,B=[-.012,.271,.329],Z=[.386,-.154,-.07];
  prism(bucket,'steel',B.map((y,i)=>[x+.013,y,Z[i]]),B.map((y,i)=>[x-.013,y,Z[i]]));
  box(bucket,'dark',s*.579,.089,.100,.047,.06,.45,.49);
  // Mounting ears live on the bucket, with the shared hinge on the
  // loader end. The hydraulic lug turns with the bucket.
  beam(bucket,'steel',[s*.411,0,0],[s*.46,.18,-.105],.11,.095);
  beam(bucket,'steel',[s*.46,.18,-.105],[s*.52,.24,-.13],.09,.08);
  cyl(bucket,'steel',s*.411,0,0,.050,.050,.15,10,Math.PI/2);
  cyl(bucket,'gold',s*.46,.18,-.105,.045,.045,.13,10,Math.PI/2);
  }
  bucketCylinders.push({basePin:new T.Vector3(s*.46,.04,.79),tipPin:new T.Vector3(s*.46,.18,-.105)});
 }
 // Trator de pneus: implemento compacto no engate. Esteiras: três pontos na mesma medida do FABSE7, para os implementos grandes.
 const tools=tracked?null:Object.fromEntries(['plow','seed'].map(id=>{
  const def=buildCompactImplement(id);root.add(def.group);def.stands.visible=def.group.visible=false;
  def.group.position.set(0,-.027,-.88);return [id,def];
 }));
 let lift=null,socket=null,upper=null,tow=null,hitched=false,hitchAngle=HITCH_UP;
 if(tracked){
  const rear=new T.Group();rear.name='Engate de três pontos';rear.scale.setScalar(HITCH_UNIT);root.add(rear);
  lift=new T.Group();lift.name='braços inferiores';lift.position.set(0,26,-58);socket=new T.Group();socket.name='engate_3p';socket.position.z=-19;
  upper=new T.Group();upper.name='terceiro ponto';upper.position.set(0,42,-58);tow=new T.Group();tow.position.set(0,20,-72);
  rear.add(lift,upper,tow);lift.add(socket);
  box(rear,'dark',0,33,-60,25,24,6);box(rear,'shadow',0,44,-61,15,4,5);box(rear,'steel',0,19,-66,7,3,12);cyl(rear,'steel',0,22,-70,1.5,1.5,6,8);
  box(upper,'steel',0,0,-9.5,2.2,2.2,19);cyl(upper,'dark',0,0,-19,2.1,2.1,4,10,Math.PI/2);
  for(const s of [-1,1]){
   box(lift,'green',s*10,0,-9.5,2.8,3,19);cyl(lift,'dark',s*10,0,-19,2.5,2.5,3.6,10,Math.PI/2);cyl(lift,'chrome',s*10,0,-19,1.3,1.3,4,8,Math.PI/2);
   beam(lift,'steel',[s*10,1,-12],[s*10,12,-7],1.8);
  }
 }
 function attachBatch(parent,geos,material){
  if(!geos.length)return;
  const g=mergeGeometries(geos);for(const a of geos)a.dispose();
  const m=new T.Mesh(g,material);m.renderOrder=material===glass?3:0;parent.add(m);meshes.push(m);
 }
 const tint=new T.Color();
 for(const [parent,colors] of groups){
  const solid=[];
  for(const [key,geos] of colors){
   if(key==='glass'){attachBatch(parent,geos,glass);continue;}
   tint.setHex(palette[key]);
   for(const g of geos){
    const n=g.attributes.position.count,v=new Float32Array(n*3);
    for(let i=0;i<v.length;i+=3){v[i]=tint.r;v[i+1]=tint.g;v[i+2]=tint.b;}
    g.setAttribute('color',new T.BufferAttribute(v,3));solid.push(g);
   }
  }
  attachBatch(parent,solid,opaque);
 }
 // Four hydraulic cylinders, eight moving elements in two draw calls.
 const jackObj=new T.Object3D(),jackA=new T.Vector3(),jackB=new T.Vector3(),jackDir=new T.Vector3();
 function jackMesh(k,r){const indexed=new T.CylinderGeometry(r,r,1,8),g=indexed.toNonIndexed();indexed.dispose();
  const color=new Float32Array(g.attributes.position.count*3);tint.setHex(palette[k]);
  for(let i=0;i<color.length;i+=3){color[i]=tint.r;color[i+1]=tint.g;color[i+2]=tint.b;}
  g.setAttribute('color',new T.BufferAttribute(color,3));const m=new T.InstancedMesh(g,opaque,4);
  m.instanceMatrix.setUsage(T.DynamicDrawUsage);m.frustumCulled=false;frontImplement.add(m);return m;}
 const barrelMesh=jackMesh('dark',.040),rodMesh=jackMesh('steel',.022);
 function jackSpan(mesh,i,a,b,start,end){jackDir.subVectors(b,a);const len=jackDir.length();
  jackObj.position.copy(a).lerp(b,(start+end)*.5);jackObj.quaternion.setFromUnitVectors(axis,jackDir.normalize());
  jackObj.scale.set(1,Math.max(.001,len*(end-start)),1);jackObj.updateMatrix();mesh.setMatrixAt(i,jackObj.matrix);}
 let loaderStand=null,loaderMounted=false,loaderDump=0,manual=false,armGoal=-.26,tiltGoal=-.18,tiltNow=0;
 function setLoader(mounted,stand){
  if(loaderMounted!==mounted){
   (mounted?root:scene).add(frontImplement);frontImplement.position.set(0,0,0);frontImplement.rotation.set(0,0,0);
   raised=true;loaderDump=0;armGoal=-.26;tiltGoal=-.18;
  }
  loaderMounted=mounted;loaderStand=stand;if(weights){weights.visible=!mounted;mount.visible=mounted;}
  frontImplement.visible=mounted||!!stand;
  if(!mounted&&stand){frontImplement.position.set(stand.x,.027,stand.z);frontImplement.rotation.y=stand.yaw;}
 }
 bakeSet7Badge(meshes.find(m=>m.parent===root&&m.material===opaque),set7Sides(root,tracked?{x:.366,y:.923,z:.29,width:.41,height:.10,angle:-.06}:{x:.260,y:.655,z:.52,width:.24,height:.062,angle:.018}));
 function render({x,z,yaw=0,steer=0,travel=0,dt=.016,tool=null,down=false,ground=0,pitch=0,roll=0,cutGround=0}){
  root.position.set(x,.027+ground,z);root.rotation.set(pitch,yaw,roll,'YXZ');
  tireRoll+=travel;if(crawler&&travel)crawler.update(travel/scale,steer);
  for(const w of wheels){w.pivot.rotation.y=w.front?steer*(1+w.s*steer*.18):0;w.wheel.rotation.x=tireRoll/w.r;}
  steering.rotation.y=-steer*3.7;
  if(tracked){
   const goal=down?-.48:hitched?.17:HITCH_UP;
   hitchAngle=dt?hitchAngle+Math.max(-dt*1.16,Math.min(dt*1.16,goal-hitchAngle)):goal;
   lift.rotation.x=upper.rotation.x=hitchAngle;socket.rotation.x=-hitchAngle;
  }else for(const id of ['plow','seed']){
   const def=tools[id];def.group.visible=tool===id;if(tool!==id)continue;
   def.lift.rotation.x+=(Number(!down)*.28-def.lift.rotation.x)*Math.min(1,dt*9);
   if(down)def.spin+=travel/def.radius;for(const d of def.rollers)d.rotation.x=def.spin;
  }
  if(!loaderMounted&&!loaderStand)return;
  loaderDump=Math.max(0,loaderDump-dt);
  const trim=Math.max(-.11,Math.min(.58,.19+(ground-cutGround-1.74*pitch)*.67));
  const goal=loaderMounted?(manual?armGoal:raised?-.34:trim):.14;
  arm+=(goal-arm)*Math.min(1,dt*8);loader.rotation.x=arm;
  const tip=loaderDump>0?Math.min(1,(.76-loaderDump)*9,loaderDump*5)*.77:0;
  const phi=loaderCurl(arm,manual&&loaderMounted?tiltGoal:-arm*.65+tip);
  tiltNow+=(phi-tiltNow)*Math.min(1,dt*10);
  bucket.rotation.x=tiltNow;
  loader.updateMatrix();bucket.updateMatrix();
  let i=0;
  for(const h of cylinders){jackA.copy(h.basePin);jackB.copy(h.tipPin).applyMatrix4(loader.matrix);
   jackSpan(barrelMesh,i,jackA,jackB,0,.61);jackSpan(rodMesh,i++,jackA,jackB,.56,1);}
  for(const h of bucketCylinders){jackA.copy(h.basePin).applyMatrix4(loader.matrix);jackB.copy(h.tipPin).applyMatrix4(bucket.matrix).applyMatrix4(loader.matrix);
   jackSpan(barrelMesh,i,jackA,jackB,0,.61);jackSpan(rodMesh,i++,jackA,jackB,.56,1);}
  barrelMesh.instanceMatrix.needsUpdate=rodMesh.instanceMatrix.needsUpdate=true;
 }
 return {root,render,lift,socket,hitchBack:0,setAttached(on){hitched=!!on;},towPoint:out=>tow.getWorldPosition(out),stats:{drawCalls:meshes.length+2+Number(!!crawler),triangles:4*(barrelMesh.geometry.attributes.position.count+rodMesh.geometry.attributes.position.count)/3+meshes.reduce((a,m)=>a+m.geometry.attributes.position.count/3,0)+(crawler?.triangles??0)},
  eye:out=>root.localToWorld(out.copy(eye)),
  setInterior(value){glass.opacity=value?.08:.27;},setLoader,
  get bucketRaised(){return raised;},toggleBucket(){if(loaderMounted)raised=!raised;return raised;},
  tipBucket(){loaderDump=.76;},
  bucketFrame:bucket,loaderRoot:frontImplement,loaderJoint:loader,loaderHydraulics:{barrelMesh,rodMesh},
  get loaderPose(){return {arm:armGoal,tilt:tiltGoal};},
  configureLoader(saved){
   manual=true;
   armGoal=Number.isFinite(saved?.arm)?Math.max(-.53,Math.min(.55,saved.arm)):-.26;
   tiltGoal=loaderCurl(armGoal,Number.isFinite(saved?.tilt)?saved.tilt:-.18);
  },
  controlLoader(lift,tip,dt,ground=0,cutGround=0,pitch=0){
   if(!loaderMounted)return;
   const cap=Math.max(-.06,Math.min(.55,.31+(ground-cutGround-1.74*pitch)*.71));
   armGoal=Math.max(-.53,Math.min(cap,armGoal-lift*dt*.87));
   tiltGoal=loaderCurl(armGoal,tiltGoal+tip*dt*1.48);
   if(lift>.08&&Math.abs(tip)<.07&&tiltGoal>-.10)tiltGoal=Math.max(-.10,tiltGoal-lift*dt*2.2);
   // Do not let the cutting edge continue curling through solid ground.
   const bottom=.027+ground+.768-.48*Math.cos(armGoal)-1.245*Math.sin(armGoal)-pitch*1.74;
   const clearance=(bottom-cutGround+.13)/.424;
   // Ground clearance depends on world angle, not just the bucket joint.
   if(clearance<1)tiltGoal=loaderCurl(armGoal,Math.min(tiltGoal,Math.asin(Math.max(-.96,clearance))-armGoal-pitch));
  },
  bucketLip(out){return bucket.localToWorld(out.set(0,.015,.424));},
   bucketEdge(out){bucket.updateWorldMatrix(true,false);let i=0;for(const x of [-.57,-.285,0,.285,.57])for(const z of [.424,.31])out[i++].set(x,-.013,z).applyMatrix4(bucket.matrixWorld);return out;},
  dispose(){root.removeFromParent();frontImplement.removeFromParent();for(const m of meshes)m.geometry.dispose();for(const m of [barrelMesh,rodMesh]){m.geometry.dispose();m.dispose();}opaque.dispose();glass.dispose();crawler?.dispose();}};
}
