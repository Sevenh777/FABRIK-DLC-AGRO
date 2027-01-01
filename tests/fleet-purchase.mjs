import test from 'node:test';
import assert from 'node:assert/strict';
import * as T from 'three';
import {createCampaign,FIRST_TRACTOR_PRICE} from '../campaign-001.js';
import {createFabHitch,createFabPool,pinAt} from '../fabse7-hitch-001.js';
import {createMedium} from '../medium-fabse7-001.js';
import {createAgroTractor} from '../tractor-model-001.js';
import {IMPLEMENT_SHOP,IMPLEMENT_IDS,readImplements,implementRows,nextImplementId} from '../implement-stock-001.js';
import {createFleetSpares,readSpares,kindOf,SPARE_KINDS} from '../fleet-spares-001.js';
import {vehicleCovers,bodyOf,VEHICLE_BODY} from '../vehicle-exit-001.js';
import {createFarmImplementModels} from '../farm-implement-models-001.js';
import {buildCompactImplement} from '../compact-implements-001.js';
import {bays,exhibits} from '../verts-site.js';
import {createHaul} from '../truck-haul-001.js';
import {createCompactHaul,parkedTrailerBehind} from '../compact-tractor-001.js';

const world=()=>{const W=48,H=48,n=W*H;return {W,H,idx:(x,z)=>x<0||z<0||x>=W||z>=H?-1:x+W*z,coords:i=>({x:i%W,z:Math.floor(i/W)}),waterAt:()=>0,grid:Array(n).fill(null),land:Array(n).fill(null),unlocked:()=>true,
 agroBlockAt:()=>false,agroSolids:new Set(),protectedCells:new Set(),publicRoads:{mask:new Uint8Array(n),buildings:new Uint8Array(n),spine:[]}};};
