// Cabana da primeira safra, feita no Blender: casca, porta, móveis, suporte de ferramentas e baú.
// A cor já traz ferrugem, tinta gasta e a sombra dos cantos por vértice; aqui só se monta e se mexe no que é móvel.
import * as T from 'three';
import {parts as INSIDE} from './modelos/cabana-interior.js?v=001';
import {parts as OUTSIDE} from './modelos/cabana-casca.js?v=001';

// [modelo, unidades por célula, material da quarta classe]
const SETS={inside:[INSIDE,10000,'glow'],outside:[OUTSIDE,7000,'tin']},decoded=new Map();
function buckets(set,name){
 const id=set+name;if(decoded.has(id))return decoded.get(id);
 const [model,unit,fourth]=SETS[set],classes=['plain','cloth','wood',fourth],[n,raw]=model[name],data=Uint8Array.from(atob(raw),c=>c.charCodeAt(0)),view=new DataView(data.buffer),out={},tint=new T.Color(),p=[0,0,0];
 for(let i=n*10;i<data.length;i+=6){
  const tri=[0,2,4].map(k=>view.getUint16(i+k,true)*10),tag=data[tri[0]+9],b=out[classes[tag&3]]??={position:[],color:[],uv:[]};
  // Veio ao longo do comprimento de cada tábua; o deslocamento evita que duas vizinhas repitam o desenho.
  const axis=tag>>2&3,shift=(tag>>4)*.37;
  for(const v of tri){
   for(let k=0;k<3;k++)p[k]=view.getInt16(v+k*2,true)/unit;
   b.position.push(...p);tint.setRGB(data[v+6]/255,data[v+7]/255,data[v+8]/255,T.SRGBColorSpace);b.color.push(tint.r,tint.g,tint.b);
   const along=p[axis],across=p[0]+p[1]+p[2]-along;
   if((tag&3)===1)b.uv.push((p[0]+p[1])*2.2,(p[2]+p[1])*4.4);else b.uv.push(along*.8+shift,across*.9+shift*3);
  }
 }
 const geometry=Object.entries(out).map(([kind,b])=>{
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(b.position,3));g.setAttribute('color',new T.Float32BufferAttribute(b.color,3));g.setAttribute('uv',new T.Float32BufferAttribute(b.uv,2));
  g.computeVertexNormals();return [kind,g];
 });
 decoded.set(id,geometry);return geometry;
}
const group=(name,at)=>{const g=new T.Group();g.name=name;at.add(g);return g;};
function piece(set,name,parent,label,mats){
 for(const [kind,g] of buckets(set,name)){const m=new T.Mesh(g,mats[kind]);m.name=label;parent.add(m);}
 return parent;
}
// surface: materiais da cabana {wood, cloth, plain, tin}. Devolve o que o guia controla.
export function makeCabinInterior(parent,surface){
 const mats={...surface,glow:new T.MeshStandardMaterial({vertexColors:true,emissive:0xb38742,emissiveIntensity:.45,roughness:.6})};const glow=mats.glow;
 piece('inside','Room',parent,'Móveis da cabana',mats);piece('inside','Lantern',parent,'Lampião',mats);
 const tools=piece('inside','Tools',group('Ferramentas no suporte',parent),'Ferramentas',mats);
 const chest=piece('inside','Chest',group('Baú de sementes',parent),'Baú',mats);chest.position.set(1.30,0,.88);chest.rotation.y=-Math.PI/2;
 const lid=piece('inside','Lid',group('Tampa articulada',chest),'Tampa',mats);lid.position.set(0,.407,-.235);
 const bags=piece('inside','Bags',group('Sementes de trigo',chest),'Sacos',mats);
 return {setLamp(n){glow.emissiveIntensity=.45+1.5*n;},setKit(kit){tools.visible=!kit.tools;lid.rotation.x=kit.seeds?-1.38:0;bags.visible=!kit.seeds;}};
}
// Casca com a folha da porta no próprio pivô (batente direito, abre para fora e encosta na parede da varanda).
export function makeCabinShell(root,surface){
 piece('outside','Shell',root,'Casca da cabana',surface);
 const clear=new T.MeshStandardMaterial({vertexColors:true,transparent:true,opacity:.26,roughness:.15,metalness:.1,side:T.DoubleSide,depthWrite:false});
 piece('outside','Glass',root,'Vidros',{plain:clear});
 const door=piece('outside','Door',group('Porta da cabana',root),'Folha da porta',surface);door.position.set(.435,.32,1.70);
 // À noite, de fora, a luz do lampião enche as janelas; de dentro o vidro continua transparente.
 const glow=new T.Color(0xffae4e);let openness=0;
 return {setWindows(n){clear.emissive.copy(glow);clear.emissiveIntensity=.95*n;clear.opacity=.26+.60*n;},doorOpen:()=>openness,moveDoor(near,dt){
  const next=Math.max(0,Math.min(1,openness+(near?1:-1)*dt*1.9));if(next===openness)return false;
  openness=next;door.rotation.y=2.78*next*next*(3-2*next);return true;
 }};
}
