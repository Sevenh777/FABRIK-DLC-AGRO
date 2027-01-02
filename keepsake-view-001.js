// Caixa antiga no interior da cabana: tampa, fecho e alças móveis; foto, carta, medalha e corda sobem até a câmera.
import * as T from 'three';
import {keepsake} from './modelos/caixa-antiga.js?v=001';
import {KEEP,KEEP_ITEMS,LETTER} from './keepsake-001.js?v=001';

const M=1/1.86,PI=Math.PI,clamp=(n,a=0,b=1)=>Math.max(a,Math.min(b,n)),ease=n=>{const t=clamp(n);return t*t*(3-2*t);};
const PHOTO={w:.184*M,h:.138*M},PAPER={w:.182*M,h:.140*M},OPEN=1.86;
const bytes=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0));
function solid([position,color],grain){
 const raw=new Int16Array(bytes(position).buffer),rgb=bytes(color),pos=new Float32Array(raw.length),col=new Float32Array(rgb.length),t=new T.Color(),g=new T.BufferGeometry();
 for(let i=0;i<raw.length;i++)pos[i]=raw[i]/100000;
 for(let i=0;i<rgb.length;i+=3)t.setRGB(rgb[i]/255,rgb[i+1]/255,rgb[i+2]/255,T.SRGBColorSpace).toArray(col,i);
 g.setAttribute('position',new T.BufferAttribute(pos,3));g.setAttribute('color',new T.BufferAttribute(col,3));g.computeVertexNormals();
 if(grain){ // veio ao longo da tábua: as laterais correm em z, o resto em x
  const n=g.attributes.normal,uv=new Float32Array(pos.length/3*2);
  for(let i=0;i<uv.length/2;i++){const x=pos[i*3],y=pos[i*3+1],z=pos[i*3+2],side=Math.abs(n.getX(i))>.7;uv[i*2]=(side?z:x)*3.1+.13;uv[i*2+1]=(y+(Math.abs(n.getY(i))>.7?z:0))*4.3+.2;}
  g.setAttribute('uv',new T.BufferAttribute(uv,2));
 }
 return g;
}
function letterCanvas(){
 const c=document.createElement('canvas');c.width=1040;c.height=800;return c;
}
// A mesma letra da página do povoado. Dobras e manchas são fixas.
function writeLetter(c,blank=false){
 const g=c.getContext?.('2d');if(!g)return;const W=c.width,H=c.height;
 g.fillStyle='#e0d1a8';g.fillRect(0,0,W,H);
 for(let i=0;i<46;i++){const a=Math.sin(i*91.7)*4e4,b=Math.sin(i*37.3)*4e4,x=(a-Math.floor(a))*W,y=(b-Math.floor(b))*H,r=40+(i*53%170),q=g.createRadialGradient(x,y,0,x,y,r);q.addColorStop(0,i%3?'rgba(160,120,60,.07)':'rgba(255,246,214,.16)');q.addColorStop(1,'rgba(160,120,60,0)');g.fillStyle=q;g.fillRect(0,0,W,H);}
 for(const [x0,y0,x1,y1] of [[0,0,46,0],[W,0,W-46,0],[0,0,0,46],[0,H,0,H-46]]){const q=g.createLinearGradient(x0,y0,x1,y1);q.addColorStop(0,'rgba(104,70,30,.42)');q.addColorStop(1,'rgba(104,70,30,0)');g.fillStyle=q;g.fillRect(0,0,W,H);}
 g.fillStyle='rgba(90,62,30,.28)';g.fillRect(0,H/2-2,W,4);g.fillStyle='rgba(255,248,222,.35)';g.fillRect(0,H/2+2,W,4);
 if(blank)return;
 g.fillStyle='#2a1e16';g.strokeStyle='#2a1e16';g.lineWidth=1.3;g.textBaseline='alphabetic';let size=68;const font=()=>{g.font=size+'px "Povoado Diário",cursive';};font();
 while(size>40&&LETTER.some(t=>g.measureText(t).width>W-150)){size-=2;font();}
 LETTER.forEach((t,i)=>{const end=i===LETTER.length-1,x=end?W-120-g.measureText(t).width:76,y=158+i*128;g.save();g.translate(x,y);g.rotate(-.006+.005*Math.sin(i*2.1));g.fillText(t,0,0);g.strokeText(t,0,0);g.restore();});
}
export function createKeepsakeView(inside,{wood,photo}){
 const root=new T.Group();root.name='Caixa antiga';root.position.set(KEEP.spot.x,KEEP.spot.y,KEEP.spot.z);root.rotation.y=KEEP.spot.yaw+.10;inside.add(root);
 const mats={wood:new T.MeshStandardMaterial({vertexColors:true,map:wood??null,color:new T.Color(1.45,1.42,1.38),roughness:.9}),metal:new T.MeshStandardMaterial({vertexColors:true,color:new T.Color(1.4,1.4,1.4),roughness:.62,metalness:.12})};
 const piece=(name,parent,label)=>{const p=keepsake[name],g=new T.Group();g.name=label;g.position.fromArray(p.at);for(const k of ['wood','metal'])if(p[k]){const m=new T.Mesh(solid(p[k],k==='wood'),mats[k]);m.name=label;g.add(m);}parent.add(g);return g;};
 piece('Body',root,'Corpo da caixa');const lid=piece('Lid',root,'Tampa da caixa'),hasp=piece('Hasp',lid,'Fecho');
 hasp.position.sub(lid.position);
 const grips=[1,-1].map(s=>{const g=piece('Handle',root,'Alça');g.position.x=s*.225*M;if(s<0)g.rotation.y=PI;return g;});
 // --- o que há dentro; cada item guarda o repouso e o tamanho com que enche a tela
 const paperMat=new T.MeshStandardMaterial({color:0xd3c398,roughness:.95,side:T.BackSide});
 const shown=map=>new T.MeshStandardMaterial({map,emissiveMap:map,emissive:0xffffff,emissiveIntensity:0,roughness:.9});
 const sheet=(w,h,v0,v1)=>{const g=new T.PlaneGeometry(w,h);const uv=g.attributes.uv;for(let i=0;i<uv.count;i++)uv.setY(i,v0+(v1-v0)*uv.getY(i));return g;};
 const items={};
 const add=(id,o,at,turn,size,fill)=>{const g=new T.Group();g.name='Item '+id;g.add(o);g.position.set(at[0]*M,at[1]*M,at[2]*M);g.rotation.set(-PI/2,0,turn);root.add(g);items[id]={g,lift:0,size,fill,at:g.position.clone(),turn:g.quaternion.clone()};return g;};
 const photoMap=new T.TextureLoader().load(photo);photoMap.colorSpace=T.SRGBColorSpace;photoMap.anisotropy=4;
 const photoMat=shown(photoMap),pic=new T.Group();pic.add(new T.Mesh(sheet(PHOTO.w,PHOTO.h,0,1),photoMat),new T.Mesh(sheet(PHOTO.w,PHOTO.h,0,1),paperMat));
 add('foto',pic,[-.108,.0604,.006],.11,[PHOTO.w,PHOTO.h],.94);
 const plain=letterCanvas();plain.width=260;plain.height=200;const backMap=new T.CanvasTexture(plain);backMap.colorSpace=T.SRGBColorSpace;
 const backMat=new T.MeshStandardMaterial({map:backMap,color:0xe6dcc4,roughness:.95,side:T.BackSide});
 const canvas=letterCanvas(),inkMap=new T.CanvasTexture(canvas);inkMap.colorSpace=T.SRGBColorSpace;inkMap.anisotropy=4;
 const letterMat=shown(inkMap),note=new T.Group(),fold=new T.Group(),half=(v0,v1,y)=>[letterMat,backMat].map(m=>{const q=new T.Mesh(sheet(PAPER.w,PAPER.h/2,v0,v1),m);q.position.y=y;return q;});
 note.add(...half(0,.5,-PAPER.h/4),fold);fold.add(...half(.5,1,PAPER.h/4));
 add('carta',note,[.082,.0572,-.052],-.13,[PAPER.w,PAPER.h],.96);
 add('medalha',piece('Medal',root,'Medalha'),[.150,.0630,.000],-.32,[.062*M,.146*M],.90);
 add('corda',piece('Rope',root,'Corda'),[.128,.0590,.078],.25,[.112*M,.100*M],.62);
 items.medalha.mid=.030*M;
 const dim=new T.Mesh(new T.PlaneGeometry(4,4),new T.MeshBasicMaterial({color:0x080604,transparent:true,opacity:0,depthWrite:false}));dim.name='Penumbra';dim.visible=false;root.add(dim);
 let open=0,time=0,ready=false;
 const p=new T.Vector3(),q=new T.Quaternion(),f=new T.Vector3(),u=new T.Vector3(),r=new T.Vector3(),tilt=new T.Quaternion(),back=new T.Quaternion(),e=new T.Euler(),ray=new T.Raycaster(),out={position:new T.Vector3(),target:new T.Vector3()};
 const write=()=>{writeLetter(canvas);inkMap.needsUpdate=true;};writeLetter(plain,true);backMap.needsUpdate=true;
 const span=(camera,a)=>{const t=Math.tan(camera.fov*PI/360);return {t,w:2*t*camera.aspect*(a.u1-a.u0),h:2*t*(a.v1-a.v0),x:(a.u0+a.u1-1)*t*camera.aspect,y:(1-a.v0-a.v1)*t};};
 return {
  root,items,lid,get openness(){return open;},
  show(v){root.visible=v;},
  // Câmera na frente e acima da caixa, com ela centrada na parte livre da tela.
  frame(camera,area){
   const s=span(camera,area),d=Math.max(.50*M/s.h,.50*M/s.w)*1.04;
   root.updateWorldMatrix(true,false);root.getWorldQuaternion(q);f.set(0,-.80,-.72).normalize().applyQuaternion(q);r.set(1,0,0).applyQuaternion(q);u.crossVectors(r,f);
   out.target.set(0,.155*M,-.045*M);root.localToWorld(out.target);out.target.addScaledVector(r,-s.x*d).addScaledVector(u,-s.y*d);
   out.position.copy(out.target).addScaledVector(f,-d);return out;
  },
  pick(pointer,camera){
   ray.setFromCamera(pointer,camera);const list=KEEP_ITEMS.filter(id=>items[id].g.visible).map(id=>items[id].g),h=ray.intersectObjects(list,true)[0];if(!h)return null;
   let o=h.object;while(o&&!list.includes(o))o=o.parent;return KEEP_ITEMS.find(id=>items[id].g===o)??null;
  },
  // wide: tampa aberta; held: item na mão; camera e area só quando a tela de perto está ativa.
  update(dt,wide,held,camera,area){
   if(!root.visible)return;
   if(wide&&!ready){ready=true;write();document.fonts?.load?.('60px "Povoado Diário"').then(write,()=>{});}
   if(!wide&&open===0&&!KEEP_ITEMS.some(id=>items[id].lift>0))return;
   time+=dt;open=clamp(open+(wide?dt/1.15:-dt/.7));
   hasp.rotation.x=-1.15*ease(open*3.2);lid.rotation.x=-OPEN*ease((open-.18)/.82);
   for(const [i,g] of grips.entries())g.rotation.z=.10*Math.sin(open*PI)*(i?-1:1);
   let most=0;
   for(const id of KEEP_ITEMS){
    const it=items[id],g=it.g;it.lift=clamp(it.lift+(id===held&&open>.8?dt/.55:-dt/.38));const k=ease(it.lift);most=Math.max(most,k);
    g.visible=open>.02;
    if(k>0&&camera&&area){
     const s=span(camera,area),d=.20+.02*(1-k),scale=Math.min(s.w*d/it.size[0],s.h*d/it.size[1])*it.fill;
     camera.getWorldDirection(f);camera.getWorldQuaternion(q);r.set(1,0,0).applyQuaternion(q);u.set(0,1,0).applyQuaternion(q);
     p.copy(camera.position).addScaledVector(f,d).addScaledVector(r,s.x*d).addScaledVector(u,s.y*d-(it.mid??0)*scale);
     const sway=Math.sin(time*1.25)*k;tilt.setFromEuler(id==='medalha'?e.set(.04*sway,.42*sway,.05*Math.sin(time*1.7)*k):id==='corda'?e.set(-.45,.30*sway,0):e.set(.012*sway,.03*sway,0));
     root.worldToLocal(p);root.getWorldQuaternion(back).invert();q.multiply(tilt).premultiply(back);
     g.position.lerpVectors(it.at,p,k);g.quaternion.slerpQuaternions(it.turn,q,k);g.scale.setScalar(1+(scale-1)*k);
    }else if(k===0){g.position.copy(it.at);g.quaternion.copy(it.turn);g.scale.setScalar(1);}
   }
   // A carta está dobrada ao meio, com a letra para dentro.
   const unfold=ease((items.carta.lift-.35)/.65);fold.rotation.x=(1-unfold)*PI*.992+.05*unfold;
   photoMat.emissiveIntensity=.62*ease(items.foto.lift);letterMat.emissiveIntensity=.62*ease(items.carta.lift);
   dim.visible=most>0&&!!camera;dim.material.opacity=.62*most;
   if(dim.visible){camera.getWorldDirection(f);p.copy(camera.position).addScaledVector(f,.30);root.worldToLocal(p);root.getWorldQuaternion(back).invert();dim.position.copy(p);dim.quaternion.copy(back).multiply(camera.getWorldQuaternion(q));}
  }
 };
}
