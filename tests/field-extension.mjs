import test from 'node:test';
import assert from 'node:assert/strict';
import {createAgriculture} from '../agriculture-001.js';
import {seedNeed,fertilizerNeed,handJob} from '../campaign-001.js';
import {cropTicks} from '../crop-stages-001.js';
import {createMapIrrigation} from '../irrigation-map-001.js';

const rect=(x,z,width=1,depth=1)=>({x,z,width,depth});
function setup(options={}){
 const world={W:16,H:16,idx:(x,z)=>x+16*z,grid:[],land:[],unlocked:()=>true,waterAt:()=>false,time:1,getClock:()=>world.time};
 const make=()=>createAgriculture(world,{watering:true,...options});
 const farm=make(),{id}=farm.add(rect(4,4,2,2),'x').plot;
 const run=(tool,x,z)=>farm.work(id,tool,x,z,0,1,{hand:true});
 const all=tool=>{for(let x=4;x<=5;x++)for(let z=4;z<=5;z++)assert.equal(run(tool,x,z).changed,1);};
 const reload=()=>{const next=make();next.load(JSON.parse(JSON.stringify(farm.snapshot())));return next;};
 return {world,farm,id,run,all,reload};
}

test('os quatro lados ampliam o mesmo campo e os cantos ficam disponíveis',()=>{
 const {farm,id,reload}=setup();
 for(const r of [rect(3,4),rect(6,5),rect(4,3),rect(5,6)]){
  assert.equal(farm.demarcate(r).plot.id,id);
  assert.equal(farm.at(r.x,r.z).id,id);
 }
 assert.equal(farm.list().length,1);assert.equal(farm.get(id).area,8);
 const other=farm.demarcate(rect(3,6)).plot;
 assert.equal(other.id,id+1);
 const next=reload();assert.equal(next.at(3,6).id,other.id);
 next.remove(id);assert.equal(next.at(3,6).id,other.id);assert.equal(next.at(4,4),null);
});

test('faixa entre dois campos prioriza o ativo e preserva ambos, com recusa atômica de área ocupada',()=>{
 const {farm,id,world}=setup();
 const other=farm.demarcate(rect(7,4)).plot;
 const before=farm.snapshot();world.grid[world.idx(6,5)]=1;
 assert.equal(farm.demarcate(rect(6,4,1,2),id).ok,false);
 assert.equal(farm.demarcate(rect(5,5,2,1),id).ok,false);
 assert.deepEqual(farm.snapshot(),before);
 world.grid.length=0;
 assert.equal(farm.demarcate(rect(6,4,1,2),other.id).plot.id,other.id);
 assert.equal(farm.get(id).area,4);assert.equal(farm.get(other.id).area,3);
});

test('ampliar durante a semeadura preserva sementes e só cobra terra real ao concluir',()=>{
 let left=10;
 const {farm,id,run,all,reload}=setup({seeds:{left:()=>left,use:(_,n)=>left-=n}});
 all('plow');run('seed',4,4);
 const p=farm.demarcate(rect(3,4)).plot;
 assert.equal(farm.stage(p),'raw');assert.equal(seedNeed(p),4);assert.equal(handJob(farm,p),'plow');
 const f=reload();assert.equal(f.at(3,5),null);
 assert.equal(f.work(id,'plow',3,4,0,1,{hand:true}).changed,1);
 for(let x=3;x<=5;x++)for(let z=4;z<=5;z++)f.work(id,'seed',x,z,0,1,{hand:true});
 assert.equal(left,5);assert.equal(f.get(id).plantedAt,1);assert.equal(f.get(id).axis,'x');
});

test('safra adubada mantém maturação, rega, produção e estoque após ampliação e recarga',()=>{
 const {farm,id,world,all,reload}=setup();
 all('plow');all('seed');
 farm.fertilize([rect(4,4),rect(5,4)]);farm.water([rect(4,4)]);
 const ticks=cropTicks(farm.get(id));
 farm.demarcate(rect(2,4,2));const p=farm.demarcate(rect(4,3)).plot;
 assert.equal(p.area,7);assert.equal(cropTicks(p),ticks);assert.equal(fertilizerNeed(p),0);
 assert.equal(farm.waterLeft(p),3);assert.equal(farm.water([rect(2,4),rect(4,4)]),0);
 const next=reload();assert.deepEqual(next.get(id),p);assert.equal(next.dryByHand(p),3);
 assert.equal(next.water([rect(5,4),rect(4,5),rect(5,5)]),3);
 world.time+=ticks;
 for(let x=4;x<=5;x++)for(let z=4;z<=5;z++)next.work(id,'harvest',x,z,0,1,{single:true,offset:0});
 assert.equal(next.get(id).tank,5);assert.equal(next.get(id).seasonArea,null);
 next.unload(id);assert.equal(next.demarcate(rect(4,6)).plot.stock,5);
 assert.equal(next.coverage(next.get(id)).raw,8);
});

test('Sandbox desloca o histórico de umidade junto com as linhas da safra',()=>{
 const {world,farm,id,all,reload}=setup({freeform:true});
 all('plow');all('seed');
 const irrigation=createMapIrrigation(world,{},()=>0,[[id,1,3,'3000','0002']]);
 const {previous,plot}=farm.demarcate(rect(3,4));
 irrigation.resize(previous,plot);
 assert.deepEqual(irrigation.snapshot(farm),[[id,1,3,'030000','000002']]);
 assert.deepEqual(reload().get(id),plot);
});

test('malha em L mostra somente a faixa nova e mantém a lavoura na posição original',async()=>{
 const {Scene,Matrix4}=await import('three');
 const {createAgricultureVisual}=await import('../agriculture-visual-001.js');
 const {farm,all}=setup(),visual=createAgricultureVisual(new Scene());
 all('plow');all('seed');visual.sync(farm.list(),1);
 farm.demarcate(rect(2,4,2));visual.sync(farm.list(),1);
 const root=visual.root;assert.equal(root.children.length,1);
 function spots(kind){
  const mesh=root.getObjectByName('agro-soil-'+kind),matrix=new Matrix4(),points=[];
  mesh.updateWorldMatrix(true,false);
  for(let i=0;i<mesh.count;i++){
   mesh.getMatrixAt(i,matrix);matrix.premultiply(mesh.matrixWorld);
   points.push([matrix.elements[12],matrix.elements[14]]);
  }
  return points;
 }
 assert.deepEqual(spots('raw'),[[2,4],[3,4]]);
 assert.deepEqual(spots('sown'),[[4,4],[5,4],[4,5],[5,5]]);
});
