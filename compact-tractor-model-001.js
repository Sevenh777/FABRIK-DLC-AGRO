import {farmFinish} from './farm-finish-001.js?v=001';
import {set7Identity,set7Sides} from './set7-brand-001.js?v=001';
import * as T from 'three';
import {COMPACT_SCALE} from './compact-tractor-001.js?v=017';

const GRAIN={wheat:[0xdebb72,0xebdba8],corn:[0xe0a02c,0xf2bf48],canola:[0x3d3029,0x594538]};
export function createCompactRig(scene){
 const root=new T.Group(),cart=new T.Group(),bed=new T.Group(),steer=new T.Group(),wheels=[],rollWheels=[];
 root.name='agro-trator-pequeno';cart.name='agro-carretinha';set7Identity(root,'compact');set7Identity(cart,'trailer');root.rotation.order='YXZ';root.scale.setScalar(COMPACT_SCALE);scene.add(root,cart);
 const {box:B,disc:D,shell,tire,put,finish}=farmFinish();
 const orange=0xd95724,edge=0xf98b3f,ink=0x252c30,metal=0x929d9a,steel=0x515b60,blue=0x48647a;
 function wheel(p,x,z,r,w,front){
  const pivot=new T.Group(),spin=new T.Group();pivot.position.set(x,r,z);p.add(pivot);pivot.add(spin);
  tire(spin,Math.sign(x),r,w,p===root);
  if(p===root)wheels.push({pivot,spin,front,r});else rollWheels.push({spin,r});
 }
 B(root,ink,0,.30,0,.48,.19,1.38);
 D(root,steel,0,.222,.44,.046,.72);D(root,steel,0,.38,-.38,.085,.82);
 shell(root,orange,[[0,.23,.40,.78,.04],[.12,.265,.40,.823,.058],[.62,.263,.40,.80,.055],[.76,.224,.41,.74,.04]]);
 B(root,ink,0,.567,.766,.406,.29,.025);
 for(let j=0;j<8;j++)B(root,steel,0,.458+j*.022,.782,.374,.009,.014);
 B(root,ink,0,.316,.743,.57,.117,.16);
 B(root,metal,0,.331,.828,.36,.037,.014);
 for(const s of [-1,1]){
  B(root,0xffecc5,s*.125,.67,.786,.123,.063,.022);
  B(root,edge,s*.244,.515,.697,.022,.036,.115,0,-s*.29);
  B(root,edge,s*.266,.689,.372,.009,.019,.486);
  B(root,ink,s*.268,.49,.394,.013,.097,.392);
  for(let i=0;i<9;i++)B(root,steel,s*.278,.49,.235+i*.04,.012,.084,.012,.27);
  B(root,ink,s*.27,.338,-.02,.152,.033,.29);
  B(root,steel,s*.306,.25,.008,.114,.031,.204);
  B(root,steel,s*.29,.29,.01,.03,.092,.03);
  // Para-lama com abas inclinadas e lanternas embutidas.
  B(root,orange,s*.396,.805,-.394,.238,.047,.362);
  B(root,orange,s*.396,.745,-.642,.238,.047,.193,-.68);
  B(root,orange,s*.396,.737,-.14,.238,.046,.208,.78);
  B(root,orange,s*.277,.607,-.396,.028,.375,.376);
  B(root,ink,s*.4,.743,-.674,.16,.068,.043);
  B(root,0xba2b1c,s*.377,.746,-.70,.092,.044,.018);
  B(root,0xff9b1a,s*.45,.746,-.70,.041,.044,.018);
  B(root,ink,s*.257,1.014,-.546,.049,.93,.058,-.045);
  B(root,steel,s*.257,.776,-.536,.066,.153,.082);
  D(root,metal,s*.294,.78,-.535,.018,.02,'x',6);
  B(root,ink,s*.203,.764,-.329,.044,.046,.235);
  B(root,steel,s*.203,.695,-.391,.022,.145,.028);
  B(root,steel,s*.078,.559,-.69,.036,.042,.203);
 }
 B(root,ink,0,1.484,-.566,.568,.055,.059);
 D(root,ink,.244,1.536,-.563,.041,.047,'y');D(root,0xff9f16,.244,1.59,-.563,.035,.065,'y');
 D(root,ink,-.18,.982,.219,.026,.41,'y');D(root,steel,-.18,.94,.219,.043,.22,'y');
 B(root,ink,-.18,1.202,.239,.045,.073,.046,.61);
 D(root,ink,.181,.87,.16,.032,.18,'y');D(root,steel,.181,.96,.16,.049,.032,'y');
 B(root,steel,0,.495,-.315,.16,.239,.173);
 B(root,ink,0,.64,-.30,.30,.08,.28);B(root,ink,0,.78,-.46,.29,.25,.068,.10);
 B(root,steel,0,.902,-.478,.213,.059,.064);
 B(root,ink,0,.644,.046,.241,.38,.165,-.23);
 B(root,steel,0,.836,.015,.20,.05,.097);
 // Barra de tração em tamanho natural: alcança o mesmo pino de sempre.
 const drawbar=new T.Group();drawbar.name='barra de tração';drawbar.scale.setScalar(1/COMPACT_SCALE);root.add(drawbar);
 B(drawbar,metal,0,.36,-.70,.19,.08,.238);B(drawbar,steel,0,.36,-.60,.25,.12,.10);
 D(drawbar,ink,0,.36,-.79,.024,.148,'y',8);
 B(root,steel,0,.465,-.623,.31,.15,.083);
 D(root,ink,0,.467,-.683,.058,.09,'z');D(root,metal,0,.467,-.741,.029,.055,'z',8);
 for(const s of [-1,1]){
  B(root,steel,.13*s,.579,-.647,.025,.244,.028,.21);
  B(root,ink,s*.188,.526,-.059,.022,.257,.02,-.19);
  D(root,s<0?orange:ink,s*.188,.658,-.086,.028,.046,'y',8);
  D(root,metal,s*.066,.802,.016,.035,.034,'z');
  D(root,ink,s*.066,.802,-.005,.028,.018,'z');
  B(root,0xe8e3ce,s*.066,.804,-.016,.004,.041,.005,0,0,s*.54);
 }
 B(root,steel,0,.81,-.531,.528,.035,.075);
 D(root,steel,0,.863,.066,.025,.10,'y');
 steer.position.set(0,.901,.063);steer.rotation.x=.59;root.add(steer);
 put(steer,ink,new T.TorusGeometry(.114,.013,5,12),0,0,0);B(steer,steel,0,0,0,.211,.015,.02);
 D(steer,ink,0,0,0,.03,.035,'z');
 for(const s of [-1,1]){
  wheel(root,s*.40,-.38,.381,.192,false);wheel(root,s*.365,.44,.222,.135,true);
 }
 // Trailer towbar stays on the chassis while the bed tips on the rear hinge.
 for(const side of [-1,1])B(cart,ink,side*.288,.28,.018,.156,.125,1.229);
 B(cart,steel,0,.286,.514,.715,.087,.091);
 D(cart,steel,0,.368,-.61,.039,.73);
 B(cart,ink,0,.221,.42,.612,.074,.068);
 B(cart,steel,0,.310,.787,.10,.085,.43);
 D(cart,metal,0,.314,1.016,.071,.05,'y');
 for(const x of [-.48,.48])wheel(cart,x,0,.251,.134,false);
 bed.position.set(0,.38,-.61);bed.scale.x=.79;cart.add(bed);
 B(bed,0x556d79,0,0,.55,.94,.11,1.22);
 for(const x of [-.46,.46])B(bed,0x556d79,x,.186,.55,.067,.37,1.20);
 B(bed,0x556d79,0,.185,1.125,.908,.37,.069);
 const tail=new T.Group();tail.name="tampa";tail.position.set(0,.36,-.025);bed.add(tail);
 B(tail,0x556d79,0,-.168,0,.914,.34,.071);
 D(cart,steel,0,.25,0,.05,.96);
 for(const s of [-1,1]){
  B(cart,steel,s*.165,.292,.744,.064,.068,.59,0,-s*.58);
  B(cart,ink,s*.474,.548,0,.194,.029,.368);
  for(const a of [-1,1])B(cart,ink,s*.474,.484,a*.25,.194,.029,.2,a*.77);
  B(cart,steel,s*.341,.252,-.426,.09,.098,.285);
  B(cart,ink,s*.383,.448,0,.07,.189,.097);
  for(const z of [-.135,.135])B(cart,steel,s*.351,.322,z,.098,.037,.144);
  B(tail,metal,s*.333,-.119,-.051,.079,.026,.033);
  B(bed,blue,s*.498,.363,.546,.051,.043,1.244);
  B(bed,ink,s*.498,.028,.546,.047,.041,1.242);
  for(const z of [-.015,.217,.877,1.122]){
   B(bed,blue,s*.503,.188,z,.035,.331,.045);
   for(const h of [.068,.31])D(bed,metal,s*.524,h,z,.012,.013,'x',6);
  }
  for(const z of [.08,1.03])B(bed,0xffb228,s*.506,.092,z,.017,.037,.09);
  B(tail,blue,s*.251,-.166,-.044,.055,.337,.028);
  D(tail,metal,s*.301,0,0,.032,.15);
  B(tail,ink,s*.365,-.224,-.061,.144,.083,.063);
  B(tail,0xc73921,s*.365,-.224,-.097,.112,.052,.015);
 }
 B(tail,blue,0,-.013,-.039,.93,.039,.033);
 B(tail,blue,0,-.327,-.039,.93,.036,.033);
 // O cilindro liga a travessa fixa à face inferior da caçamba.
 const jack=new T.Group(),rod=new T.Group();
 jack.name='cilindro';jack.position.set(0,.221,.42);cart.add(jack);
 rod.name='haste';jack.add(rod);rod.position.y=.216;
 D(jack,ink,0,.112,0,.034,.224,'y');
 D(jack,steel,0,.216,0,.04,.026,'y');
 D(rod,metal,0,.5,0,.021,1,'y');
 D(bed,steel,0,-.065,.615,.035,.323);
 finish();
 const grain=new T.Group();bed.add(grain);
 const mats=GRAIN.wheat.map(color=>new T.MeshStandardMaterial({color,roughness:.83}));
 for(const [i,w,h,d] of [[0,.838,.162,1.052],[1,.761,.063,.99]]){
  const mesh=new T.Mesh(new T.BoxGeometry(w,h,d),mats[i]);
  mesh.position.set(0,i?.185:.081,.55);grain.add(mesh);
 }
 grain.position.y=.055;grain.visible=false;
 set7Sides(root,{x:.269,y:.612,z:.37,width:.38,height:.105});set7Sides(bed,{x:.497,y:.243,z:.55,width:.48,height:.115});
 let spin=0,cartSpin=0,tip=0,sink=0,previous=null,shown='wheat';
 const eye=new T.Vector3(0,1.255,-.20);
 return {root,cart,bed,eye:out=>root.localToWorld(out.copy(eye)),setInterior:()=>{},
  render(p,t,{travel=0,slip=0,stuck=false,dt=.04,cargo=0,crop='wheat',tipping=false}={}){
   if(crop!==shown){shown=crop;const [a,b]=GRAIN[crop]??GRAIN.wheat;mats[0].color.setHex(a);mats[1].color.setHex(b);}
   sink+=((stuck?.064:0)-sink)*Math.min(1,dt*7);
   root.position.set(p.x,.026-sink+(p.ground??0),p.z);root.rotation.set(p.pitch??0,p.yaw,p.roll??0,'YXZ');spin+=(travel+slip)/COMPACT_SCALE;
   for(const w of wheels){w.pivot.rotation.y=w.front?p.steer??0:0;w.spin.rotation.x=spin/w.r;}
   steer.rotation.z=-(p.steer??0)*2.6;
   cart.visible=!!t;if(!t)return;
   cart.position.set(t.x,.026+(t.ground??0),t.z);cart.rotation.set(t.pitch??0,t.yaw,t.roll??0,'YXZ');
   if(previous){const d=Math.hypot(t.x-previous.x,t.z-previous.z);if(d<1)cartSpin+=Math.sign(travel||1)*d;}
   previous={x:t.x,z:t.z};for(const w of rollWheels)w.spin.rotation.x=cartSpin/w.r;
   tip+=((tipping?-.62:0)-tip)*Math.min(1,dt*5);bed.rotation.x=tip;tail.rotation.x=-tip*1.85;
   const y=.38-.065*Math.cos(tip)-.615*Math.sin(tip)-jack.position.y;
   const z=bed.position.z-.065*Math.sin(tip)+.615*Math.cos(tip)-jack.position.z;
   jack.rotation.x=Math.atan2(z,y);rod.scale.y=Math.hypot(y,z)-rod.position.y;
   // A carga recua até a tampa enquanto o fundo inclina.
   const left=tipping?Math.max(0,1+tip/.61):1;
   grain.visible=cargo>0||tipping&&left>0;
   grain.scale.z=left;grain.scale.y=tipping?.42*left:Math.min(1,.34+cargo/30);
  }
 };
}
