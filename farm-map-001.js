// Mapa da fazenda: aba na borda esquerda, minimapa que segue o jogador e mapa grande.
// Só leitura: nada daqui entra no save.
export const CELL_METERS=1.86,ARRIVE=4;
const PX=4,TAU=Math.PI*2;
export const LOOK={home:['#f7e2a2','C'],field:['#f0c04a','L'],shop:['#ffa94d','V'],market:['#8fd3ff','M'],mill:['#e6a5ff','F'],well:['#62c8ea','P'],board:['#ffd166','E'],workshop:['#c9a27a','O'],vehicle:['#ff8d7a','']};
export const mapDistance=(a,b)=>Math.hypot(a.x-b.x,a.z-b.z);
export function distanceText(cells){
 const m=cells*CELL_METERS;return m<100?Math.max(5,Math.round(m/5)*5)+' m':Math.round(m/10)*10+' m';
}
// Ângulo da seta na tela: 0 = em frente ao jogador, positivo = à direita.
export function guideAngle(from,heading,to){
 const dx=to.x-from.x,dz=to.z-from.z,fx=heading.x,fz=heading.z;
 return Math.atan2(fx*dz-fz*dx,fx*dx+fz*dz);
}
// Janela do desenho: centro, células por lado e conversão. Norte (−Z) para cima.
export function mapView(center,span,size,W,H){
 const half=span/2,limit=(v,n)=>span>=n?n/2-.5:Math.min(n-.5-half,Math.max(half-.5,v));
 const cx=limit(center.x,W),cz=limit(center.z,H),k=size/span;
 return {cx,cz,k,span,size,x:q=>size/2+(q.x-cx)*k,y:q=>size/2+(q.z-cz)*k,
  cell:(px,py)=>({x:cx+(px-size/2)/k,z:cz+(py-size/2)/k})};
}
// Ícone fora da janela encosta na borda, na direção certa.
export function edgePoint(view,q,pad){
 const x=view.x(q),y=view.y(q),m=view.size/2,r=m-pad,dx=x-m,dy=y-m,f=Math.max(Math.abs(dx),Math.abs(dy))/r;
 return f<=1?{x,y,outside:false}:{x:m+dx/f,y:m+dy/f,outside:true};
}
// Lugares vizinhos se afastam até caberem lado a lado, sem sair do mapa.
export function spreadPins(pins,size){
 for(let n=0;n<40;n++){
  let moved=false;
  for(let i=0;i<pins.length;i++)for(let j=0;j<i;j++){
   const a=pins[i],b=pins[j],gap=a.r+b.r+2;let dx=a.x-b.x,dy=a.y-b.y,d=Math.hypot(dx,dy);
   if(d>=gap-.01)continue;if(d<.01){dx=1;dy=0;d=1;}
   const k=(gap-Math.min(d,gap))/2+.05;a.x+=dx/d*k;a.y+=dy/d*k;b.x-=dx/d*k;b.y-=dy/d*k;moved=true;
  }
  for(const p of pins){p.x=Math.max(p.r+2,Math.min(size-p.r-2,p.x));p.y=Math.max(p.r+2,Math.min(size-p.r-2,p.y));}
  if(!moved)break;
 }
 return pins;
}
const makeCanvas=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c;};
export function createFarmMap(world,{plots,contains,places,player,extra}){
 const land=makeCanvas(world.W*PX,world.H*PX),ground=land.getContext?.('2d');let goal=null;
 // O terreno só é redesenhado quando o mapa abre ou de tempos em tempos.
 function survey(){
  const c=ground;if(!c)return;
  const cell=(x,z,s=0)=>c.fillRect(x*PX-s,z*PX-s,PX+2*s,PX+2*s);
  c.fillStyle='#4d7a43';c.fillRect(0,0,land.width,land.height);
  c.fillStyle='#467239';for(let z=0;z<world.H;z+=2)for(let x=(z*7+z*z)%5;x<world.W;x+=5)c.fillRect(x*PX,z*PX,PX*1.5,PX*1.5);
  c.fillStyle='#3f8fb8';for(let i=0;i<world.W*world.H;i++)if(world.waterAt(i))cell(i%world.W,Math.floor(i/world.W),.3);
  extra?.(c,PX);
  const road=world.publicRoads;
  if(road){c.fillStyle='#c9a877';for(let i=0;i<world.W*world.H;i++)if(road.mask[i])cell(i%world.W,Math.floor(i/world.W),.4);}
  for(const p of plots()){
   const cells=[];for(let z=p.z;z<p.z+p.depth;z++)for(let x=p.x;x<p.x+p.width;x++)if(!contains||contains(world.idx(x,z)))cells.push([x,z]);
   c.fillStyle='#ffe08a';for(const [x,z] of cells)cell(x,z,2.2);
   c.fillStyle='#8a5a34';for(const [x,z] of cells)cell(x,z);
   c.fillStyle='#a87244';for(const [x,z] of cells)c.fillRect(x*PX+1,z*PX,1.4,PX);
  }
 }
 function setGoal(id){goal=id&&goal!==id?id:null;return goal;}
 const target=()=>goal?places().find(p=>p.id===goal)??null:null;
 function draw(canvas,{span,whole=false}){
  const c=canvas.getContext?.('2d');if(!c)return null;
  const me=player(),size=canvas.width,v=mapView(whole?{x:world.W/2,z:world.H/2}:me??{x:world.W/2,z:world.H/2},span,size,world.W,world.H),u=size/(whole?400:270);
  c.fillStyle='#223b2b';c.fillRect(0,0,size,size);c.imageSmoothingEnabled=true;
  c.drawImage(land,v.x({x:-.5}),v.y({z:-.5}),world.W*v.k,world.H*v.k);
  const list=places(),aim=target();
  if(aim&&me){const q=edgePoint(v,aim,0);
   c.save();c.strokeStyle='#ffffffe0';c.lineWidth=3.4*u;c.setLineDash([9*u,7*u]);c.beginPath();c.moveTo(v.x(me),v.y(me));c.lineTo(q.x,q.y);c.stroke();c.restore();}
  const text=(s,x,y,px,color)=>{c.font='800 '+px*u+'px system-ui';c.lineWidth=4.5*u;c.lineJoin='round';c.strokeStyle='#14241b';c.strokeText(s,x,y);c.fillStyle=color;c.fillText(s,x,y);};
  c.textAlign='center';c.textBaseline='middle';
  // Veículos por baixo, lugares por cima.
  const pins=[...list].sort((a,b)=>(a.kind==='vehicle'?0:1)-(b.kind==='vehicle'?0:1)).map(p=>({p,...edgePoint(v,p,15*u),r:(p.kind==='vehicle'?6:12)*u}))
   .filter(q=>!q.outside||q.p.kind!=='vehicle'||q.p.id===aim?.id);
  spreadPins(pins.filter(q=>q.p.kind!=='vehicle'),size);
  // A legenda do minimapa ocupa a base do quadro.
  if(!whole)for(const q of pins)q.y=Math.min(q.y,size*.89-q.r);
  for(const {p,x,y,r,outside} of pins){
   const [color,letter]=LOOK[p.kind]??LOOK.vehicle,on=p.id===aim?.id;
   c.beginPath();c.arc(x,y,r*(outside?.86:1),0,TAU);c.fillStyle=color;c.fill();c.lineWidth=(on?4:2.2)*u;c.strokeStyle=on?'#fff':'#14241b';c.stroke();
   if(letter){c.font='900 '+14*u+'px system-ui';c.fillStyle='#14241b';c.fillText(letter,x,y+u*.7);}
  }
  if(me){
   c.save();c.translate(v.x(me),v.y(me));c.rotate(Math.atan2(me.heading.x,-me.heading.z));
   c.beginPath();c.moveTo(0,-15*u);c.lineTo(10.5*u,11*u);c.lineTo(0,5.5*u);c.lineTo(-10.5*u,11*u);c.closePath();
   c.fillStyle='#fff';c.fill();c.lineWidth=2.6*u;c.strokeStyle='#c2352b';c.lineJoin='round';c.stroke();c.restore();
   if(whole){const x=v.x(me),y=v.y(me)-23*u;c.font='800 '+14*u+'px system-ui';c.lineWidth=4*u;c.strokeStyle='#14241b';c.strokeText('Você',x,y);c.fillStyle='#fff';c.fillText('Você',x,y);}
  }
  return v;
 }
 return {survey,draw,setGoal,target,get goal(){return goal;}};
}
// Aba: tocar alterna; arrastar para a direita abre e para a esquerda fecha.
export function bindMapTab(tab,{isOpen,setOpen}){
 let from=null,moved=false;
 const end=()=>{from=null;tab.style.transform='';};
 tab.addEventListener('pointerdown',e=>{from=e.clientX;moved=false;tab.setPointerCapture?.(e.pointerId);});
 tab.addEventListener('pointermove',e=>{
  if(from===null)return;const d=e.clientX-from;if(Math.abs(d)>6)moved=true;
  tab.style.transform='translateX('+Math.max(isOpen()?-60:0,Math.min(isOpen()?0:60,d))+'px)';
 });
 tab.addEventListener('pointerup',e=>{
  if(from===null)return;const d=e.clientX-from;end();
  if(Math.abs(d)>22)setOpen(d>0);else if(moved)moved=false;
 });
 tab.addEventListener('pointercancel',()=>{moved=false;end();});
 tab.addEventListener('click',e=>{e.preventDefault?.();if(moved){moved=false;return;}setOpen(!isOpen());});
}
