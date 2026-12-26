import * as T from 'three';

// Small roadside cooperative counter; the marked service area stays free.
export function addCampaignCounter(scene,p,kind="shop"){
 const group=new T.Group();group.name=kind==='market'?'Mercado Agrícola':'Concessionária SET7';
 const wood=new T.MeshStandardMaterial({color:0x8b6342,roughness:.9});
 const steel=new T.MeshStandardMaterial({color:kind==='market'?0x486348:0x2f4d63,roughness:.7});
 const canvas=new T.MeshStandardMaterial({color:0xd9b276,roughness:1});
 function box(m,x,y,z,w,h,d){
  const q=new T.Mesh(new T.BoxGeometry(w,h,d),m);q.position.set(x,y,z);group.add(q);
 }
 box(steel,0,.06,0,.95,.12,.89);
 box(wood,0,.45,0,.81,.71,.67);
 box(wood,0,.83,0,.95,.10,.88);
 for(const x of [-.37,.37])box(steel,x,1.16,-.32,.055,.75,.055);
 box(steel,0,1.55,-.15,1.01,.06,.78);
 if(kind==='market'){
  box(canvas,-.22,.95,0,.25,.16,.22);box(canvas,.12,.94,-.15,.22,.13,.27);
 }else{
  box(steel,-.22,.94,0,.26,.08,.22);box(canvas,.12,.91,-.15,.28,.025,.27);
 }
 group.position.set(p.x,0,p.z);scene.add(group);
}
// Poço de pedra com cobertura e balde, no tamanho de uma célula.
export function addCampaignWell(scene,p){
 const group=new T.Group();group.name='Poço da fazenda';
 const mat=(color,roughness=.95)=>new T.MeshStandardMaterial({color,roughness});
 const stone=mat(0x8d8f88),dark=mat(0x6f726c),wood=mat(0x80583a),roof=mat(0x9a4b36),iron=mat(0x4b5250,.6),water=mat(0x3f7f9c,.15);
 const put=(geo,m,x,y,z)=>{const q=new T.Mesh(geo,m);q.position.set(x,y,z);group.add(q);return q;};
 // Duas fiadas de pedras desencontradas formam a borda.
 for(let row=0;row<3;row++)for(let i=0;i<10;i++){
  const a=(i+row*.5)*Math.PI/5,q=put(new T.BoxGeometry(.235,.145,.13),(i*7+row*3)%4?stone:dark,Math.sin(a)*.36,.075+row*.15,Math.cos(a)*.36);q.rotation.y=a;
 }
 put(new T.CylinderGeometry(.31,.31,.02,16),water,0,.36,0);
 for(const x of [-.39,.39])put(new T.BoxGeometry(.065,1.02,.065),wood,x,.86,0);
 const axle=put(new T.CylinderGeometry(.045,.045,.82,8),wood,0,1.12,0);axle.rotation.z=Math.PI/2;
 const crank=put(new T.BoxGeometry(.03,.17,.03),iron,.46,1.05,0);crank.rotation.x=.4;
 for(const side of [-1,1]){const q=put(new T.BoxGeometry(1.04,.045,.46),roof,0,1.46,side*.185);q.rotation.x=side*.62;}
 put(new T.CylinderGeometry(.008,.008,.38,5),iron,.05,.93,0);
 put(new T.CylinderGeometry(.085,.065,.14,10),wood,.05,.69,0);put(new T.CylinderGeometry(.087,.087,.02,10),iron,.05,.73,0);
 group.traverse(o=>{if(o.isMesh)o.castShadow=o.receiveShadow=true;});
 group.position.set(p.x,0,p.z);scene.add(group);return group;
}
export function makeHandTools(camera){
 const wood=new T.MeshStandardMaterial({color:0x987049,roughness:.8});
 const steel=new T.MeshStandardMaterial({color:0x747d77,roughness:.52});
 const canvas=new T.MeshStandardMaterial({color:0xc6a574,roughness:1});
 const root=new T.Group(),tools={};root.visible=false;camera.add(root);
 function add(group,g,m,x,y,z){
  const mesh=new T.Mesh(g,m);mesh.position.set(x,y,z);group.add(mesh);return mesh;
 }
 for(const name of ['plow','seed','harvest']){
  const pivot=new T.Group();root.add(pivot);tools[name]=pivot;
  if(name==='seed'){
   add(pivot,new T.SphereGeometry(.105,8,6),canvas,0,.08,0).scale.set(.83,1,.62);
   add(pivot,new T.CylinderGeometry(.046,.026,.055,8),canvas,0,.18,0);
  }else{
   const long=name==='plow';
   add(pivot,new T.CylinderGeometry(.018,.022,long?.48:.24,7),wood,0,long?.20:.11,0);
   const head=add(pivot,new T.BoxGeometry(long?.22:.14,.038,long?.10:.044),steel,
    long?0:-.03,long?.45:.243,-.02);
   if(!long){
    head.rotation.z=.35;
    const tip=add(pivot,new T.BoxGeometry(.044,.13,.039),steel,-.104,.216,-.02);tip.rotation.z=-.43;
   }
  }
 }
 // Regador: corpo, bico com crivo, alça e um leque de gotas ao molhar.
 const can=tools.water=new T.Group();can.scale.setScalar(.8);root.add(can);
 const tin=new T.MeshStandardMaterial({color:0x5f8f86,roughness:.45,metalness:.25});
 add(can,new T.CylinderGeometry(.082,.095,.17,12),tin,.05,.08,0);
 const spout=add(can,new T.CylinderGeometry(.013,.022,.25,8),tin,-.115,.115,0);spout.rotation.z=.95;
 const rose=add(can,new T.CylinderGeometry(.042,.018,.035,10),steel,-.225,.193,0);rose.rotation.z=.95;
 const grip=add(can,new T.TorusGeometry(.075,.011,6,14,Math.PI),tin,.05,.165,0);grip.rotation.z=0;
 const drops=new T.Group();can.add(drops);
 const wet=new T.MeshBasicMaterial({color:0xa9dcf2,transparent:true,opacity:.75});
 for(let i=0;i<14;i++)add(drops,new T.BoxGeometry(.006,.035,.006),wet,-.26-.012*(i%5)-.02*Math.floor(i/5),.15-.055*(i%4)-.02*Math.floor(i/4),((i*5)%7-3)*.018);
 return {use(name,swing){
  root.visible=!!tools[name];if(!root.visible)return;
  for(const [key,p] of Object.entries(tools))p.visible=key===name;
  root.position.set(.28,-.32-.055*swing,-.57);
  root.rotation.set(.42+.7*swing,0,-.57+.25*swing);
  if(name==='water'){root.position.set(.13,-.30,-.72);root.rotation.set(.10,-.5,.08+.42*swing);drops.visible=swing>.05;}
 }};
}