function rig(scene,pool,visual,at,saved={}){
 const v={pose:{...at,speed:0},visual};
 v.fab=createFabHitch(scene,v,saved,{height:()=>0,free:()=>true,valid:()=>true,pool});
 v.tick=(dt=1/30)=>{v.fab.step(dt);visual.render({...v.pose,down:v.fab.lower,dt,travel:0});v.fab.update(dt,0);};
 v.tick(0);return v;
}
test('cada compra extra desconta o preço e só vale se a entrega der certo',()=>{
 const c=createCampaign({cash:1000});
 assert(!c.buyMore(80,()=>true),'antes do primeiro trator não vende');
 assert(c.buy(()=>true));const cash=1000-FIRST_TRACTOR_PRICE;
 assert(!c.buyMore(80,()=>false));assert(!c.buyMore(cash+1,()=>true));assert(!c.buyMore(-5,()=>true));assert.equal(c.state().cash,cash);
 assert(c.buyMore(80,()=>true));assert.equal(c.state().cash,cash-80);
 assert(!c.spreads());c.gotSprayer();assert(c.spreads(),'a adubadora avulsa libera o adubo');
 assert(createCampaign(JSON.parse(JSON.stringify(c.state()))).spreads());assert(!('sprayer' in createCampaign({cash:1}).state()));
});
test('qualquer trator grande engata qualquer implemento, e um de cada vez',()=>{
 const scene=new T.Scene(),pool=createFabPool(scene,{height:()=>0});
 const plow=pool.add('plow','imp1'),other=pool.add('plow','imp2');assert.equal(pool.add('plow','imp1'),null);
 const a=rig(scene,pool,createMedium(scene,1.03),{x:10,z:20,yaw:0}),b=rig(scene,pool,createAgroTractor(scene,{tracked:true,scale:1.03}),{x:20,z:20,yaw:0});
 pool.park(other,{x:30,z:30,yaw:0});pool.park(plow,pinAt(a.pose,-.48));
 assert(a.fab.take({uid:'imp1'}));assert.equal(a.tool,'plow');assert.equal(plow.holder,a);assert(!plow.parked);
 assert(!b.fab.take({uid:'imp1'}),'já está em outro trator');
 // Troca de unidade: fica no chão atrás do trator e pode ser levado pelo de esteiras.
 const kept=a.fab.stow();assert.deepEqual(kept,{uid:'imp1'});assert(!a.tool&&plow.parked&&!plow.holder);
 assert(!b.fab.take(kept),'longe demais');pool.park(plow,pinAt(b.pose,-.48));
 assert(b.fab.take(kept));assert.equal(plow.root.parent,b.visual.socket);
 b.down=true;for(let i=0;i<60;i++)b.tick();assert(b.fab.working,'o de esteiras baixa e trabalha');assert(b.fab.cut.halfWidth>.9);
 assert.deepEqual(implementRows(pool),[{uid:'imp1',id:'plow',held:true},{uid:'imp2',id:'plow',x:30,z:30,yaw:0}]);
 assert.equal(b.fab.snapshot().toolUid,'imp1');assert.equal(nextImplementId(pool),'imp3');
});
test('engate automático de ré escolhe o implemento certo entre vários soltos',()=>{
 const scene=new T.Scene(),pool=createFabPool(scene,{height:()=>0});
 for(const [i,x] of [[1,10],[2,15],[3,20]])pool.park(pool.add('plow','imp'+i),{x,z:10,yaw:0});
 const v=rig(scene,pool,createMedium(scene,1.03),{x:15,z:13,yaw:0});
 for(let i=0;i<400&&!v.tool;i++){if(!v.fab.busy){v.pose.speed=-.6;v.pose.z-=.02;v.fab.approach(-.02);}else v.pose.speed=0;v.tick();}
 assert.equal(v.fab.tool.uid,'imp2');assert.equal(pool.items.filter(i=>i.parked).length,2);
});
test('partida antiga: implementos presos aos tratores viram peças soltas sem perder nenhuma',()=>{
 const q={x:4,z:5,yaw:.5},save={fleetPos:{medium:{x:1,z:1,yaw:0,tool:'seed',plow:q,seed:null,fertilizer:q},tracked:{x:9,z:9,yaw:0,tool:'plow'},q4:{x:3,z:3,yaw:0,tool:null,plow:q,seed:q,fertilizer:q}}};
 const {items,hitched}=readImplements(save,id=>id!=='q4');
 assert.deepEqual(items.map(i=>[i.id,i.held]),[['plow',false],['seed',true],['fertilizer',false],['plow',true],['seed',false]]);
 assert.deepEqual(hitched,{medium:'imp2',tracked:'imp4'});assert.deepEqual(items[0].at,q);
 assert.deepEqual(readImplements({}),{items:[],hitched:{}});
 const bad=readImplements({implements:[null,{id:'x',uid:'imp1'},{id:'plow',uid:'../'},{id:'plow',uid:'imp4',x:1,z:NaN,yaw:0},{id:'plow',uid:'imp4'},{id:'seed',uid:'imp5',held:true}]});
 assert.deepEqual(bad.items,[{uid:'imp4',id:'plow',at:null,held:false},{uid:'imp5',id:'seed',at:null,held:true}]);
});
test('unidades extras guardam posição e estado, e descartam dados inválidos',()=>{
 const scene=new T.Scene(),model=()=>{const g=new T.Group();g.userData.offset={x:.2,z:-.4};return g;};
 const f=createFleetSpares(scene,{model}),a=f.add('medium',{x:3,z:4,yaw:0}),b=f.add('medium',{x:8,z:4,yaw:1},{tool:{uid:'imp1'}});
 const cart=f.add('compact',{x:12,z:12,yaw:0},{trailer:{x:12,z:10,yaw:0},attached:true});
 assert.deepEqual([a.uid,b.uid,cart.uid],['medium#2','medium#3','compact#2']);assert(cart.cart.visible&&cart.cart.position.z===10);
 const rows=JSON.parse(JSON.stringify(f.snapshot())),back=readSpares(rows);
 assert.deepEqual(back.map(s=>[s.uid,s.pose,s.state]),f.list.map(s=>[s.uid,s.pose,s.state]));
 assert.deepEqual(readSpares([{uid:'plane#2',kind:'plane',x:1,z:1,yaw:0},{uid:'medium#2',kind:'q4',x:1,z:1,yaw:0},{uid:'q4#2',kind:'q4',x:null,z:1,yaw:0},null,rows[0],rows[0]]).map(s=>s.uid),['medium#2']);
 assert.deepEqual(readSpares(rows,k=>k!=='medium').map(s=>s.kind),['compact']);assert.deepEqual(readSpares('x'),[]);
 f.move(a,{x:5,z:5,yaw:2});assert.equal(a.root.position.x,5);f.remove(a);assert.equal(f.get('medium#2'),null);assert.equal(f.add('medium',{x:1,z:1,yaw:0}).uid,'medium#2');
});
test('contorno sólido da unidade extra é o do modelo',()=>{
 const p={x:0,z:0,yaw:.6};
 for(const kind of SPARE_KINDS){
  assert.equal(bodyOf(kind+'#2'),VEHICLE_BODY[kind]);assert.equal(kindOf(kind+'#12'),kind);
  for(const [x,z] of [[0,0],[1,1],[-.5,1.2],[3,3]])assert.equal(vehicleCovers(kind+'#2',p,x,z),vehicleCovers(kind,p,x,z));
 }
 assert(vehicleCovers('trailer#compact#2',p,0,0));
});
test('caminhão e conjunto pequeno trocam posição e carga sem criar nem perder produto',()=>{
 const w=world(),home={x:10,z:10,yaw:0};
 const haul=createHaul(w,{mill:()=>null,shop:()=>null,stock:()=>0,take:()=>false,credit:()=>0},{version:1,pose:home,cargo:12,item:'oil',trace:[{x:10,z:10}]});
 assert(haul.pose);{
  const mine=haul.exchange({pose:{x:20,z:20,yaw:1},cargo:5,item:'flour'});
  assert.deepEqual(mine,{pose:home,cargo:12,item:'oil'});assert.equal(haul.cargo,5);assert.equal(haul.pose.x,20);
  haul.exchange(mine);assert.equal(haul.cargo,12);assert.equal(haul.item,'oil');assert.equal(haul.exchange(null),null);
 }
 const c=createCompactHaul(w),at={x:12,z:20,yaw:0},to={x:30,z:20,yaw:0};assert(c.place(at));
 const a=c.exchange({pose:to,trailer:parkedTrailerBehind(to),attached:true,cargo:9,crop:'corn'});
 assert.equal(a.cargo,0);assert.equal(c.cargo,9);assert.equal(c.crop,'corn');assert(c.attached);
 const b=c.exchange(a);assert.equal(b.cargo,9);assert.equal(c.pose.x,12);assert(c.attached);assert.equal(c.exchange({pose:to}),null);
});
test('implementos compactos: peças móveis próprias e encostados no chão, sem o tapete antigo',()=>{
 for(const id of ['plow','seed']){
  const m=buildCompactImplement(id);m.group.updateMatrixWorld(true);
  const box=new T.Box3().setFromObject(m.group),size=box.getSize(new T.Vector3());
  assert(Math.abs(box.min.y)<.03,id+' '+box.min.y);assert(size.x<1.1&&size.z<1.2&&size.y<.8);
  assert(m.rollers.length>=5&&m.rollers.every(w=>w.position.length()>.1),'rodas e discos com eixo próprio');
 }
 const scene=new T.Scene(),models=createFarmImplementModels(scene);
 assert.equal(scene.children.length,1);assert(!scene.getObjectByName('Pátio dos implementos'));assert.deepEqual(Object.keys(models.kit),['plow','seed']);
});
test('pátio: implementos à venda com o engate virado para quem chega de ré',()=>{
 for(const id of IMPLEMENT_IDS){const e=exhibits.find(q=>q[0]===id);assert.equal(e[3],0);assert(IMPLEMENT_SHOP[id].price>0);}
 const rects=exhibits.map(([id,x,z,,w,d])=>({id,l:x-w/2,r:x+w/2,t:z-d/2,b:z+d/2}));
 for(const a of rects)for(const b of rects)if(a.id<b.id&&!/compact|trailer/.test(a.id+b.id))assert(a.r<=b.l||b.r<=a.l||a.b<=b.t||b.b<=a.t,a.id+' sobre '+b.id);
 // Corredor de ré do maior trator até cada implemento, com as outras vagas ocupadas.
 for(const id of IMPLEMENT_IDS){const e=exhibits.find(q=>q[0]===id);
  for(let z=e[2]+.8;z<16;z+=.2)for(const x of [-1.15,0,1.15])assert(!bays.some(([k,a,b,,w,d])=>k!=='compact'&&k!=='trailer'&&Math.abs(e[1]+x-a)<w/2&&Math.abs(z-b)<d/2),id);}
});
