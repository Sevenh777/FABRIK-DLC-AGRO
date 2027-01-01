import * as T from 'three';
import {parts} from './modelos/oficina.js?v=002';

// Oficina agrícola. Origem no centro da laje, frente em +z. Medidas do modelo em metros; o jogo usa células.
const M=1/1.86,NEAR=34,FAR=130;
export const WORKSHOP_LOT=Object.freeze({x0:-5.2,x1:8.7,z0:-2.9,z1:6.5});
// Centro do lavador, em células a partir do centro da laje
export const WASH_PAD=Object.freeze([12.6*M,.6*M]);
// [x, z, meia largura, meia profundidade] em metros
const SOLID=[[-6.35,0,.12,3.85],[0,-3.8,6.4,.14],[6.35,-1.35,.12,2.5],[-6.2,3.6,.34,.34],[1.05,3.6,.34,.34],[6.2,3.6,.34,.34],
 [-4,0,1.98,2.05],[-4,2.7,.6,1.3],[.65,-3.1,2.35,.48],[-.05,-.55,1.08,.48],[-5.92,-2.55,.32,.5],[-5.9,-1.55,.22,.22],[-5.75,2.5,.2,.2],[3.45,-2.75,.34,.42],[4.3,-3.35,.38,.2],[5.72,-1.55,.45,1.9],
 [7.55,1.6,.7,.9],[8.75,1,.64,.64],[8.55,.02,.58,.34],[9.55,-2.12,.2,.2],[15.65,-2.12,.2,.2],[9.55,3.32,.2,.2],[15.65,3.32,.2,.2],[12.6,-2.1,3,.12],[8.05,-1.85,.85,.55],[7.75,-.70,.58,.5],[10.42,3,.38,.42],[16.08,3.22,.3,.3],[15.98,4.85,.58,.72],[15.65,6.35,.42,.42],[4.35,5.2,.62,.95],[6.75,5.45,1.12,.78],[-6.15,5.35,.8,.55],[1.1,4.75,.3,.3],[12.6,9.6,.58,.5],[14.4,9,.98,.9],[13.95,10.4,.85,.35],[-8.3,-.6,.7,1],[-7.9,2.6,.68,.58]];
