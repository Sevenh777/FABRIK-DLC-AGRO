import * as T from 'three';
import {mural} from './modelos/mural.js?v=001';

// Mural físico. Medidas em células; frente em +z. Cada papel é uma peça própria, presa pelo alfinete.
const CORK={x:.664,y0:.465,y1:1.110,z:.022},COLS=4,ROWS=2,PAPER={w:.282,h:.300},TILE=[256,272],NEAR=26,FAR=80;
export const BOARD_PAPERS=COLS*ROWS;
const INK='#3d3323',SOFT='#8b7a5c',GOOD='#2f7d3a';
let shape;
function muralShape(){
 if(shape)return shape;
 const bytes=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0)),raw=new Int16Array(bytes(mural.position).buffer),rgb=bytes(mural.color);
 const pos=new Float32Array(raw.length),col=new Float32Array(rgb.length),t=new T.Color();
 for(let i=0;i<raw.length;i++)pos[i]=raw[i]/10000;
 for(let i=0;i<rgb.length;i+=3)t.setRGB(rgb[i]/255,rgb[i+1]/255,rgb[i+2]/255,T.SRGBColorSpace).toArray(col,i);
 shape=new T.BufferGeometry();shape.setAttribute('position',new T.BufferAttribute(pos,3));shape.setAttribute('color',new T.BufferAttribute(col,3));shape.computeVertexNormals();shape.computeBoundingSphere();
 return shape;
}
// --- desenhos dos papéis
const poly=(c,color,...p)=>{c.fillStyle=color;c.beginPath();p.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.closePath();c.fill();};
const oval=(c,color,x,y,a,b,r=0)=>{c.fillStyle=color;c.beginPath();c.ellipse(x,y,a,b,r,0,Math.PI*2);c.fill();};
const line=(c,color,w,...p)=>{c.strokeStyle=color;c.lineWidth=w;c.lineCap=c.lineJoin='round';c.beginPath();p.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.stroke();};
const ICON={
 flour(c){
  for(const [x,a] of [[-20,-.34],[20,.34],[0,0]]){
   c.save();c.rotate(a);c.translate(x*.35,0);line(c,'#a9792c',4,[0,48],[0,-20]);
   for(let i=0;i<5;i++)for(const s of [-1,1])oval(c,i%2?'#d79a35':'#e6b04a',s*8,-4-i*11,5.5,10,s*.55);
   oval(c,'#eebf5c',0,-62,5.5,11);c.restore();
  }
  line(c,'#8c5f22',7,[-13,24],[13,24]);
 },
 cornmeal(c){
  c.rotate(.42);oval(c,'#eab02b',0,-12,20,46);
  for(let i=0;i<8;i++)for(let j=-1;j<=1;j++)oval(c,(i+j)%2?'#f8d45c':'#f2c23c',j*11,-44+i*10,5.2,4.6);
  poly(c,'#5d9440',[-4,50],[-38,-4],[-20,2],[-8,24]);poly(c,'#76ad4c',[4,50],[38,-8],[20,0],[6,26]);poly(c,'#4c8035',[-20,12],[0,52],[20,12],[0,30]);
 },
 oil(c){
  line(c,'#5d9440',5,[0,52],[0,-18]);line(c,'#5d9440',4,[0,20],[-26,-8]);line(c,'#5d9440',4,[0,10],[27,-16]);
  poly(c,'#6fa548',[0,44],[-34,30],[-14,22]);poly(c,'#5d9440',[0,38],[34,22],[12,18]);
  for(const [x,y,r] of [[-28,-16,13],[29,-24,13],[0,-32,15],[-8,-56,11],[17,-54,10]]){for(let i=0;i<4;i++)oval(c,i%2?'#f6cf2f':'#ffe15a',x+Math.cos(i*Math.PI/2+.5)*r*.72,y+Math.sin(i*Math.PI/2+.5)*r*.72,r*.62,r*.5,i*Math.PI/2+.5);oval(c,'#c98d1a',x,y,r*.25,r*.25);}
 },
 fish(c){
  poly(c,'#5f8299',[30,0],[62,-26],[54,0],[62,26]);poly(c,'#6f93aa',[-14,-22],[14,-42],[22,-16]);poly(c,'#5f8299',[-4,20],[8,38],[16,16]);
  oval(c,'#7fa4ba',-8,0,46,25);c.save();c.beginPath();c.ellipse(-8,0,46,25,0,0,7);c.clip();c.fillStyle='#d8e4e6';c.fillRect(-60,8,110,30);for(let i=0;i<4;i++)line(c,'#678da4',3,[-16+i*13,-14],[-11+i*13,-4],[-16+i*13,6]);c.restore();
  oval(c,'#fff',-36,-6,6,6);oval(c,'#23303a',-37,-6,3.2,3.2);line(c,'#5f8299',3,[-25,-13],[-20,0],[-25,12]);
 }
};
function star(c,x,y,r,on){
 const p=[];for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,q=i%2?r*.45:r;p.push([x+Math.cos(a)*q,y+Math.sin(a)*q]);}
 poly(c,on?'#eab02b':'#d9c9a3',...p);
}
function rosette(c,x,y){
 poly(c,'#a3262b',[x-12,y+6],[x-18,y+42],[x-7,y+34],[x,y+44],[x+2,y+8]);poly(c,'#b92f33',[x+12,y+6],[x+18,y+42],[x+7,y+34],[x,y+44],[x-2,y+8]);
 const p=[];for(let i=0;i<24;i++){const a=i*Math.PI/12,r=i%2?17:21;p.push([x+Math.cos(a)*r,y+Math.sin(a)*r]);}poly(c,'#d23a3d',...p);oval(c,'#f4d9b0',x,y,11,11);
 c.fillStyle='#b92f33';c.font='900 19px system-ui,sans-serif';c.textAlign='center';c.fillText('!',x,y+7);
}
// Borda irregular, sempre igual no mesmo lugar do mural.
function sheet(c,i,color,[x0,y0,x1,y1]=[5,5,251,267]){
 const r=k=>{const v=Math.sin((i+1)*127.1+k*311.7)*43758.5;return (v-Math.floor(v))*8;},cut=14+r(9);
 poly(c,color,[x0+r(1),y0+r(2)],[x1-cut,y0+r(3)],[x1-r(4),y0+cut],[x1-r(5),(y0+y1)/2],[x1-2-r(6),y1-r(7)],[(x0+x1)*.6,y1-3-r(8)],[(x0+x1)*.57,y1-9],[x0+r(10),y1-r(11)],[x0+r(12)*.6,(y0+y1)*.45]);
}
const fit=(c,text,x,y,size,width,weight=800)=>{do c.font=weight+' '+size+'px system-ui,sans-serif';while(c.measureText(text).width>width&&--size>12);c.fillText(text,x,y);};
// paper: {key,kind:'offer'|'mine'|'trust'|'blank'|'note', icon, big, small, strip, rush, ready, level}
function drawPaper(c,i,p){
 c.save();c.clearRect(0,0,...TILE);c.textAlign='center';
 if(p.kind==='blank'){sheet(c,i,'#eadcb8',[62,40,194,186]);c.restore();return;}
 sheet(c,i,p.kind==='mine'?'#bdd6e2':p.kind==='trust'?'#f3e7c6':i%3===1?'#f1e6a2':'#efe3c5');
 if(p.icon){c.save();c.translate(128,97);c.scale(1.08,1.08);ICON[p.icon](c);c.restore();}
 if(p.kind==='trust'){for(let k=0;k<5;k++)star(c,48+k*40,94+Math.abs(k-2)*7,20,k<=p.level);}
 c.fillStyle=INK;fit(c,p.big,128,p.icon?200:176,p.icon?43:36,226,900);
 c.fillStyle=p.kind==='offer'?GOOD:p.kind==='mine'?'#23506b':SOFT;fit(c,p.small,128,p.icon?240:212,31,226,800);
 if(p.lines)p.lines.forEach((t,k)=>{c.fillStyle=SOFT;fit(c,t,128,96+k*32,27,220,700);});
 if(p.rush)rosette(c,213,48);
 if(p.ready)line(c,'#3b9a45',13,[196,132],[211,150],[238,112]);
 c.restore();
}
export function buildOrderBoard(scene,site,ground=0){
 const root=new T.Group(),{x,z,yaw=0}=site;root.name='Mural de encomendas';root.position.set(x,ground,z);root.rotation.y=yaw;
 const body=new T.Mesh(muralShape(),new T.MeshLambertMaterial({vertexColors:true}));body.castShadow=body.receiveShadow=true;root.add(body);
 const sheetCanvas=document.createElement('canvas');sheetCanvas.width=TILE[0]*COLS;sheetCanvas.height=TILE[1]*ROWS;
 const art=sheetCanvas.getContext('2d'),map=new T.CanvasTexture(sheetCanvas);map.colorSpace=T.SRGBColorSpace;map.anisotropy=4;
 // Um pouco de luz própria: o telhado não pode escurecer a letra.
 const paper=new T.MeshLambertMaterial({map,alphaTest:.5,side:T.DoubleSide,emissive:0xffffff,emissiveMap:map,emissiveIntensity:.36}),pinMat=new T.MeshLambertMaterial({color:0x8c4b2c}),pinGeo=new T.SphereGeometry(.0085,7,5);
 const notes=new T.Group(),sheets=[];root.add(notes);
 for(let i=0;i<BOARD_PAPERS;i++){
  const col=i%COLS,row=Math.floor(i/COLS),g=new T.PlaneGeometry(PAPER.w,PAPER.h,1,4),p=g.attributes.position,uv=g.attributes.uv,pivot=new T.Group();
  // Preso em cima e levemente solto embaixo.
  for(let k=0;k<p.count;k++){const y=p.getY(k)-PAPER.h/2;p.setXYZ(k,p.getX(k),y,.0025+.016*(y/PAPER.h)**2);uv.setXY(k,(col+uv.getX(k))/COLS,1-(row+1-uv.getY(k))/ROWS);}
  g.computeVertexNormals();const mesh=new T.Mesh(g,paper),pin=new T.Mesh(pinGeo,pinMat);mesh.userData.paper=i;mesh.receiveShadow=true;pin.position.set(0,-.014,.010);pivot.add(mesh,pin);
  const tilt=Math.sin(i*12.9898)*.045;pivot.rotation.z=tilt;
  pivot.position.set((col+.5)/COLS*2*CORK.x-CORK.x+Math.sin(i*4.1)*.006,CORK.y1-.010-row*(CORK.y1-CORK.y0)/ROWS,CORK.z);
  notes.add(pivot);sheets.push({pivot,mesh,tilt,key:null,pop:1,home:pivot.position.clone()});
 }
 scene.add(root);
 const ray=new T.Raycaster(),cos=Math.cos(yaw),sin=Math.sin(yaw);let time=0,picked=-1,started=false;
 const world=(a,b)=>({x:x+a*cos+b*sin,z:z-a*sin+b*cos});
 return {root,notes,site,ground,
  setNight(n){paper.emissiveIntensity=.36*(1-.72*n);},
  front:world(0,1.25),
  near(px,pz){const dx=px-x,dz=pz-z,a=dx*cos-dz*sin,b=dx*sin+dz*cos;return Math.abs(a)<1.55&&b>.35&&b<2.7;},
  set(papers,sel=-1){
   picked=sel;let dirty=false;
   papers.forEach((p,i)=>{const s=sheets[i],key=JSON.stringify(p);if(key===s.key)return;
    const fresh=s.id!==p.id;s.key=key;s.id=p.id;s.pop=started&&fresh?0:s.pop;dirty=true;
    art.save();art.translate(i%COLS*TILE[0],Math.floor(i/COLS)*TILE[1]);art.beginPath();art.rect(0,0,...TILE);art.clip();drawPaper(art,i,p);art.restore();});
   if(dirty)map.needsUpdate=true;started=true;
  },
  pick(pointer,camera){ray.setFromCamera(pointer,camera);const hit=ray.intersectObjects(sheets.map(s=>s.mesh),false)[0];return hit?hit.object.userData.paper:-1;},
  // Enquadra a cortiça na parte livre da tela (u0..u1, v0..v1 de 0 a 1, v de cima para baixo).
  frame(camera,{u0=0,u1=1,v0=0,v1=1}={}){
   const th=Math.tan(camera.fov*Math.PI/360),tw=th*camera.aspect,w=1.50,h=.76,cy=(CORK.y0+CORK.y1)/2;
   const d=Math.max(w/(2*tw*(u1-u0)),h/(2*th*(v1-v0)),.9),a=-(u0+u1-1)*tw*d,b=(v0+v1-1)*th*d,p=world(a,d+CORK.z),q=world(a,0),y=ground+cy+b;
   return {position:new T.Vector3(p.x,y,p.z),target:new T.Vector3(q.x,y,q.z)};
  },
  update(camera,dt,still=false){
   const d=Math.hypot(camera.x-x,camera.z-z);root.visible=d<FAR;notes.visible=d<NEAR;if(!notes.visible)return;
   time+=dt;
   sheets.forEach((s,i)=>{
    s.pop=Math.min(1,s.pop+dt*3.2);const on=i===picked,k=s.pop<1?1-(1-s.pop)**3:1,t=1-Math.exp(-dt*12);
    s.lift=(s.lift??0)+((on?1:0)-(s.lift??0))*t;const size=k*(1+.09*s.lift);
    s.pivot.scale.setScalar(Math.max(.001,size));s.pivot.position.z=s.home.z+.035*s.lift;s.pivot.rotation.z=s.tilt*(1-s.lift);
    s.pivot.rotation.x=still?0:-.035-.035*Math.sin(time*1.7+i*1.9)*Math.sin(time*.43+i);
   });
  }
 };
}
