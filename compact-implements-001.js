import * as T from 'three';
import {shapes,parts} from './modelos/implementos-compactos.js?v=001';

// Arado e semeadeira compactos (Blender). A origem é o olhal do engate, a 0,401 célula do chão; +z aponta para o trator.
export const EYE_HEIGHT=.401;
const GROUND_R={plow:.1,seed:.12};
const geometry=new Map();
let material=null;
function shape(tool,kind){
 const key=tool+kind;if(geometry.has(key))return geometry.get(key);
 const raw=Uint8Array.from(atob(shapes[tool][kind]),c=>c.charCodeAt(0)),view=new DataView(raw.buffer),n=raw.length/12;
 const p=new Float32Array(n*3),q=new Float32Array(n*3),col=new Float32Array(n*3),tint=new T.Color();
 for(let i=0;i<n;i++){
  const o=i*12;
  for(let k=0;k<3;k++){p[i*3+k]=view.getInt16(o+k*2,true)/20000;q[i*3+k]=view.getInt8(o+6+k)/127;}
  tint.setRGB(raw[o+9]/255,raw[o+10]/255,raw[o+11]/255,T.SRGBColorSpace).toArray(col,i*3);
 }
 const g=new T.BufferGeometry();
 g.setAttribute('position',new T.BufferAttribute(p,3));g.setAttribute('normal',new T.BufferAttribute(q,3));g.setAttribute('color',new T.BufferAttribute(col,3));
 geometry.set(key,g);return g;
}
// lift gira no olhal; rollers são rodas e discos com eixo próprio; os pés somem no engate.
export function buildCompactImplement(id){
 material??=new T.MeshStandardMaterial({vertexColors:true,roughness:.66,metalness:.12});
 const group=new T.Group(),lift=new T.Group(),stands=new T.Group(),rollers=[];
 group.name=id==='plow'?'Arado compacto':'Semeadeira compacta';
 lift.name='Engate basculante';stands.name='Pés de apoio';
 lift.position.y=stands.position.y=EYE_HEIGHT;group.add(lift,stands);
 for(const [name,[pivot,kind]] of Object.entries(parts[id])){
  const mesh=new T.Mesh(shape(id,kind),material);mesh.name=name;mesh.position.set(...pivot);
  (name==='Stand'?stands:lift).add(mesh);
  if(name!=='Stand'&&name!=='Frame')rollers.push(mesh);
 }
 return {group,lift,stands,rollers,spin:0,radius:GROUND_R[id]};
}
