import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import * as T from 'three';
import {createAgricultureVisual} from '../agriculture-visual-001.js';
import {cropTriangles,phaseProgress,ripeness,TUFTS_PER_CELL,setCropOpening,cropOpening} from '../crop-visual-001.js';
const wheatTriangles=(form,lod)=>cropTriangles('wheat',form,lod);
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
 v.sync([{...p,crop:'canola'}],1080);assert.equal(blocks(v).length,0);assert(v.root.getObjectByName('agro-canola').visible);v.sync([p],900);assert.equal(blocks(v).length,6);assert(!v.root.getObjectByName('agro-canola'));v.dispose();
});
test('trigo: detalhe acompanha a câmera e o campo grande fica leve de longe',()=>{
 const v=createAgricultureVisual(new T.Scene()),p=plot(40,40),cam=new T.PerspectiveCamera();v.sync([p],900);
 const tris=()=>blocks(v).reduce((n,m)=>n+m.count*m.geometry.attributes.position.count/3,0),settle=(...a)=>{cam.position.set(...a);for(let i=0;i<4;i++)v.update(cam,1);return tris();};
 const far=settle(20,60,20);assert(far<=40*40*48,far);
 const near=settle(20,1,20);assert(near>far&&near<620000,'todo o campo, antes do recorte da câmera: '+near);
 assert(new Set(blocks(v).map(m=>m.geometry)).size>=3);v.dispose();
});

const corn=(w,d,o={})=>plot(w,d,{crop:'corn',...o}),rows=v=>v.root.children[0].children.filter(m=>m.name==='agro-corn'&&m.visible);
const top=m=>{m.geometry.computeBoundingBox();return m.geometry.boundingBox.max.y*scaleY(m);};
test('milho: modelo alivia com a distância e tem porte real, com espigas, pendão e raízes',()=>{
 for(const form of ['sprout','medium','eared']){const t=[0,1,2,3].map(l=>cropTriangles('corn',form,l)*[1,1,.5,.25][l]);for(let i=1;i<4;i++)assert(t[i]<t[i-1]*.75,form+' '+t);}
 assert(cropTriangles('corn','eared',0)<=560&&cropTriangles('corn','eared',3)*TUFTS_PER_CELL*.25<=72);
 const v=createAgricultureVisual(new T.Scene()),p=corn(4,4);v.sync([p],1350);const m=rows(v)[0],h=top(m)*1.86;assert(h>2.1&&h<2.7,'altura em metros: '+h);
 assert.equal(m.count,16*TUFTS_PER_CELL);v.dispose();
});
test('milho: cresce sem saltos por todas as etapas, no tempo próprio dele, e amadurece aos poucos',()=>{
 const v=createAgricultureVisual(new T.Scene()),p=corn(8,8);let last=0,ripe=-1;
 for(let t=182;t<990;t+=18){v.sync([p],t);const h=top(rows(v)[0]);assert(h>=last-.02,'encolheu em '+t+': '+last+' -> '+h);assert(h-last<.16||!last,'saltou em '+t+': '+last+' -> '+h);last=h;}
 for(const t of [720,1000,1100,1200,1300,1350]){v.sync([p],t);const g=gold(rows(v)[0]);assert(g>=ripe-1e-6);ripe=g;}
 assert(ripe>.93);assert.equal(rows(v)[0].userData.phase,'ripe');v.dispose();
});
test('milho: colher refaz só o bloco tocado, e trocar por trigo não deixa resto',()=>{
 const v=createAgricultureVisual(new T.Scene()),p=corn(12,8);v.sync([p],1350);const all=rows(v),n=all.map(m=>m.count),before=all.map(m=>m.instanceMatrix.version);assert.equal(all.length,6);
 v.sync([{...p,cover:'0'+p.cover.slice(1)}],1350);assert.deepEqual(all.map((m,i)=>m.instanceMatrix.version!==before[i]),[true,false,false,false,false,false]);assert.equal(all[0].count,n[0]-TUFTS_PER_CELL);
 v.sync([{...p,crop:'wheat'}],1350);assert.equal(rows(v).length,0);assert.equal(blocks(v).length,6);v.sync([p],1350);assert.equal(blocks(v).length,0);assert.equal(rows(v).length,6);v.dispose();
});
test('lavoura: a passagem para o personagem abre a pé e fecha quando ele sai',()=>{
 const cam=new T.PerspectiveCamera();setCropOpening(cam,{x:1,y:1,z:1},.5);assert.equal(cropOpening(),.5);setCropOpening(cam,null,.5);assert.equal(cropOpening(),0);
 const src=readFileSync(new URL('../agro.js',import.meta.url),'utf8');assert.match(src,/const inCrop=walk\?\?/);
 // Vale para as três culturas: só o bater das folhas é exclusivo do milho.
 const shader=readFileSync(new URL('../crop-visual-001.js',import.meta.url),'utf8');const open=shader.indexOf('if(cropEye.w>0.0){'),flag=shader.lastIndexOf('#ifdef CROP_LEAVES',open);assert(open>0&&shader.slice(flag,open).includes('#endif'));
});

