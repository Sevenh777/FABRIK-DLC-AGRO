import test from 'node:test';
import assert from 'node:assert/strict';
import * as T from 'three';
import {createAgricultureVisual} from '../agriculture-visual-001.js';
import {wheatTriangles,phaseProgress,ripeness,TUFTS_PER_CELL} from '../wheat-visual-001.js';
const plot=(w,d,o={})=>({id:1,x:0,z:0,width:w,depth:d,area:w*d,axis:'z',crop:'wheat',cover:'2'.repeat(w*d),plantedAt:0,stock:0,fertilized:0,...o});
const blocks=v=>v.root.children[0].children.filter(m=>m.name==='agro-wheat'&&m.visible);
const scaleY=m=>{const a=new T.Matrix4();let s=0;for(let i=0;i<m.count;i++){m.getMatrixAt(i,a);s+=Math.hypot(...a.elements.slice(4,7));}return s/m.count;};
const gold=m=>{let s=0;for(let i=0;i<m.count;i++)s+=m.instanceColor.getX(i);return s/m.count;};

test('trigo: modelo alivia com a distância em todas as etapas',()=>{
 for(const form of ['sprout','medium','eared']){const t=[0,1,2,3].map(l=>wheatTriangles(form,l)*[1,1,.5,.25][l]);for(let i=1;i<4;i++)assert(t[i]<t[i-1]*.75,form+' '+t);}
 assert(wheatTriangles('eared',0)<=520&&wheatTriangles('eared',3)*TUFTS_PER_CELL*.25<=48);
});
test('trigo: cresce dentro da etapa e amadurece aos poucos, em manchas, sem voltar atrás',()=>{
 const v=createAgricultureVisual(new T.Scene()),p=plot(8,8);let y=0;
 v.sync([p],130);const first=scaleY(blocks(v)[0]);v.grow(290);assert(scaleY(blocks(v)[0])>first*1.5);
 let last=-1;for(const t of [480,670,700,760,820,880,900]){v.sync([p],t);const g=gold(blocks(v)[0]);assert(g>=last-1e-6,t+': '+g);last=g;}
 assert(last>.93);v.sync([p],760);const m=blocks(v)[0],each=Array.from({length:m.count},(_,i)=>m.instanceColor.getX(i));assert(Math.max(...each)-Math.min(...each)>.25,'manchas');
 assert.equal(phaseProgress(p,'ripe',5000),1);assert.equal(phaseProgress(p,'medium',390),.5);assert(ripeness('full',1,3,3)<.1);
 v.dispose();
});
test('trigo: colher ou semear refaz só o bloco que mudou, e o campo vazio some',()=>{
 const v=createAgricultureVisual(new T.Scene()),p=plot(12,8);v.sync([p],900);const all=blocks(v);assert.equal(all.length,6);
 const before=all.map(m=>m.instanceMatrix.version),n=all.map(m=>m.count);
 v.sync([{...p,cover:'0'+p.cover.slice(1)}],900);
 assert.deepEqual(all.map((m,i)=>m.instanceMatrix.version!==before[i]),[true,false,false,false,false,false]);assert.equal(all[0].count,n[0]-TUFTS_PER_CELL);
 v.sync([{...p,cover:'0'.repeat(96),plantedAt:null}],900);assert.equal(blocks(v).length,0);
 // Trocar de cultura não deixa trigo para trás.
 v.sync([{...p,crop:'corn'}],900);assert.equal(blocks(v).length,0);assert(v.root.getObjectByName('agro-corn').visible);v.sync([p],900);assert.equal(blocks(v).length,6);assert(!v.root.getObjectByName('agro-corn'));v.dispose();
});
test('trigo: detalhe acompanha a câmera e o campo grande fica leve de longe',()=>{
 const v=createAgricultureVisual(new T.Scene()),p=plot(40,40),cam=new T.PerspectiveCamera();v.sync([p],900);
 const tris=()=>blocks(v).reduce((n,m)=>n+m.count*m.geometry.attributes.position.count/3,0),settle=(...a)=>{cam.position.set(...a);for(let i=0;i<4;i++)v.update(cam,1);return tris();};
 const far=settle(20,60,20);assert(far<=40*40*48,far);
 const near=settle(20,1,20);assert(near>far&&near<620000,'todo o campo, antes do recorte da câmera: '+near);
 assert(new Set(blocks(v).map(m=>m.geometry)).size>=3);v.dispose();
});