const FENCE=[[-8.9,-3.9,-6.9,-4.1],[-9.1,3.9,-8.9,6.4],[-8.9,6.4,-8.4,8.9],[-8,10.6,-5.6,11.1],[15.7,7,15.5,9.9],[8,4.1,9.05,5.35],[9.35,5.55,11.05,5.15],[16.15,-2.3,16.15,1.5],[7.3,-3.3,8.9,-3.4],[15,10.9,12.4,11.3]];
const far=(x,z,[a,b,c,d])=>{const u=c-a,v=d-b,k=Math.max(0,Math.min(1,((x-a)*u+(z-b)*v)/(u*u+v*v)));return Math.hypot(x-a-u*k,z-b-v*k);};
// turn: quartos de volta. A frente fica sempre para a estrada.
const turned=(site,x,z)=>{const c=[1,0,-1,0][site.turn??0],s=[0,1,0,-1][site.turn??0];return {x:site.x+x*c+z*s,z:site.z-x*s+z*c};};
export function workshopLayout(site){
 const c=[1,0,-1,0][site.turn??0],s=[0,1,0,-1][site.turn??0],L=WORKSHOP_LOT;
 const local=(x,z)=>{x-=site.x;z-=site.z;return [x*c-z*s,x*s+z*c];};
 const yard=(x,z,r=0)=>{const [a,b]=local(x,z);return a>=L.x0-r&&a<=L.x1+r&&b>=L.z0-r&&b<=L.z1+r;};
 const inside=(x,z)=>{const [a,b]=local(x,z);return Math.abs(a)<6.4*M&&Math.abs(b)<3.85*M;};
 return {site,yard,inside,at:(x,z)=>turned(site,x,z),yaw:(site.turn??0)*Math.PI/2,front:turned(site,1.6,3.4),
  // Veículo para no pátio; só o jogador a pé entra no galpão.
  blocks(x,z,vehicle=false){
   if(!yard(x,z,.3))return false;
   const q=local(x,z),a=q[0]/M,b=q[1]/M,r=vehicle?.12:.25;
   return vehicle&&inside(x,z)||SOLID.some(([cx,cz,w,d])=>Math.abs(a-cx)<w+r&&Math.abs(b-cz)<d+r)||FENCE.some(f=>far(a,b,f)<.1+r);
  },
  floor(x,z){if(inside(x,z))return .17*M;if(!yard(x,z))return 0;const [a,b]=local(x,z);return Math.abs(a-WASH_PAD[0])<3.3*M&&Math.abs(b-WASH_PAD[1])<3*M?.085*M:.05*M;}};
}
// Lugar à beira da estrada, com a frente livre. free(x,z): a célula pode receber a oficina.
export function findWorkshop(world,{home,town},free,old=null){
 const L=WORKSHOP_LOT,mask=world.publicRoads.mask;
 const road=(s,a,b)=>{const q=turned(s,a,b),i=world.idx(q.x,q.z);return i>=0&&!!mask[i];};
 const fits=s=>{for(let j=Math.floor(L.z0);j<=6;j++)for(let i=Math.floor(L.x0);i<=Math.ceil(L.x1);i++){const q=turned(s,i,j);if(!free(q.x,q.z))return false;}return true;};
 if(Number.isInteger(old?.x)&&Number.isInteger(old?.z)&&[0,1,2,3].includes(old.turn)){const s={x:old.x,z:old.z,turn:old.turn};if(fits(s))return s;}
 const list=[],gap=(a,b)=>Math.hypot(a.x-b.x,a.z-b.z);
 for(let turn=0;turn<4;turn++)for(let z=8;z<world.H-9;z++)for(let x=8;x<world.W-9;x++){
  const s={x,z,turn};if(!road(s,2,7)||road(s,2,6))continue;
  let open=true;for(let i=-2;i<=5&&open;i++)open=road(s,i,7);
  // Perto de casa, com folga para os campos, puxando para o lado da concessionária. De costas para o sol, só em último caso.
  if(open)list.push({...s,score:Math.abs(gap(s,home)-24)+.12*gap(s,town)+(turn===2?9:0)});
 }
 list.sort((a,b)=>a.score-b.score);
 const q=list.find(fits);return q?{x:q.x,z:q.z,turn:q.turn}:null;
}
let shapes;
function shape(name){
 shapes??={};if(shapes[name])return shapes[name];
 const bytes=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0)),raw=new Int16Array(bytes(parts[name].position).buffer),rgb=bytes(parts[name].color);
 const pos=new Float32Array(raw.length),col=new Float32Array(rgb.length),t=new T.Color();
 for(let i=0;i<raw.length;i++)pos[i]=raw[i]/3000;
 for(let i=0;i<rgb.length;i+=3)t.setRGB(rgb[i]/255,rgb[i+1]/255,rgb[i+2]/255,T.SRGBColorSpace).toArray(col,i);
 const g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(pos,3));g.setAttribute('color',new T.BufferAttribute(col,3));g.computeVertexNormals();g.computeBoundingSphere();
 return shapes[name]=g;
}
export function buildWorkshop(scene,site,ground=0){
 const root=new T.Group(),near=new T.Group();root.name='Oficina agrícola';root.position.set(site.x,ground,site.z);root.rotation.y=(site.turn??0)*Math.PI/2;root.add(near);scene.add(root);
 const solid=new T.MeshStandardMaterial({vertexColors:true,roughness:.88,metalness:.02}),glass=new T.MeshStandardMaterial({vertexColors:true,transparent:true,opacity:.34,roughness:.2,depthWrite:false});
 // Capô, braços do elevador e lança da talha ficam no próprio pivô.
 const piece={};
 for(const name of Object.keys(parts)){
  const m=piece[name]=new T.Mesh(shape(name),name==='Glass'?glass:solid);m.name=name;m.position.fromArray(parts[name].pivot);
  m.castShadow=!['Glass','Ground','Plants'].includes(name);m.receiveShadow=name!=='Glass';(['Ground','Shell','Plants'].includes(name)?root:near).add(m);
 }
 return {...workshopLayout(site),root,piece,
  update(cam){const d=Math.hypot(cam.x-site.x,cam.z-site.z);root.visible=d<FAR;near.visible=d<NEAR+Math.max(0,cam.y-4);piece.Plants.visible=d<NEAR;}};
}