const canola=(w,d,o={})=>plot(w,d,{crop:'canola',...o}),beds=v=>v.root.children[0].children.filter(m=>m.name==='agro-canola'&&m.visible);
test('canola: modelo alivia com a distância e tem porte real',()=>{
 for(const form of ['sprout','medium','bloom','pods']){const t=[0,1,2,3].map(l=>cropTriangles('canola',form,l)*[1,1,.5,.25][l]);for(let i=1;i<4;i++)assert(t[i]<t[i-1]*.75,form+' '+t);}
 assert(cropTriangles('canola','bloom',0)<=700&&cropTriangles('canola','bloom',3)*TUFTS_PER_CELL*.25<=72);
 const v=createAgricultureVisual(new T.Scene()),p=canola(4,4);v.sync([p],1080);const m=beds(v)[0],h=top(m)*1.86;assert(h>1.1&&h<1.6,'altura em metros: '+h);assert.equal(m.count,16*TUFTS_PER_CELL);v.dispose();
});
test('canola: cresce sem saltos, abre as flores em manchas, vira vagem verde e seca',()=>{
 const v=createAgricultureVisual(new T.Scene()),p=canola(8,8);let last=0;
 for(let t=146;t<1080;t+=12){v.sync([p],t);const h=top(beds(v)[0]);assert(h>=last-.03,'encolheu em '+t+': '+last+' -> '+h);assert(h-last<.14||!last,'saltou em '+t+': '+last+' -> '+h);last=h;}
 const at=phase=>{for(let t=1;t<=1080;t++){v.sync([p],t);if(beds(v)[0]?.userData.phase===phase)return t;}};const full=at('full'),ripening=at('ripening');
 const g=t=>{v.sync([p],t);return gold(beds(v)[0]);};
 assert(g(full)<.1,'botões ao começar');assert(g(ripening-1)>.95,'florada aberta');assert(g(ripening+1)<.1,'vagens começam verdes');assert(g(1080)>.93,'secas na colheita');
 g(full+Math.round((ripening-full)*.32));const m=beds(v)[0],each=Array.from({length:m.count},(_,i)=>m.instanceColor.getX(i));assert(Math.max(...each)-Math.min(...each)>.5,'manchas');v.dispose();
});
test('canola: colher refaz só o bloco tocado',()=>{
 const v=createAgricultureVisual(new T.Scene()),p=canola(12,8);v.sync([p],1080);const all=beds(v),n=all[0].count,before=all.map(m=>m.instanceMatrix.version);
 v.sync([{...p,cover:'0'+p.cover.slice(1)}],1080);assert.deepEqual(all.map((m,i)=>m.instanceMatrix.version!==before[i]),[true,false,false,false,false,false]);assert.equal(all[0].count,n-TUFTS_PER_CELL);v.dispose();
});
// Regressão da 0.1.216: à meia distância a flor virava um triângulo grande e o campo mostrava a divisa.
test('canola: de longe a flor continua miúda e a planta mantém o porte',()=>{
 const v=createAgricultureVisual(new T.Scene()),p=canola(4,4),cam=new T.PerspectiveCamera();v.sync([p],780);const m=beds(v)[0],seen=new Map();
 for(const d of [1,6,11,30]){cam.position.set(1.5,.5,4+d);for(let i=0;i<5;i++)v.update(cam,1);const g=m.geometry,a=g.attributes.position,q=new T.Vector3(),e=[0,1,2].map(()=>new T.Vector3());let big=0,topY=0;
  for(let i=0;i<a.count;i+=3){e.forEach((x,k)=>x.fromBufferAttribute(a,i+k));const low=Math.min(...e.map(x=>x.y));topY=Math.max(topY,...e.map(x=>x.y));if(low>.42)big=Math.max(big,q.subVectors(e[1],e[0]).cross(e[2].clone().sub(e[0])).length()/2);}
  seen.set(g,[big,topY]);}
 const all=[...seen.values()];assert.equal(all.length,4);for(const [big,y] of all){assert(big<.0065,'pétala grande: '+big);assert(Math.abs(y-all[0][1])<.08,'porte: '+y);}v.dispose();
});