// Hand-crank press mounted on a small stand next to the existing mill.
export function addCampaignPress(scene,p){
 const root=new T.Group();root.name='Prensa manual de canola';
 root.position.set(p.x+.78,.026,p.z-.18);scene.add(root);
 const steel=new T.MeshStandardMaterial({color:0x556047,roughness:.79});
 const wood=new T.MeshStandardMaterial({color:0x887159,roughness:.9});
 const oil=new T.MeshStandardMaterial({color:0xd89e34,roughness:.55});
 function mesh(parent,geo,mat,x,y,z){
  const m=new T.Mesh(geo,mat);m.position.set(x,y,z);parent.add(m);return m;
 }
 const box=(parent,mat,x,y,z,w,h,d)=>mesh(parent,new T.BoxGeometry(w,h,d),mat,x,y,z);
 const cylinder=(parent,mat,x,y,z,r1,r2,h)=>mesh(parent,new T.CylinderGeometry(r1,r2,h,9),mat,x,y,z);
 box(root,wood,0,.06,0,.49,.12,.51);
 for(const x of [-.17,.17])box(root,wood,x,.29,0,.075,.43,.37);
 box(root,steel,0,.51,0,.51,.09,.48);
 cylinder(root,steel,0,.70,0,.173,.18,.27);
 cylinder(root,steel,0,.90,0,.22,.103,.18);
 cylinder(root,oil,0,.992,0,.17,.16,.015);
 const spout=cylinder(root,steel,0,.66,.18,.044,.058,.20);spout.rotation.x=1.23;
 cylinder(root,oil,0,.574,.29,.057,.049,.118);
 const handle=new T.Group();handle.position.set(.18,.72,0);root.add(handle);
 const rim=mesh(handle,new T.TorusGeometry(.133,.017,5,10),steel,0,0,0);rim.rotation.y=Math.PI/2;
 box(handle,steel,0,0,0,.036,.265,.035);box(handle,wood,.05,.13,0,.11,.039,.039);
 return {spin(dt){handle.rotation.x-=dt*7;}};
}
