import test from 'node:test';
import assert from 'node:assert/strict';
import * as T from 'three';
import {parts} from '../modelos/boreal.js';
import {parts as interior} from '../modelos/boreal-cabine.js';
import {createBoreal} from '../boreal-001.js';

// Eixos separadores no plano. Permitir contato em arestas e vértices.
function overlap(a,b){
 for(const tri of [a,b])for(let i=0;i<3;i++){
  const [x,y]=tri[i],[u,v]=tri[(i+1)%3];
  const dot=([s,t])=>(s-x)*(v-y)-(t-y)*(u-x);
  const left=a.map(dot),right=b.map(dot);
  if(Math.min(...left)>=Math.max(...right)||Math.min(...right)>=Math.max(...left))return false;
 }
 return true;
}

const gcd=(a,b)=>b?gcd(b,a%b):a;
function checkGroup(models){
 const planes=new Map();
 for(const [name,[n,raw]] of Object.entries(models)){
  // Coordenadas inteiras do arquivo de jogo, depois da quantização do Blender.
  const data=Buffer.from(raw,'base64');
  const vertex=i=>{
   const v=7*data.readUInt16LE(i);
   return [0,2,4].map(k=>data.readInt16LE(v+k));
  };
  for(let i=7*n;i<data.length;i+=6){
   const points=[vertex(i),vertex(i+2),vertex(i+4)];
   const [p,q,r]=points,[x,y,z]=q.map((v,j)=>v-p[j]),[u,v,w]=r.map((v,j)=>v-p[j]);
   const normal=[y*w-z*v,z*u-x*w,x*v-y*u],den=normal.map(Math.abs).reduce(gcd);
   if(!den)continue;
   // O sentido distingue as duas faces de contato de sólidos adjacentes.
   const unit=normal.map(a=>a/den),d=unit.reduce((s,a,j)=>s+a*p[j],0);
   const key=[...unit,d].join('/'),plane=planes.get(key)??[];
   const axis=normal.map(Math.abs).indexOf(Math.max(...normal.map(Math.abs)));
   const tri=points.map(a=>a.filter((_,j)=>j!==axis));
   for(const prev of plane)if(overlap(tri,prev.tri)){
    assert.fail(`Faces sobrepostas em ${prev.name} e ${name}, plano ${key}`);
   }
   plane.push({name,tri});planes.set(key,plane);
  }
 }
}
test('Boreal • sem sobreposição coplanar na carroceria, cabine e peças móveis',()=>{
 const body={};
 for(const [name,model] of Object.entries(parts)){
  if(/^(Roller|Lift|Shoe)/.test(name))checkGroup({[name]:model});
  else body[name]=model;
 }
 checkGroup(body);
 checkGroup({Cabin:interior.Cabin,LCD:interior.LCD});
 checkGroup({Steering:interior.Steering});
});

test('Boreal • faces laterais de elos vizinhos não se cruzam nas curvas',()=>{
 const model=createBoreal(new T.Scene()),{pads}=model,matrix=new T.Matrix4();
 const {index,attributes:{position}}=pads.geometry,each=pads.count/2;
 const outer=Math.max(...Array.from({length:position.count},(_,i)=>position.getX(i)));
 const faces=[];
 for(let i=0;i<index.count;i+=3){
  const tri=[0,1,2].map(j=>new T.Vector3().fromBufferAttribute(position,index.getX(i+j)));
  if(tri.every(v=>v.x===outer))faces.push(tri);
 }
 assert(faces.length>0);
 for(let k=0;k<24;k++){
  model.render({travel:k?.0057:0,steer:.45});
  const sides=Array.from({length:pads.count},(_,i)=>{
   pads.getMatrixAt(i,matrix);
   return faces.map(tri=>tri.map(v=>{
    const {y,z}=v.clone().applyMatrix4(matrix);
    return [y,z];
   }));
  });
  sides.forEach((side,i)=>{
   const next=sides[(i+1)%each===0?i+1-each:i+1];
   for(const a of side)for(const b of next)assert(!overlap(a,b),`Elo ${i} na posição ${k}`);
  });
 }
 model.dispose();
});
