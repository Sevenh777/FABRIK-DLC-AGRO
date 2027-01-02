import * as T from 'three';
import {sawContact} from '../meca-saw-001.js';
import {createFineEarth,FINE_PARCEL} from '../fine-earth-001.js';
import assert from 'node:assert/strict';
import {readFileSync,writeFileSync,unlinkSync} from 'node:fs';
const dir=new URL('../',import.meta.url);
const file=n=>new URL(n,dir);
const src=readFileSync(file('agro.js'),'utf8');
const map=JSON.parse(readFileSync(file('mapa-fabrik.json'),'utf8'));
const els=new Map(),storage=new Map();let reloads=0,failActiveWrite=false;
const noop=()=>{};
const brush=new Proxy({createLinearGradient:()=>({addColorStop:noop}),createRadialGradient:()=>({addColorStop:noop}),getImageData:()=>({data:new Uint8Array(4)}),measureText:t=>({width:t.length*12})},{get:(t,key)=>t[key]??noop});
const doc={hidden:false,addEventListener:noop,removeEventListener:noop,getElementById:id=>els.get(id),createElement:tag=>element(tag),getRootNode:()=>doc};
function element(tag){return {tag,dataset:{},style:{setProperty:noop},hidden:false,open:false,clientWidth:390,clientHeight:720,width:390,height:720,listeners:{},captureListeners:{},
 classList:{add:noop,remove:noop,toggle:noop,contains:()=>false},getContext:()=>brush,getRootNode:()=>doc,focus:noop,setAttribute:noop,
 setPointerCapture:noop,hasPointerCapture:()=>false,releasePointerCapture:noop,children:[],append(...children){for(const child of children)child.parentNode=this;this.children.push(...children);},prepend(...children){for(const child of children)child.parentNode=this;this.children.unshift(...children);},before(...children){const p=this.parentNode;if(p){for(const child of children)child.parentNode=p;p.children.splice(p.children.indexOf(this),0,...children);}},after(...children){const p=this.parentNode;if(p){for(const child of children)child.parentNode=p;p.children.splice(p.children.indexOf(this)+1,0,...children);}},
 querySelector(){return element("span");},replaceChildren(...children){this.children=[];this.append(...children);}, addEventListener(n,fn,opt){(this.listeners[n]??=[]).push(fn);if(opt?.capture)(this.captureListeners[n]??=[]).push(fn);},removeEventListener:noop,
 getBoundingClientRect:()=>({left:0,top:0,right:390,bottom:720,width:390,height:720}),showModal(){this.open=true;},close(){this.open=false;}};}
const html=readFileSync(file('index.html'),'utf8');
for(const [,id] of html.matchAll(/id="([^"]+)"/g))els.set(id,element(id));
for(const id of ['coopMode','campaignMode','coopInvite','coopLobby'])assert(!els.has(id),'controle legado presente: '+id);
doc.body=element('body');doc.documentElement=element('html');doc.defaultView=globalThis;
Object.assign(globalThis,{Path2D:class{},document:doc,window:globalThis,innerWidth:390,innerHeight:720,devicePixelRatio:1,addEventListener:noop,requestAnimationFrame:()=>1,cancelAnimationFrame:noop,localStorage:{getItem:k=>storage.get(k)??null,removeItem:k=>storage.delete(k),setItem:(k,v)=>{if(failActiveWrite)throw Error('QuotaExceededError');storage.set(k,v);}},
 fetch:async()=>({ok:true,json:async()=>map}),location:{search:'',reload:()=>reloads++},matchMedia:()=>({matches:false,addEventListener:noop})});
class Renderer{domElement=element('canvas');count=0;ratio=1;setSize(){}setPixelRatio(n){this.ratio=n;}render(){this.count++;}}
globalThis.gameThree={...T,WebGLRenderer:Renderer};
const transformed=src.replace("import * as T from 'three';","const T=globalThis.gameThree;")
 .replace("boot().catch(e=>{console.error(e);uiText(hint,'Não foi possível abrir o FABRIK Agro. '+e.message);});","await boot();")
 // Tempo firme: chuva sorteada regaria a lavoura e mudaria a colheita esperada.
 .replace('createWeather(saveLocked?null:saveData?.weather)','createWeather(saveLocked?null:saveData?.weather,()=>0)');
assert(transformed.includes(',()=>0)'));

const entry=file('.career-entry-'+process.pid+'.mjs');
writeFileSync(entry,transformed+'\nexport {grime,washing,startWash,closeWash,tickGrime,serviceBook,startService,shed,usedList,sellUsed,upkeep,currentBill,tickUpkeep,farmBills,board,boardView,orderView,boardCards,syncOrderCard,marketView,syncAux,beginLogisticsBuild,saveLocked,keys,engineRunning,toggleAux,swapAuxTool,buySprinkler,commitLogistics,endLogisticsBuild,logisticsTap,removeLogistics,moveAux,handJob,toggleHand,handSwing,tickSwing,campaignHand,lands,landsVisual,openLands,preview,logistics,logisticsFree,buildType,gameMode,AGRO_SAVE_KEY,world,farm,starterId,campSites,campArrival,finishArrival,campHome,campKit,campHomeVisual,openHouseMural,campaignWalkStatus,careerAction,campaignMarket,campaignShop,campaignGuide,campaignCropMenu,campaignPoint,campWalker,walk,inspectAhead,earth,verts,sandboxTrees,demolition,irrigation,riverTrial,campAux,campaign,coopState,save,startAux,startTractor,tractor,tractorDrive,gradeTractor,renderer,camera,orbit,tractorCam,applyTractorCamera,viewAt,scene,excavatorClear,batGround,heavyGround,env,backhoeClear,backhoeSupport,backhoeTerrainPassable,mecaClear,mecaSurface,moveParkedVehicle,gripFree,releaseGripYaw,canWalk,fleetTargets,holiday,holidayVisual,holidayBadge,snowView,snowActive,startWalk,mapTap,campaignField,campaignFields,compactHaul,compactDrive,walkingVehicles,pedestrianClear,moveWalk,mode,recoveryClear,perfMode,perfGate,showPerformance,settings};\nexport function frames(n){let t=last;for(let i=0;i<n;i++){t+=1000/60;loop(t);}}');

try {
 storage.set('fabrik.agro.lab.save.v1.sandbox','sandbox-before');storage.set('fabrik.agro.lab.save.v1.campaign','old-before');
 location.search='';
 const g=await import(entry.href);
 assert.equal(g.gameMode,'campanha');assert.equal(g.AGRO_SAVE_KEY,'fabrik.agro.lab.save.v1.career');
 assert.equal(g.campAux.meca,undefined,'MECA não existe na Carreira');assert(!g.campAux.bucketwheel,'GOLIATH exclusivo do Sandbox');assert(!g.campAux.mineHauler,'MAMMOTH exclusivo do Sandbox');
 const modeBefore=g.mode;await g.startAux('meca');assert.equal(g.mode,modeBefore,'acesso direto ao MECA recusado na Carreira');
 g.save();const isolated=JSON.parse(storage.get(g.AGRO_SAVE_KEY));assert(!('vortexCleared'in isolated)&&!('fleetDamage'in isolated)&&!isolated.fleetPos.meca);assert.equal(storage.get('fabrik.agro.lab.save.v1.sandbox'),'sandbox-before');
 assert.equal(g.campaign.state().cash,0);assert.equal(g.campaign.state().tractor,false);
 assert.deepEqual(g.campaign.state().fleet,{});
 assert(g.campHome);assert.equal(g.campArrival,'cinematic');
 assert(g.campSites.market&&g.campSites.shop&&g.campSites.mill);
 assert(Math.hypot(g.campSites.market.x-g.campSites.shop.x,g.campSites.market.z-g.campSites.shop.z)>5);
 assert.equal(els.get('labVersion').textContent,'LAB 0.1.227 · CARREIRA');
  assert.equal(g.world.publicRoads.sites.length,0);
  assert(g.world.publicRoads.buildings.every(v=>v===0)&&g.world.grid.every(v=>v===null));
  assert(!g.scene.getObjectByName('ferrum_inc')&&!g.scene.getObjectByName('timber'));
  assert(g.scene.getObjectByName('village_roads').children.every(m=>m.userData.terrain));
  assert(![...(g.demolition?.objects.keys()??[])].some(id=>id.startsWith('empresa:')));

 g.finishArrival();g.frames(4);
 assert.equal(g.campArrival,'house');
 console.log('Carreira: abertura, casa, três estabelecimentos, R$0 e frota vazia');
 const move=q=>Object.assign(g.walk,{x:q.x,z:q.z});
 const find=(root,rx)=>root.children.flatMap(c=>[c,...desc(c)]).find(c=>c.tag==='button'&&rx.test(c.textContent??''));
 function desc(node){return node.children.flatMap(c=>[c,...desc(c)]);}
 const click=rx=>{const b=find(els.get('panelBody'),rx);assert(b&&!b.disabled,'botão habilitado: '+rx);b.onclick();};
 const {localPoint}=await import('../campaign-arrival-001.js');
 els.get('quickMenu').onclick();assert(els.get('farmLinks').hidden,'gestão só depois da cabana');els.get('quickMenu').onclick();
 assert.equal(els.get('careerGuide').hidden,false);
 assert.match(els.get('careerStep').textContent,/Entre na cabana/);
 assert(els.get('careerAction').hidden);
 move(localPoint(g.campHome,.10,-.68));g.campaignWalkStatus();
 assert.equal(els.get('careerAction').textContent,'Pegar ferramentas');assert(!els.get('careerAction').hidden);
 els.get('careerAction').onclick();assert(g.campKit.tools);assert.equal(g.campArrival,'house');
 assert.equal(g.campHomeVisual.getObjectByName('Ferramentas no suporte').visible,false);
 move(localPoint(g.campHome,.54,.78));g.campaignWalkStatus();
 assert.equal(els.get('careerAction').textContent,'Abrir baú e pegar sementes');els.get('careerAction').onclick();
 assert(g.campKit.seeds);assert(g.campHomeVisual.getObjectByName('Tampa articulada').rotation.x< -1);
 assert.equal(g.campHomeVisual.getObjectByName('Sementes de trigo').visible,false);
 assert.equal(g.campArrival,'farm');
 g.campaignWalkStatus();assert.match(els.get('operationTitle').textContent,/Saia da cabana/,'o marcador leva à porta, não através da parede');
 {
  const m=g.marketView, {x,z}=m.root.position;
  assert(Math.hypot(x-g.campHome.x,z-g.campHome.z)>147);
  const {haulRoadGuide,canHaulAt}=await import('../truck-haul-001.js');
  const path=haulRoadGuide(g.world,g.campSites.mill,g.campSites.market);
  const junction=path.findIndex(q=>q.x===38&&q.z===33);
  assert(junction>0&&path.length>140,'rede contínua desde a moenda');
  assert.deepEqual(path.slice(junction,junction+4),[38,37,36,35].map(x=>({x,z:33})));
  assert(!g.world.publicRoads.mask[g.world.idx(38,29)],'sem sobra do antigo ramal');
  const road=g.scene.getObjectByName('village_roads');
  assert(road.children.some(m=>m.userData.terrain&&m.geometry.boundingSphere.center.x<24&&m.geometry.boundingSphere.center.z<24));
  assert(!g.scene.getObjectByName('Estrada da cooperativa'));
  const surfaces=road.children.filter(m=>m.userData.terrain);
  const ray=new T.Raycaster(new T.Vector3(),new T.Vector3(0,-1,0));
  for(let u=34;u<40;u+=.25){
   ray.ray.origin.set(u,1,33);
   assert(ray.intersectObjects(surfaces,false).length,'piso contínuo na junção '+u);
  }
  for(const q of path.slice(junction)){
   assert(g.world.publicRoads.mask[g.world.idx(q.x,q.z)],JSON.stringify(q));
   assert(g.pedestrianClear(q.x,q.z),'livre para caminhar');
   assert(canHaulAt(g.world,q.x,q.z,0)&&canHaulAt(g.world,q.x,q.z,Math.PI/2),'caminhão '+JSON.stringify(q));
  }
  Object.assign(g.walk,{x,z:z+1.68,yaw:0,pitch:0});
  for(let i=0;i<38;i++)g.moveWalk(1/30,new Set(['up']));
  assert(g.walk.z<z-1.85&&g.walk.z>z-2.25,'entra até o balcão');
  assert(!g.canWalk(x+2,z)&&!g.canWalk(x,z-2.67));
  assert(g.canWalk(x+1.02,z-1.44)&&g.canWalk(x-2.79,z-1.44));
  assert(!g.farm.check({x:Math.round(x),z:Math.round(z-2),width:1,depth:1}).ok);
  g.inspectAhead();assert.equal(els.get('panelTitle').textContent,'Mercado Agrícola');els.get('close').onclick();
  for(let i=0;i<36;i++)g.moveWalk(1/30,new Set(['down']));
  assert(g.walk.z>z+1.4,'retorna ao pátio');
 }
 const p=g.farm.get(g.starterId);
 move({x:p.x-1,z:p.z});g.campaignWalkStatus();assert.match(els.get('operationTitle').textContent,/Prepare a terra/);
 for(let n=0;n<2;n++){
  for(const task of ['plow','seed','harvest']){
   if(task==='harvest')for(let i=0;i<900;i++)g.world.advance();
   for(let z=p.z;z<p.z+p.depth;z++)for(let x=p.x;x<p.x+p.width;x++)assert.equal(g.farm.work(p.id,task,x,z,0,1,{hand:true}).changed,1);
  }
  assert(!g.scene.getObjectByName('Ponto de carga'),'sem caminhão, nada no lugar da antiga moenda');
  move(g.campSites.market);g.campaignMarket();click(/Vender trigo/);
  // O tutorial acaba na primeira venda; sem aceitar a encomenda, o guia segue para a próxima safra.
  if(!n)assert.match(els.get('panelBody').children.map(c=>c.textContent).join(' '),/Tutorial completo/);
  els.get('panel').close();
  if(!n){assert.equal(g.campaign.state().order,'available');move({x:p.x-1,z:p.z});g.campaignWalkStatus();g.frames(4);
   assert.match(els.get('operationTitle').textContent,/^Prepare a terra/);assert.equal(els.get('careerLabel').textContent,'RUMO AO TRATOR · R$ 192 DE R$ 320');}
  move(g.campSites.market);
 }
 assert.equal(g.campaign.state().cash,384);
 // As sementes do baú deram para duas safras; a próxima é comprada no balcão.
 assert.equal(g.campaign.seedStock('wheat'),0);
 assert.equal(g.farm.work(p.id,'plow',p.x,p.z,0,1,{hand:true}).changed,1);
 g.campaignMarket();click(/^Comprar sementes$/);assert.equal(els.get('panelTitle').textContent,'Comprar sementes');
 click(/^1 saco de trigo · R\$ 12$/);assert.equal(g.campaign.state().cash,372);assert.equal(g.campaign.seedStock('wheat'),24);
 assert.equal(JSON.parse(storage.get(entry.careerKey??[...storage.keys()].find(k=>/career$/.test(k)))).campaign.seeds.wheat,24);
 g.campaign.receiveBonus(12);
 {
  const v=g.verts,{x,z,end}=v.site;
  assert.deepEqual([x,z,end],[75,126,156]);assert.deepEqual(g.campSites.shop,v.shop);
  assert(!g.scene.getObjectByName('Garagem FABRIK AGRO'));
  for(let j=z+24;j<=end+1;j++)assert(g.world.publicRoads.spine.includes(g.world.idx(x-3,j)));
  for(let j=z+5;j<end;j+=.125)assert(g.pedestrianClear(x-3,j),'acesso ao balcão em '+j);
  assert(!g.logisticsFree(g.world.idx(x-3,z+12)));
  assert(!g.farm.check({x:x-3,z:z+12,width:1,depth:1}).ok);
  for(const [name,dx] of [['Arado',4.65],['Semeadeira',7.05],['Adubadora líquida',1.6]]){
   move({x:x+dx,z:z+10.3});g.inspectAhead();assert.equal(els.get('panelTitle').textContent,name);
   els.get('panel').close();
  }
  assert.equal(g.campaign.state().cash,384);assert(!g.compactHaul.pose);
  move({x:x-3,z:z+5.1});g.inspectAhead();assert.equal(els.get('panelTitle').textContent,'Concessionária Verts');
  els.get('close').onclick();assert(els.get('vertsOffer').hidden,'longe dos veículos não há oferta');
  // Só o trator pequeno pode ser o primeiro; o preço aparece sozinho ao chegar perto.
  move({x:x-10.4,z:z+13.3});g.frames(3);assert(!els.get('vertsOffer').hidden);assert.match(els.get('vertsWhy').textContent,/trator pequeno primeiro/);assert(els.get('vertsBuy').hidden);
  move({x:x+2.1,z:z+20});g.frames(3);assert(!els.get('vertsOffer').hidden);assert.match(els.get('vertsName').textContent,/Trator pequeno/);assert.equal(els.get('vertsPrice').textContent,'R$ 320');
  els.get('vertsSkip').onclick();g.frames(3);assert(els.get('vertsOffer').hidden,'Agora não fecha o cartão');assert(!g.campaign.state().tractor);
  move({x:x-3,z:z+20});g.frames(3);move({x:x+2.1,z:z+20});g.frames(3);assert(!els.get('vertsOffer').hidden,'volta ao chegar de novo');
  els.get('vertsBuy').onclick();assert(g.campaign.state().tractor);g.frames(3);assert(els.get('vertsOffer').hidden);
  assert(Math.hypot(g.compactHaul.pose.x-x-1,g.compactHaul.pose.z-z-20)<.02&&g.compactHaul.attached,'é o próprio trator exposto, com a carretinha');
  assert(v.sold.has('compact')&&v.sold.has('trailer'));
  assert.equal(g.campaign.state().cash,64);
  move(v.shop);
 }
 // Povoado antigo: leitura de perto, sem aviso, e parede sólida a pé e de trator.
 els.get('panel').close();
 const site=g.scene.getObjectByName('povoado_antigo').position;for(const name of ['ether_project_office_ruins','eter_sign','eter_lab_entrance'])assert(!g.scene.getObjectByName(name),name);assert(!g.world.protectedCells.has(g.world.idx(89,89)),'terreno da placa liberado');
 assert(g.pedestrianClear(95,103)&&g.pedestrianClear(93,103),'sem parede invisível onde ficava a placa');
 assert.deepEqual([g.campSites.market.x,g.campSites.market.z,Math.round(g.campHome.x),Math.round(g.campHome.z)],[4,12,109,112],'mercado afastado, cabana preservada');
 const back={x:g.walk.x,z:g.walk.z};
 move({x:site.x+1.4,z:site.z-6});g.frames(4);assert(els.get('readNote').hidden);
 move({x:site.x+3.5,z:site.z-11.4});g.frames(4);assert(!els.get('readNote').hidden);els.get('readNote').onclick();
 assert.equal(els.get('panelBody').children[0].textContent,'Não responda ao chamado da mata depois do anoitecer.');assert(els.get('readNote').hidden);
 els.get('panel').close();move({x:site.x-9.2,z:site.z+7.2});g.inspectAhead();assert.equal(els.get('panelBody').children[0].textContent,'MORAES');els.get('panel').close();
 assert(g.pedestrianClear(site.x-4.6,site.z+6)&&!g.pedestrianClear(site.x-6.6,site.z+7),'capela aberta, com paredes sólidas');
 assert(g.world.scenerySolid(site.x-6.6,site.z+7)&&!g.world.scenerySolid(site.x+.3,site.z-2));
 move(back);g.frames(2);
 {
  // Bicicleta velha: encostada na cabana desde o início, sem compra e sem partida.
  const bike=g.walkingVehicles().find(v=>v.id==='bicycle');assert(bike?.boardable,'bicicleta na Carreira desde o início');
  assert(Math.hypot(bike.pose.x-g.campHome.x,bike.pose.z-g.campHome.z)<5,'ao lado da cabana');assert(!g.campaign.owns('bicycle'));
  const {findVehicleExit}=await import('../vehicle-exit-001.js');const side=findVehicleExit('bicycle',bike.pose,g.pedestrianClear);assert(side);
  const money=JSON.stringify(g.campaign.snapshot?.()??null);
  move(side);g.frames(8);assert.equal(els.get('boardVehicle').hidden,false);els.get('boardVehicle').onclick();assert.equal(g.mode,'bicycle');
  assert(els.get('engineStart').hidden,'bicicleta não tem botão Ligar');
  const b=g.campAux.bicycle,from={x:b.pose.x,z:b.pose.z};for(let i=0;i<20;i++)g.moveAux(1/30,new Set(['up']));
  assert(Math.hypot(b.pose.x-from.x,b.pose.z-from.z)>.3,'pedala direto');assert.equal(JSON.stringify(g.campaign.snapshot?.()??null),money,'não custa nada');
  els.get('boardVehicle').onclick();assert.equal(g.mode,'bicycle','andando, não desce');
  for(let i=0;i<90;i++)g.moveAux(1/30,new Set());els.get('boardVehicle').onclick();assert.equal(g.mode,'walk');
 }
 {
  // Trator velho: já espera ao lado da cabana, sem compra, e funciona.
  const old=g.walkingVehicles().find(v=>v.id==='old');assert(old?.boardable,'trator velho na Carreira desde o início');
  assert(Math.hypot(old.pose.x-g.campHome.x,old.pose.z-g.campHome.z)<9,'ao lado da cabana');assert(!g.campaign.owns('old'));
  const {findVehicleExit}=await import('../vehicle-exit-001.js');const side=findVehicleExit('old',old.pose,g.pedestrianClear);assert(side);
  move(side);g.frames(8);assert.equal(els.get('boardVehicle').hidden,false);els.get('boardVehicle').onclick();assert.equal(g.mode,'old');
  const t=g.campAux.old,from={x:t.pose.x,z:t.pose.z};assert(!t.engine&&!els.get('engineStart').hidden,'entra com o motor desligado');
  for(let i=0;i<20;i++)g.moveAux(1/30,new Set(['up']));assert(Math.hypot(t.pose.x-from.x,t.pose.z-from.z)<1e-6,'sem partida, não anda');
  const chance=Math.random;Math.random=()=>.9;els.get('engineStart').onclick();Math.random=chance;assert(t.engine&&t.crank>0);
  for(let i=0;i<30;i++)g.moveAux(1/30,new Set(['up']));assert(Math.hypot(t.pose.x-from.x,t.pose.z-from.z)<1e-6,'espera a partida');for(let i=0;i<10;i++)g.moveAux(1/30,new Set());
  for(let i=0;i<45;i++)g.moveAux(1/30,new Set(['up']));
  assert(Math.hypot(t.pose.x-from.x,t.pose.z-from.z)>.15,'anda');assert(t.visual.state.engine&&t.visual.smoke.active()>0&&t.visual.state.shake>.3,'motor ligado, fumaça e vibração');
  t.stallIn=.01;g.moveAux(1/30,new Set(['up']));assert(!t.engine);assert.match(els.get('vehicleQuickNotice').textContent,/motor morreu/);
  Math.random=()=>.1;els.get('engineStart').onclick();for(let i=0;i<40;i++)g.moveAux(1/30,new Set());assert(!t.engine);assert.match(els.get('vehicleQuickNotice').textContent,/Não pegou/);
  els.get('engineStart').onclick();Math.random=chance;for(let i=0;i<40;i++)g.moveAux(1/30,new Set());assert(t.engine,'religa e não falha duas vezes seguidas');
  g.toggleAux();assert(t.down);assert.match(els.get('operationInfo').textContent,/Levante o engate/);g.toggleAux();
  // Arado velho: estacionado atrás do trator; ré com os pinos alinhados engata.
  assert(t.fab&&t.fab.items.map(i=>i.id).join()==='oldPlow,oldSeed,oldHarvest'&&t.fab.items.every(i=>i.parked),'arado, plantadora e colheitadeira velhos estacionados');assert(!t.tool);
  for(let i=0;i<40;i++)g.moveAux(1/30,new Set());
  for(let i=0;i<400&&!t.tool;i++)g.moveAux(1/30,new Set(t.fab.busy?[]:['down']));
  for(let i=0;i<90&&t.fab.busy;i++)g.moveAux(1/30,new Set());
  assert.equal(t.tool,'oldPlow','engatou o arado velho');assert.equal(t.fab.work,'plow');
  g.syncAux();assert.equal(els.get('implement').textContent,'Baixar arado velho');assert.equal(els.get('fabHitch').textContent,'Soltar arado velho');
  g.swapAuxTool();assert.equal(t.lights,1);assert.equal(els.get('auxTool').textContent,'Faróis ligados');
  for(let i=0;i<60;i++)g.moveAux(1/30,new Set());assert(Math.abs(t.pose.speed)<.05,'freia sozinho');
  const parked={x:t.pose.x,z:t.pose.z};els.get('boardVehicle').onclick();assert.equal(g.mode,'walk');g.frames(420);
  assert.equal(t.visual.smoke.active(),0,'fumaça some depois de desligar');
  g.save();const kept=JSON.parse(storage.get(g.AGRO_SAVE_KEY)).fleetPos.old;assert(Math.hypot(kept.x-parked.x,kept.z-parked.z)<1e-6,'posição salva');
  move(back);g.frames(2);
 }
 // Real proximity button and collision at the purchased tractor's outline.
 els.get('panel').close();
 const v=g.walkingVehicles().find(v=>v.id==='compact'&&v.boardable);assert(v,'trator comprado está presente');
 const {findVehicleExit,vehicleCovers}=await import('../vehicle-exit-001.js');
 const near=findVehicleExit('compact',v.pose,g.pedestrianClear);assert(near);
 move(near);g.frames(8);assert.equal(els.get('boardVehicle').hidden,false);
 assert(!g.pedestrianClear(v.pose.x,v.pose.z));
 const yaw=Math.atan2(v.pose.x-near.x,-(v.pose.z-near.z));g.walk.yaw=yaw;
 for(let i=0;i<25;i++)g.moveWalk(.05,new Set(['up']));
 assert(!vehicleCovers('compact',v.pose,g.walk.x,g.walk.z,.17));assert(Math.hypot(g.walk.x-near.x,g.walk.z-near.z)>.05,'caminhada aproximou do veículo antes de bloquear');
 move(near);g.frames(8);els.get('boardVehicle').onclick();assert.equal(g.mode,'compact');
 {
  // Partida: entra desligado; acelerar não move até tocar em Ligar.
  assert.equal(els.get('operate').dataset.engine,'off');assert(!els.get('engineStart').hidden);assert.equal(els.get('engineLabel').textContent,'Ligar');
  const at={x:g.compactHaul.pose.x,z:g.compactHaul.pose.z};g.keys.set('ArrowUp','up');g.frames(30);
  assert(Math.hypot(g.compactHaul.pose.x-at.x,g.compactHaul.pose.z-at.z)<1e-6,'parado com o motor desligado');
  g.keys.clear();els.get('engineStart').onclick();assert.equal(els.get('engineLabel').textContent,'Ligando');g.frames(60);
  assert(g.engineRunning()&&els.get('operate').dataset.engine==='on');assert.equal(els.get('engineLabel').textContent,'Desligar');
  els.get('engineStart').onclick();assert(!g.engineRunning());els.get('engineStart').onclick();g.frames(60);assert(g.engineRunning(),'o novo pega sempre');
 }assert(!els.get('boardVehicle').hidden);assert.equal(els.get('boardVehicleLabel').textContent,'Sair');
 g.frames(4);assert.match(els.get('careerStep').textContent,/1\/4 · Solte a carretinha/);assert.equal(els.get('careerAction').textContent,'Desengatar carretinha');
 assert(!doc.body.dataset.menuOpen);assert(g.compactHaul.attached);assert(!els.get('quickDetach').hidden);
 const trailerBefore={...g.compactHaul.trailer},cargoBefore=g.compactHaul.cargo;
 g.compactDrive.pose.speed=.8;els.get('quickDetach').onclick();assert(g.compactHaul.attached);assert(!els.get('vehicleQuickNotice').hidden);
 els.get('boardVehicle').onclick();assert.equal(g.mode,'compact','não sai em movimento');
 g.compactDrive.pose.speed=0;g.frames(4);els.get('quickDetach').onclick();assert(!g.compactHaul.attached);
 assert(els.get('quickDetach').hidden);g.frames(4);assert.match(els.get('careerStep').textContent,/2\/4 · Engate o arado/);assert(els.get('careerAction').hidden);assert.deepEqual(g.compactHaul.trailer,trailerBefore);assert.equal(g.compactHaul.cargo,cargoBefore);
 els.get('compactHitch').onclick();assert(g.compactHaul.attached,'engate antigo continua funcional');
 els.get('boardVehicle').onclick();assert.equal(g.mode,'walk');assert(!els.get('boardVehicle').hidden);assert.equal(els.get('boardVehicleLabel').textContent,'Entrar');assert(g.pedestrianClear(g.walk.x,g.walk.z));
 console.log('Porta entra e sai, movimento impede a saída, carretinha desengatada pelo atalho sem perder posição/carga e reengatada; desembarque seguro.');
 // Gestão a pé: estoque, veículos e comércio abrem sem interromper a caminhada.
 els.get('quickMenu').onclick();assert(!els.get('farmLinks').hidden);
 for(const [id,title] of [['linkFields','Meus campos'],['linkStock','Estoque'],['linkFleet','Veículos'],['linkTrade','Comércio']]){
  els.get(id).onclick();assert.equal(els.get('panelTitle').textContent,title);assert.equal(g.mode,'walk');els.get('close').onclick();
 }
 els.get('exit').onclick();assert.equal(g.mode,'map');
 // Localizar um lugar: o aviso aparece com o menu fechado e leva à caminhada.
 els.get('companies').onclick();click(/Mercado Agrícola/);
 assert(!doc.body.dataset.menuOpen&&!els.get('mapNotice').hidden);assert.match(els.get('mapNoticeText').textContent,/destino/);
 els.get('mapNoticeAction').onclick();assert.equal(g.mode,'walk');assert(els.get('mapNotice').hidden);els.get('exit').onclick();
 els.get('save').onclick();assert.match(els.get('mapNoticeText').textContent,/salva/);assert(els.get('mapNoticeAction').hidden);
 g.frames(500);assert(els.get('mapNotice').hidden,'aviso some sozinho');
 els.get('quickMenu').onclick();
 assert.equal(els.get('menuCash').textContent,'R$ 64');assert.equal(els.get('menuFields').textContent,'1');
 assert(els.get('orderInfo').textContent);
 els.get('quickMenu').onclick();els.get('walk').onclick();assert.equal(g.mode,'walk');
 g.campaignCropMenu();click(/Milho/);assert.equal(g.farm.get(p.id).crop,'corn');
 // Mural: pedidos chegam com o trator, são aceitos no próprio mural e entregues aos poucos, sem mexer no preço do balcão.
 {
  const b=g.campSites.board;assert(b&&g.boardView,'mural ao lado do mercado');assert(Math.hypot(b.x-g.campSites.market.x,b.z-g.campSites.market.z)<9);
  g.frames(60);assert(g.board,'pedidos liberados com o trator');
  els.get('panel').close();Object.assign(g.walk,g.boardView.front);g.frames(3);assert(!els.get('readNote').hidden);els.get('readNote').onclick();assert(g.orderView);assert(!els.get('orderCard').hidden);
  const c=g.board.cards().find(c=>c?.item==='flour');while(!(g.boardCards()[g.orderView.at]?.n===c.n))els.get('orderNext').onclick();
  els.get('orderMain').onclick();assert.equal(g.board.active().length,1);assert(els.get('orderMain').disabled);
  const cash=g.campaign.state().cash,bags=g.campaign.productStock('flour');g.campaign.receiveProduct('flour',c.quantity);g.syncOrderCard();
  els.get('orderMain').onclick();assert.equal(g.campaign.state().cash,cash+c.quantity*c.unit+c.bonus);assert.equal(g.campaign.productStock('flour'),bags);assert.equal(g.board.trust,1);
  g.campaign.spendCash(c.quantity*c.unit+c.bonus);els.get('orderClose').onclick();assert(!g.orderView);assert(els.get('orderCard').hidden);
  g.save();const s=JSON.parse(storage.get(g.AGRO_SAVE_KEY));assert.equal(s.board.trust,1);assert.deepEqual(s.campSites.board,b);assert(s.prices);
 }
 // Contas: começam com o trator, cabem no bolso, descontam sozinhas e vão para o save.
 {
  assert(g.upkeep,'contas abertas com o trator');const {total,rows}=g.currentBill();assert(rows.some(r=>/campos/.test(r.name))&&total<60,String(total));
  const cash=g.campaign.state().cash;g.campaign.receiveBonus(total+200);const before=g.campaign.state().cash;
  for(let i=0;i<3000&&g.upkeep.bills===0;i++)g.tickUpkeep();assert.equal(g.upkeep.bills,1);assert.equal(g.campaign.state().cash,before-total);
  g.campaign.spendCash(200);assert.equal(g.campaign.state().cash,cash);g.farmBills();assert.match(els.get('panelTitle').textContent,/Contas/);els.get('panel').close();
  g.save();assert.equal(JSON.parse(storage.get(g.AGRO_SAVE_KEY)).upkeep.paid,1);
 }
 // Oficina: construída à beira da estrada; vende o que está no pátio, respeita as travas e desmonta o trator velho.
 {
  const shed=g.shed;assert(shed,'oficina no mapa');assert.deepEqual(g.campSites.workshop,shed.site);
  const list=()=>g.usedList(),old=list().find(q=>q.uid==='old');assert(old&&old.scrap);assert(list().find(q=>q.uid==='compact').block||list().filter(q=>q.kind==='compact').length>1);
  assert.equal(g.sellUsed('old','shed'),0,'longe da oficina não vende');
  // Revisão: só no pátio; nada revisado de saída; a conta reconhece a unidade revisada e o save guarda.
  // Sujeira: só entra no save quando existe; lavar só na oficina; rodar na lavoura suja.
  assert.equal(JSON.parse(storage.get(g.AGRO_SAVE_KEY)).grime,undefined);g.grime.set('utv',.6);g.grime.pay('utv');g.save();
  assert.deepEqual(JSON.parse(storage.get(g.AGRO_SAVE_KEY)).grime,{utv:.6});assert.deepEqual(JSON.parse(storage.get(g.AGRO_SAVE_KEY)).washPaid,['utv']);
  {const cash=g.campaign.state().cash;assert.equal(g.startWash('utv'),false,'longe da oficina não lava');assert.equal(g.campaign.state().cash,cash);assert.equal(g.washing,null);}
  g.grime.drop('utv');g.save();assert.equal(JSON.parse(storage.get(g.AGRO_SAVE_KEY)).grime,undefined);assert.equal(JSON.parse(storage.get(g.AGRO_SAVE_KEY)).washPaid,undefined);
  assert.equal(g.startService('utv'),false,'longe da oficina não revisa');assert.equal(g.serviceBook.size,0);
  const before=g.currentBill().total;g.serviceBook.mark('compact');assert(g.currentBill().total<before);g.save();assert.deepEqual(JSON.parse(storage.get(g.AGRO_SAVE_KEY)).serviced,{compact:3});
  g.serviceBook.drop('compact');assert.equal(g.currentBill().total,before);g.save();assert.equal(JSON.parse(storage.get(g.AGRO_SAVE_KEY)).serviced,undefined);
 }
 // Missão antiga já aceita continua valendo; o balcão não oferece novas.
 move(g.campSites.market);g.campaignMarket();assert(!/Aceitar Milho/.test(els.get('panelBody').textContent));
 assert(g.campaign.acceptContract('corn1'));g.campaignMarket();assert.equal(g.campaign.state().contracts.corn1,'active');
 g.save();
 const saved=JSON.parse(storage.get(g.AGRO_SAVE_KEY));assert(saved.campaign.tractor&&saved.campaign.contracts.corn1==='active');
 assert.equal(storage.get('fabrik.agro.lab.save.v1.sandbox'),'sandbox-before');assert.equal(storage.get('fabrik.agro.lab.save.v1.campaign'),'old-before');
 {
  // Save anterior às terras: o campo e a cabana viram do jogador, sem cobrança.
  const raw=storage.get(g.AGRO_SAVE_KEY),old=JSON.parse(raw);assert(old.lands.length);delete old.lands;storage.set(g.AGRO_SAVE_KEY,JSON.stringify(old));
  const legacy=await import(entry.href+'?sem-terras');assert.deepEqual(legacy.lands.snapshot(),JSON.parse(raw).lands);assert(legacy.lands.covers(legacy.farm.get(legacy.starterId)));assert.equal(legacy.campaign.state().cash,old.campaign.cash);
  els.get('exit').onclick();storage.set(g.AGRO_SAVE_KEY,raw);
 }
 location.search='?modo=carreira&v=01227';
 const reload=await import(entry.href+'?reload');assert.equal(reload.mode,'walk','a Carreira volta a pé, com objetivo');reload.frames(8);assert(!els.get('careerGuide').hidden&&els.get('careerStep').textContent);els.get('exit').onclick();
 assert(reload.campaign.state().tractor);assert.equal(reload.campaign.state().cash,64);assert.equal(reload.farm.get(reload.starterId).crop,'corn');
 // Use the real two-corner map interaction to mark a second field.
 const oldSites=JSON.stringify(reload.campSites),oldHome=JSON.stringify(reload.campHome);
 const money=reload.campaign.state().cash,bags=reload.farm.bagged();
 {
  // Terras: começa com um lote, recusa fora dele, compra o vizinho pela tela e guarda no save.
  const g=reload,home=g.lands.snapshot(),here=g.farm.get(g.starterId);assert(home.length>=1&&home.length<=4);assert(g.lands.covers(here));
  const pick=id=>{const q=g.lands.info(id);g.viewAt(q.x+q.width/2,q.z+q.depth/2,20);g.camera.updateMatrixWorld();const v=new T.Vector3(q.x+q.width/2|0,0,q.z+q.depth/2|0).project(g.camera);g.mapTap({clientX:(v.x+1)*195,clientY:(1-v.y)*360});};
  const all=Array.from({length:g.lands.count},(_,i)=>g.lands.info(i)),near=all.find(q=>q.forSale),far=all.find(q=>!q.owned&&!q.forSale);
  assert.equal(els.get('landsMenu').hidden,false);els.get('landsMenu').onclick();assert.equal(els.get('landBar').hidden,false);
  g.frames(1);assert(g.landsVisual.mesh.visible);
  pick(far.id);assert(els.get('landBuy').hidden);assert.match(els.get('landNote').textContent,/lote vizinho/);
  const cash=g.campaign.state().cash;if(cash)g.campaign.spendCash(cash);
  pick(near.id);assert(els.get('landBuy').disabled);assert.match(els.get('landNote').textContent,/Faltam R\$/);els.get('landBuy').onclick();assert(!g.lands.info(near.id).owned);
  g.campaign.receiveBonus(near.price);pick(near.id);assert(!els.get('landBuy').disabled);els.get('landBuy').onclick();els.get('landBuy').onclick();
  assert(g.lands.info(near.id).owned);assert.equal(g.campaign.state().cash,0);
  assert(JSON.parse(storage.get(g.AGRO_SAVE_KEY)).lands.includes(near.id));
  els.get('landClose').onclick();g.frames(1);assert(!g.landsVisual.mesh.visible&&els.get('landBar').hidden);
  // Fora da propriedade não demarca nem constrói.
  let out;for(let z=20;z<170&&!out;z++)for(let x=20;x<170&&!out;x++)if(!g.lands.owns(x,z)&&g.farm.check({x,z,width:2,depth:2}).ok)out={x,z};
  assert(!g.logisticsFree(g.world.idx(out.x,out.z)));
  g.viewAt(out.x,out.z,10);g.camera.updateMatrixWorld();els.get('mark').onclick();
  for(const [x,z] of [[out.x,out.z],[out.x+1,out.z+1]]){const v=new T.Vector3(x,0,z).project(g.camera);g.mapTap({clientX:(v.x+1)*195,clientY:(1-v.y)*360});}
  assert(els.get('confirm').disabled);assert.match(els.get('draftText').textContent,/não é sua/);els.get('confirm').onclick();assert.equal(g.farm.list().length,1);els.get('cancel').onclick();
  if(cash)g.campaign.receiveBonus(cash);
  g.lands.claim({x:0,z:0,width:192,depth:192});
  console.log('Terras: lote inicial, vizinhança, preço, compra única, recusa fora da propriedade e save antigo.');
 }
 let rect;for(let z=85;z<112&&!rect;z++)for(let x=85;x<112&&!rect;x++){
  const r={x,z,width:4,depth:4};if(reload.farm.check(r).ok)rect=r;
 }
 assert(rect,'área livre para novo campo');
 function mark(g,r){
  els.get('panel').close();g.viewAt(r.x+1.5,r.z+1.5,10);g.camera.updateMatrixWorld();els.get('mark').onclick();
  const clickCell=(x,z)=>{const v=new T.Vector3(x,0,z).project(g.camera);g.mapTap({clientX:(v.x+1)*195,clientY:(1-v.y)*360});};
  assert(!els.get('fieldMarkGuide').hidden);clickCell(r.x,r.z);assert.match(els.get('fieldMarkStep').textContent,/2\/2/);assert(g.preview.visible&&g.preview.position.x===r.x&&g.preview.position.z===r.z&&g.preview.scale.x===1,'primeiro canto marcado no terreno');clickCell(r.x+r.width-1,r.z+r.depth-1);
  assert(!els.get('confirm').disabled);assert(!els.get('draft').hidden&&!doc.body.dataset.menuOpen,'confirmar fica fora do menu');els.get('confirm').onclick();
 }
 mark(reload,rect);assert.equal(reload.farm.list().length,2);
 // Com safra plantada, o campo novo não rouba o objetivo; pisar no maduro oferece a troca.
 const newId=reload.starterId;
 {
  const g=reload,q=g.farm.get(newId);
  g.campaign.receiveSeeds(q.crop,100);
  for(const job of ['plow','seed'])for(let z=q.z;z<q.z+q.depth;z++)for(let x=q.x;x<q.x+q.width;x++)g.farm.work(newId,job,x,z,0,1,{hand:true});
  let extra;for(let z=80;z<120&&!extra;z++)for(let x=80;x<120&&!extra;x++){const r={x,z,width:3,depth:3};if(g.farm.check(r).ok&&[0,1,2].every(d=>g.pedestrianClear(x+d,z+d)))extra=r;}
  assert(extra);mark(g,extra);assert.equal(g.starterId,newId,'objetivo continua na safra em andamento');
  const third=g.farm.list().find(f=>f.id!==newId&&f.id!==p.id).id;
  for(let i=0;i<1500;i++)g.world.advance();
  els.get('panel').close();els.get('walk').onclick();
  const at=(x,z)=>{Object.assign(g.walk,{x,z});g.campaignWalkStatus();g.frames(1);};
  at(extra.x+1,extra.z+1);assert.equal(els.get('careerAction').textContent,'Cultivar este campo');els.get('careerAction').onclick();assert.equal(g.starterId,third);
  at(q.x+1,q.z+1);assert.match(els.get('careerStep').textContent,/pronto para colher/);els.get('careerAction').onclick();assert.equal(g.starterId,newId);
  g.frames(2);assert.match(els.get('careerAction').textContent,/^Colher/);
  // Mercado: entrega pronta aparece antes da venda avulsa; o que está zerado some.
  g.campaign.receiveProduct('cornmeal',30);Object.assign(g.walk,{x:g.campSites.market.x+1,z:g.campSites.market.z});g.campaignMarket();
  const names=desc(els.get('panelBody')).filter(c=>c.tag==='button').map(c=>c.textContent);
  assert(names.findIndex(n=>/^Entregar Milho/.test(n))===0&&names.findIndex(n=>/^Vender milho/.test(n))>0,names.join(' | '));
  assert(!names.some(n=>/^Vender .*R\$ 0$/.test(n)));
  assert(g.campaign.takeProduct('cornmeal',30));els.get('panel').close();els.get('exit').onclick();
  g.farm.remove(third);for(let z=q.z;z<q.z+q.depth;z++)for(let x=q.x;x<q.x+q.width;x++)g.farm.work(newId,'harvest',x,z,0,1,{hand:true});
  g.farm.takeBags('corn',g.farm.baggedCrops().corn??0);g.farm.takeBags('wheat',(g.farm.baggedCrops().wheat??0));
 }
 assert.notEqual(newId,p.id);assert.equal(reload.farm.get(newId).width,4);
 const strip=[{x:rect.x-1,z:rect.z},{x:rect.x+4,z:rect.z},{x:rect.x,z:rect.z-1},{x:rect.x,z:rect.z+4}]
  .map(q=>({...q,width:1,depth:1})).find(r=>reload.farm.check(r).ok&&reload.lands.covers(r));
 assert(strip);mark(reload,strip);
 assert.equal(els.get('confirm').textContent,'Ampliar');
 assert.equal(reload.farm.list().length,2);assert.equal(reload.farm.at(strip.x,strip.z).id,newId);
 assert.equal(reload.farm.get(newId).area,17);assert.equal(reload.starterId,newId);
 assert.match(els.get('panelTitle').textContent,/17 células/);
 reload.campaignField(p.id);click(/^Desmarcar campo$/);click(/^Cancelar$/);assert(reload.farm.get(p.id));
 reload.campaignField(p.id);click(/^Desmarcar campo$/);click(/^Desmarcar$/);assert(!reload.farm.get(p.id));assert(!reload.farm.contains(reload.world.idx(p.x,p.z)));
 reload.campaignField(newId);click(/^Desmarcar campo$/);click(/^Desmarcar$/);assert.equal(reload.farm.list().length,0);assert.equal(reload.starterId,0);reload.save();
 const empty=await import(entry.href+'?empty');assert.equal(empty.mode,'walk');els.get('exit').onclick();assert.equal(empty.farm.list().length,0);assert.equal(empty.starterId,0);assert.equal(empty.campaign.state().cash,money);assert.equal(empty.farm.bagged(),bags);assert.equal(JSON.stringify(empty.campSites),oldSites);assert.equal(JSON.stringify(empty.campHome),oldHome);
 mark(empty,rect);assert.equal(empty.farm.list().length,1);assert(empty.starterId>newId);assert.equal(empty.campaign.state().cash,money);
 const planted=empty.farm.get(empty.starterId);
 for(const tool of ['plow','seed'])for(let z=planted.z;z<planted.z+planted.depth;z++)for(let x=planted.x;x<planted.x+planted.width;x++)empty.farm.work(planted.id,tool,x,z,0,1,{hand:true});
 for(let i=0;i<1100;i++)empty.world.advance();assert(empty.farm.work(planted.id,'harvest',planted.x,planted.z,0,1,{single:true,offset:0}).changed);assert(empty.farm.unload(planted.id).ok);
 empty.campaignField(planted.id);click(/^Desmarcar campo$/);assert(!find(els.get('panelBody'),/^Desmarcar$/));assert(empty.farm.get(planted.id).stock>0);
 // Real construction UI, screen projection, all four catalogue types, cargo and save.
 els.get('panel').close();if(empty.mode==='walk')els.get('exit').onclick();assert.equal(empty.mode,'map');
 let area;
 for(let z=6;z<180&&!area;z++)for(let x=6;x<180&&!area;x++){
  if([0,1,2,3,4,5,8,9].every(dx=>empty.logisticsFree(empty.world.idx(x+dx,z)))&&[2,3,4].every(dx=>empty.logisticsFree(empty.world.idx(x+dx,z-1))))area={x,z};
 }
 assert(area,'faixa livre para construir logística');
 const {x,z}=area;
 empty.viewAt(x+4,z,15);empty.camera.updateMatrixWorld();
 const tap=(a,b)=>{const v=new T.Vector3(a,0,b).project(empty.camera);empty.mapTap({clientX:(v.x+1)*195,clientY:(1-v.y)*360});};
 const build=(rx,points)=>{els.get('construction').onclick();click(rx);for(const [a,b] of points)tap(a,b);assert(!els.get('logisticsConfirm').disabled,els.get('logisticsNote').textContent);els.get('logisticsConfirm').onclick();els.get('logisticsCancel').onclick();};
 // Sem dinheiro a obra é recusada; com dinheiro, cobra o preço exato.
 const had=empty.campaign.state().cash;if(had)assert(empty.campaign.spendCash(had));
 els.get('construction').onclick();click(/^Divisor · R\$ 20/);tap(x+2,z);assert(els.get('logisticsConfirm').disabled);assert.match(els.get('logisticsNote').textContent,/Faltam R\$ 20/);
 els.get('logisticsConfirm').onclick();assert.equal(empty.logistics.nodes.size,0);els.get('logisticsCancel').onclick();
 const funds=had+2000;empty.campaign.receiveBonus(funds);
 build(/^Esteira comum/,[[x,z],[x+1,z]]);build(/^Divisor/,[[x+2,z]]);
 build(/^Esteira comum/,[[x+3,z]]);build(/^Esteira comum/,[[x+3,z-1]]);
 build(/^Combinador/,[[x+4,z]]);build(/^Esteira subterrânea/,[[x+5,z],[x+8,z]]);
 build(/^Esteira comum/,[[x+9,z]]);
 assert.equal(empty.logistics.nodes.size,9);
 assert.equal(empty.campaign.state().cash,funds-90,'cinco esteiras, divisor, combinador e um par subterrâneo');
 assert(!empty.farm.check({x,z,width:1,depth:1}).ok);
 const harvested=empty.farm.collect(planted.id);assert(harvested.ok);
 const deliveredCrop=planted.crop,label=({wheat:'Trigo',corn:'Milho',canola:'Canola'})[deliveredCrop],stock=empty.farm.baggedCrops()[deliveredCrop]??0;assert(stock>0);
 tap(x,z);click(new RegExp('^Colocar 1 '+label));els.get('panel').close();assert.equal(empty.farm.baggedCrops()[deliveredCrop],stock-1);
 for(let t=0;t<30;t++)empty.logistics.step();
 assert.equal(empty.logistics.at(empty.world.idx(x+9,z)).item,deliveredCrop);
 empty.save();
 const withCargo=await import(entry.href+'?logistics');els.get('exit').onclick();
 assert.equal(withCargo.logistics.at(withCargo.world.idx(x+9,z)).item,deliveredCrop);
 assert.equal(withCargo.logistics.nodes.size,9);
 withCargo.viewAt(x+4,z,15);withCargo.camera.updateMatrixWorld();
 const v2=new T.Vector3(x+9,0,z).project(withCargo.camera);withCargo.mapTap({clientX:(v2.x+1)*195,clientY:(1-v2.y)*360});click(new RegExp('^Recolher '+label));
 assert.equal(withCargo.farm.baggedCrops()[deliveredCrop],stock);
 click(/^Remover a peça/);assert(!withCargo.logistics.at(withCargo.world.idx(x+9,z)));
 assert(!withCargo.world.agroSolids.has(withCargo.world.idx(x+9,z)));
 console.log('Logística: catálogo, prévia, construção das quatro peças, grão transportado e recuperado após reabrir, remoção libera célula.');
 // Automatic mill and press are placed through the same actual map UI.
 let pad;for(let b=6;b<180&&!pad;b++)for(let a=6;a<180&&!pad;a++)if([0,1,2,3,4].every(d=>withCargo.logisticsFree(withCargo.world.idx(a+d,b)))&&[0,1].every(d=>withCargo.logisticsFree(withCargo.world.idx(a+d,b+2))))pad={x:a,z:b};
 assert(pad);
 withCargo.viewAt(pad.x+2,pad.z+1,12);withCargo.camera.updateMatrixWorld();
 const point=(a,b)=>{const v=new T.Vector3(a,0,b).project(withCargo.camera);withCargo.mapTap({clientX:(v.x+1)*195,clientY:(1-v.y)*360});};
 const construct=(rx,points)=>{els.get('panel').close();els.get('construction').onclick();click(rx);for(const [a,b] of points)point(a,b);assert(!els.get('logisticsConfirm').disabled,els.get('logisticsNote').textContent);els.get('logisticsConfirm').onclick();els.get('logisticsCancel').onclick();};
 construct(/^Esteira comum/,[[pad.x,pad.z]]);
 construct(/^Moenda/,[[pad.x+1,pad.z]]);
 construct(/^Esteira comum/,[[pad.x+3,pad.z],[pad.x+4,pad.z]]);
 construct(/^Prensa/,[[pad.x,pad.z+2]]);
 const item=deliveredCrop==='wheat'?'flour':'cornmeal',itemName=deliveredCrop==='wheat'?'Farinha de trigo':'Fubá';
 if(deliveredCrop==='corn'){point(pad.x+1,pad.z);click(/^Produzir Fubá/);els.get('panel').close();}
 const initialProduct=withCargo.campaign.productStock(item);
 point(pad.x,pad.z);click(new RegExp('^Colocar 1 '+label));els.get('panel').close();
 for(let j=0;j<320;j++)withCargo.frames(1);
 const outputCell=withCargo.world.idx(pad.x+4,pad.z);
 assert.equal(withCargo.logistics.at(outputCell).item,item,'moenda devolveu produto pela esteira');
 withCargo.save();
 const processed=await import(entry.href+'?processed');els.get('exit').onclick();
 assert.equal(processed.logistics.at(outputCell).item,item);
 processed.viewAt(pad.x+2,pad.z+1,12);processed.camera.updateMatrixWorld();
 const v3=new T.Vector3(pad.x+4,0,pad.z).project(processed.camera);processed.mapTap({clientX:(v3.x+1)*195,clientY:(1-v3.y)*360});
 click(new RegExp('^Recolher '+itemName));
 assert.equal(processed.campaign.productStock(item),initialProduct+1);
 assert.equal(processed.logistics.at(outputCell).item,null);
 console.log('Moenda e prensa construídas no jogo; grão real entra pela esteira, farinha sai e persiste, recolhimento soma ao inventário comercial.');
 // Complete batch flow from the new silo through processing to storage.
 const current=processed.farm.get(processed.starterId);
 for(let b=current.z;b<current.z+current.depth;b++)for(let a=current.x;a<current.x+current.width;a++)processed.farm.work(current.id,'harvest',a,b,0,1,{hand:true});
 const grain=processed.farm.baggedCrops()[deliveredCrop]??0;assert(grain>1);
 let siloPad;
 for(let b=6;b<180&&!siloPad;b++)for(let a=6;a<180&&!siloPad;a++)if(Array.from({length:8},(_,d)=>d).every(d=>processed.logisticsFree(processed.world.idx(a+d,b)))&&[0,1].every(d=>processed.logisticsFree(processed.world.idx(a+d,b-1))))siloPad={x:a,z:b};
 assert(siloPad);processed.viewAt(siloPad.x+3.5,siloPad.z,16);processed.camera.updateMatrixWorld();
 const selectAt=(a,b)=>{const v=new T.Vector3(a,0,b).project(processed.camera);processed.mapTap({clientX:(v.x+1)*195,clientY:(1-v.y)*360});};
 const make=(rx,points)=>{els.get('panel').close();els.get('construction').onclick();click(rx);for(const [a,b] of points)selectAt(a,b);assert(!els.get('logisticsConfirm').disabled,els.get('logisticsNote').textContent);els.get('logisticsConfirm').onclick();els.get('logisticsCancel').onclick();};
 const sx=siloPad.x,sz=siloPad.z;
 make(/^Silo agrícola/,[[sx,sz]]);make(/^Esteira comum/,[[sx+2,sz]]);make(/^Moenda/,[[sx+3,sz]]);
 make(/^Esteira comum/,[[sx+5,sz]]);make(/^Depósito logístico/,[[sx+6,sz]]);
 if(deliveredCrop==='corn'){selectAt(sx+3,sz);click(/^Produzir Fubá/);els.get('panel').close();}
 const source=processed.world.idx(sx,sz),dest=processed.world.idx(sx+6,sz);
 selectAt(sx+6,sz);click(/^Pausar saída/);els.get('panel').close();
 selectAt(sx,sz);click(/^Pausar saída/);click(new RegExp('^Guardar '+grain+' '+label));
 assert.equal(processed.logistics.storageInfo(source).total,grain);
 for(let t=0;t<5;t++)processed.logistics.step();assert.equal(processed.logistics.storageInfo(source).total,grain);
 const filter=els.get('panelBody').children.flatMap(c=>[c,...desc(c)]).find(c=>c.tag==='select');assert(filter);
 filter.value=deliveredCrop;filter.onchange();click(/^Ativar saída/);els.get('panel').close();
 for(let t=0;t<300;t++)processed.logistics.step();
 assert.equal(processed.logistics.storageInfo(source).total,0);assert.equal(processed.logistics.storageInfo(dest).stock[item],grain);
 processed.save();
 const storageReopen=await import(entry.href+'?silo-depot');els.get('exit').onclick();assert.equal(storageReopen.logistics.storageInfo(dest).stock[item],grain);
 {
  // Mover e girar pelo painel, sobre vegetação que nasceu na célula vizinha, sem perder o estoque.
  const g=storageReopen,W=g.world,tap=(a,b)=>{g.viewAt(a,b,12);g.camera.updateMatrixWorld();const v=new T.Vector3(a,0,b).project(g.camera);g.mapTap({clientX:(v.x+1)*195,clientY:(1-v.y)*360});};
  let spot;
  for(let b=8;b<180&&!spot;b++)for(let a=8;a<180&&!spot;a++){
   if(![[0,0],[0,1]].every(([u,v])=>g.logisticsFree(W.idx(a+u,b+v))))continue;
   for(const [u,v] of [[-1,0],[-1,1],[1,0],[1,1]]){const q=g.env.groundCoverAt(W.idx(a+u,b+v));if(q?.visible&&Math.abs(q.x-a)<.72){spot={a,b,i:W.idx(a+u,b+v)};break;}}
  }
  assert(spot,'vegetação vizinha encostada na obra');
  const goTo=(from,to,turns)=>{
   els.get('panel').close();tap(...from);click(/^Mover ou girar$/);assert(els.get('logisticsConfirm').disabled,'sem mudança não há o que aplicar');
   for(let k=0;k<turns;k++)els.get('logisticsRotate').onclick();tap(...to);
   assert(!els.get('logisticsConfirm').disabled,els.get('logisticsNote').textContent);els.get('logisticsConfirm').onclick();els.get('logisticsCancel').onclick();
  };
  goTo([sx+6,sz],[spot.a,spot.b],1);
  assert.equal(g.logistics.storageInfo(W.idx(spot.a,spot.b+1)).stock[item],grain);assert(!g.logistics.exists(dest));
  assert(!g.env.groundCoverAt(spot.i).visible,'a planta encostada some sob a estrutura');
  goTo([spot.a,spot.b],[sx+6,sz],3);
  assert(g.env.groundCoverAt(spot.i).visible,'a planta volta quando a estrutura sai');assert.equal(g.logistics.storageInfo(dest).stock[item],grain);
  els.get('construction').onclick();click(/^Mover ou girar estrutura/);tap(sx+6,sz);assert.match(els.get('logisticsKind').textContent,/^Mover · Depósito/);els.get('logisticsCancel').onclick();
  console.log('Mover e girar: depósito leva o estoque, limpa a vegetação encostada e volta ao lugar.');
 }
 storageReopen.viewAt(sx+3.5,sz,16);storageReopen.camera.updateMatrixWorld();
 const v4=new T.Vector3(sx+6,0,sz).project(storageReopen.camera);
 storageReopen.mapTap({clientX:(v4.x+1)*195,clientY:(1-v4.y)*360});
 const beforeWithdrawal=storageReopen.campaign.productStock(item);click(new RegExp('^Retirar '+grain+' '+itemName));
 assert.equal(storageReopen.campaign.productStock(item),beforeWithdrawal+grain);assert.equal(storageReopen.logistics.storageInfo(dest).total,0);
 console.log('Silo recebe lote do inventário, pausa e filtro funcionam; moenda processa toda a carga, depósito recebe pela esteira e preserva estoque ao reabrir.');

 {
  // Save antigo com o arado engatado no médio: a adubadora nova precisa achar vaga sem impedir a abertura.
  const key=storageReopen.AGRO_SAVE_KEY;storageReopen.save();const keep=storage.get(key),j=JSON.parse(keep);
  j.campaign.fleet={...j.campaign.fleet,medium:true};storage.set(key,JSON.stringify(j));
  const first=await import(entry.href+'?medio-novo');first.save();const m=JSON.parse(storage.get(key)).fleetPos.medium;assert(m,'médio salvo');j.fleetPos??={};
  delete j.implements;j.fleetPos.medium={x:m.x,z:m.z,yaw:m.yaw,tool:'plow',down:false};storage.set(key,JSON.stringify(j));
  const t=await import(entry.href+'?engatado');assert.equal(t.campAux.medium.tool,'plow');assert(t.campAux.medium.fab.fertilizer.parked);
  storage.set(key,keep);
 }
 {
  // Guia: a aula do trator não volta depois do campo arado à mão, e tudo termina na colheitadeira.
  const key=storageReopen.AGRO_SAVE_KEY;storageReopen.save();const keep=storage.get(key),j=JSON.parse(keep);
  j.campaign={...j.campaign,cash:600,sold:48,tractor:true,combine:false,fleet:{}};j.tractorTaught=false;delete j.guide;storage.set(key,JSON.stringify(j));
  const t=await import(entry.href+'?guia');if(!t.walk)t.startWalk();
  const title=()=>{t.campaignWalkStatus();t.frames(4);return els.get('operationTitle').textContent;},p=t.farm.get(t.starterId),each=job=>{for(let z=p.z;z<p.z+p.depth;z++)for(let x=p.x;x<p.x+p.width;x++)t.farm.work(p.id,job,x,z,0,1,{hand:true});};
  t.campaign.receiveSeeds(p.crop,500);t.campaign.spendCash(500);Object.assign(t.walk,{x:t.campSites.market.x,z:t.campSites.market.z});
  if(t.farm.stage(p)==='ripe')each('harvest');
  for(const crop of Object.keys(t.farm.baggedCrops()))t.farm.takeBags(crop,t.farm.baggedCrops()[crop]);for(const k of ['flour','cornmeal','oil'])t.campaign.takeProduct(k,t.campaign.productStock(k));
  assert.equal(t.handJob(t.farm,t.farm.get(p.id)),'plow');assert.equal(title(),'Conheça seu trator');
  each('plow');title();t.save();assert.equal(JSON.parse(storage.get(key)).tractorTaught,true,'campo arado à mão encerra a aula');
  each('seed');for(let i=0;i<1500;i++)t.world.advance();each('harvest');for(const crop of Object.keys(t.farm.baggedCrops()))t.farm.takeBags(crop,t.farm.baggedCrops()[crop]);
  assert.match(title(),/^Prepare a terra/,'a aula não recomeça na safra seguinte');
  t.campaign.receiveBonus(540);Object.assign(t.walk,{x:t.campSites.shop.x+1,z:t.campSites.shop.z});t.campaignShop();click(/^Comprar colheitadeira/);
  assert(t.campaign.state().combine);assert.match(els.get('panelBody').children.map(c=>c.textContent).join(' '),/Guia concluído/);els.get('close').onclick();
  assert.equal(JSON.parse(storage.get(key)).guide.done,true);Object.assign(t.walk,{x:t.campSites.shop.x+3.5,z:t.campSites.shop.z+3.5});
  assert.equal(title(),'A pé na fazenda');assert(els.get('careerGuide').hidden,'sem cartão de objetivo depois do fim');
  t.campaignGuide();click(/^Religar o guia$/);assert.equal(JSON.parse(storage.get(key)).guide.done,false);click(/^Encerrar o guia$/);assert.equal(JSON.parse(storage.get(key)).guide.done,true);
  const again=await import(entry.href+'?guia-fim');if(!again.walk)again.startWalk();again.campaignWalkStatus();again.frames(4);assert.equal(JSON.parse(storage.get(key)).guide.done,true);
  storage.set(key,keep);
  console.log('Guia: encomenda opcional, aula do trator sem repetição, fim na colheitadeira, encerrar e religar.');
 }
 {
  // Rega: save sem poço ganha um; regar à mão gasta o regador, enche no poço, volta no save e rende mais.
  storageReopen.save();const key=storageReopen.AGRO_SAVE_KEY,keep=storage.get(key),j=JSON.parse(keep);delete j.campSites.well;delete j.campaign.water;delete j.guide;
  j.campaign={...j.campaign,combine:false,cash:0};j.weather={version:1,kind:'clear',remaining:100};storage.set(key,JSON.stringify(j));
  const w=await import(entry.href+'?rega');const well=w.campSites.well;assert(well,'poço posicionado');
  assert(!w.farm.contains(w.world.idx(well.x,well.z))&&w.world.agroSolids.has(w.world.idx(well.x,well.z)));assert(w.scene.getObjectByName('Poço da fazenda'));
  if(!w.walk)w.startWalk();
  for(const crop of Object.keys(w.farm.baggedCrops()))w.farm.takeBags(crop,w.farm.baggedCrops()[crop]);for(const k of ['flour','cornmeal','oil'])w.campaign.takeProduct(k,w.campaign.productStock(k));
  let p=w.farm.get(w.starterId);w.campaign.receiveSeeds(p.crop,500);
  const each=job=>{for(let z=p.z;z<p.z+p.depth;z++)for(let x=p.x;x<p.x+p.width;x++)w.farm.work(p.id,job,x,z,0,1,{hand:true});};
  if(p.plantedAt!==null){for(let i=0;i<1500;i++)w.world.advance();each('harvest');for(const crop of Object.keys(w.farm.baggedCrops()))w.farm.takeBags(crop,w.farm.baggedCrops()[crop]);}
  each('plow');each('seed');const all=()=>w.farm.get(p.id);assert.equal(w.farm.waterLeft(all()),p.area);
  const walkField=()=>{for(let z=p.z;z<p.z+p.depth;z++)for(let x=p.x;x<p.x+p.width;x++){Object.assign(w.walk,{x,z});w.campaignHand();while(w.handSwing)w.tickSwing(1/30);}};
  Object.assign(w.walk,{x:p.x,z:p.z});w.campaignWalkStatus();assert.match(els.get('handTool').textContent,/Regar com o regador/);
  let fills=0;
  while(w.farm.waterLeft(all())){
   Object.assign(w.walk,{x:p.x,z:p.z});w.campaignWalkStatus();w.toggleHand();while(w.handSwing)w.tickSwing(1/30);walkField();
   if(!w.farm.waterLeft(all()))break;
   assert.equal(w.campaign.waterStock(),0);Object.assign(w.walk,{x:well.x+1.2,z:well.z});w.campaignWalkStatus();
   assert.equal(els.get('operationTitle').textContent,'Encha o regador');assert.equal(els.get('inspectWalk').textContent,'Encher regador');
   w.inspectAhead();assert.equal(w.campaign.waterStock(),24);assert(++fills<200);
  }
  assert.equal(fills,Math.ceil(p.area/24)-1);assert.match(els.get('vehicleQuickNotice').textContent,/Lavoura regada/);
  w.save();const k=JSON.parse(storage.get(key));assert.deepEqual(k.campSites.well,well);assert.equal(k.farm.plots.find(q=>q.id===p.id).watered,'1'.repeat(p.area));
  const again=await import(entry.href+'?rega-volta');assert.equal(again.farm.waterLeft(again.farm.get(p.id)),0);assert.deepEqual(again.campSites.well,well);
  for(let i=0;i<1500;i++)w.world.advance();each('harvest');assert.equal(w.farm.bagged(),Math.floor(p.area*5/4));
  // Aspersor: comprado no mercado, posicionado ao lado do campo, rega sozinho, volta no save e devolve o preço.
  p=w.farm.get(p.id);each('plow');each('seed');w.campaign.receiveBonus(120-w.campaign.state().cash>0?120-w.campaign.state().cash:0);const before=w.campaign.state().cash;
  w.buySprinkler();assert.equal(els.get('logisticsBar').hidden,true,'só se compra no mercado');
  Object.assign(w.walk,{x:w.campSites.market.x,z:w.campSites.market.z+1});w.buySprinkler();assert.equal(w.walk,null);assert.equal(els.get('logisticsKind').textContent,'Aspersor');
  let site=null;for(let z=p.z-2;z<=p.z+p.depth+1&&!site;z++)for(const x of [p.x-1,p.x+p.width,p.x-2,p.x+p.width+1])if(w.logisticsFree(w.world.idx(x,z))){site={x,z};break;}
  assert(site,'lugar livre ao lado do campo');w.logisticsTap(site);assert.match(els.get('logisticsNote').textContent,/Alcança \d+ células/);
  w.commitLogistics();w.endLogisticsBuild();
  assert.equal(w.campaign.state().cash,before-120);const at=w.world.idx(site.x,site.z);assert.equal(w.logistics.at(at).type,'sprinkler');
  const reach=w.farm.sprinklerCover(site.x,site.z),dry=w.farm.waterLeft(all());assert(w.farm.sprinkle().has(at));assert.equal(w.farm.waterLeft(all()),dry-1);
  w.save();const wet=await import(entry.href+'?aspersor');assert.equal(wet.logistics.at(at).type,'sprinkler');
  while(wet.farm.sprinkle().size);assert(wet.farm.waterLeft(wet.farm.get(p.id))>=p.area-reach);
  w.removeLogistics(at);assert.equal(w.campaign.state().cash,before);assert.equal(w.farm.sprinkle().size,0);
  // Dentro do campo, com a cultura crescendo: só o aspersor pode; não vira obstáculo e volta no save.
  p=w.farm.get(p.id);const mid={x:p.x+1,z:p.z+2},mi=w.world.idx(mid.x,mid.z);
  w.beginLogisticsBuild('silo');w.logisticsTap(mid);assert.match(els.get('logisticsNote').textContent,/plantação/);
  w.beginLogisticsBuild('sprinkler');w.logisticsTap(mid);assert.match(els.get('logisticsNote').textContent,/Alcança \d+ células/);w.commitLogistics();w.endLogisticsBuild();
  assert.equal(w.logistics.at(mi).type,'sprinkler');assert(!w.world.agroSolids.has(mi));assert(w.canWalk(mid.x,mid.z),'o fazendeiro passa');
  w.save();const inside=await import(entry.href+'?aspersor-no-campo');assert.equal(inside.saveLocked,false,'o save com aspersor no campo abre');assert.equal(inside.logistics.at(mi).type,'sprinkler');
  while(inside.farm.sprinkle().size);assert.equal(inside.farm.waterLeft(inside.farm.get(p.id)),0);
  for(let i=0;i<1500;i++)w.world.advance();each('harvest');each('plow');each('seed');assert.equal(w.farm.get(p.id).plantedAt!==null,true,'colher, arar e semear com ele no lugar');
  w.removeLogistics(mi);
  storage.set(key,keep);
  console.log('Rega na Carreira: poço em save antigo, regador, reabertura e colheita 25% maior.');
 }
 {
  // Adubo: save que já tinha o médio recebe a cota, gasta por célula, para vazio e compra no balcão.
  storageReopen.save();const key=storageReopen.AGRO_SAVE_KEY,j=JSON.parse(storage.get(key));
  j.campaign={...j.campaign,cash:200,tractor:true,fleet:{...j.campaign.fleet,medium:true}};delete j.campaign.fertilizer;
  storage.set(key,JSON.stringify(j));
  const f=await import(entry.href+'?adubo'),v=f.campAux.medium;assert.equal(f.campaign.fertilizerStock(),48);
  const p=f.farm.list().find(p=>p.plantedAt===null)??f.farm.list()[0];f.campaign.receiveSeeds(p.crop,200);
  for(const job of ['plow','seed'])for(let z=p.z;z<p.z+p.depth;z++)for(let x=p.x;x<p.x+p.width;x++)f.farm.work(p.id,job,x,z,0,1,{hand:true});
  assert.notEqual(f.farm.get(p.id).plantedAt,null);
  f.campaign.takeFertilizer(45);f.save();
  const k=JSON.parse(storage.get(key));assert.equal(k.campaign.fertilizer,3);
  k.fleetPos.medium={...k.fleetPos.medium,x:p.x+(p.width-1)/2,z:p.z+p.depth-1,yaw:0,tool:'fertilizer',down:true,fertilizer:null,bend:0};
  storage.set(key,JSON.stringify(k));
  const r=await import(entry.href+'?adubando'),m=r.campAux.medium;assert.equal(m.tool,'fertilizer');
  if(r.mode==='walk')els.get('exit').onclick();
  await r.startAux('medium');
  if(r.mode!=='aux'){r.startWalk();Object.assign(r.walk,{x:m.pose.x+1.3,z:m.pose.z});await r.startAux('medium');}
  const dose=()=>r.farm.get(p.id).fertilized;
  for(let i=0;i<200&&r.campaign.fertilizerStock();i++)r.moveAux(1/30,new Set(['up']));
  assert.equal(r.campaign.fertilizerStock(),0);assert.equal(dose(),3,'só aduba o que comprou');
  for(let i=0;i<5;i++)r.moveAux(1/30,new Set(['up']));
  assert.equal(dose(),3);assert(!m.fab.fertilizer.mist.visible);assert.match(els.get('vehicleQuickNotice').textContent,/Sem adubo/);
  assert.equal(JSON.parse(storage.get(key)).campaign.fertilizer,0,'gasto gravado');
  const shop=await import(entry.href+'?comprar-adubo');if(!shop.walk)shop.startWalk();
  Object.assign(shop.walk,{x:shop.campSites.market.x+1,z:shop.campSites.market.z});assert.equal(shop.campaign.fertilizerStock(),0);
  shop.campaignMarket();click(/^Comprar adubo$/);assert.equal(els.get('panelTitle').textContent,'Comprar adubo');
  click(/^1 tambor · R\$ 10$/);assert.equal(shop.campaign.state().cash,190);assert.equal(JSON.parse(storage.get(key)).campaign.fertilizer,24);
  console.log('Adubo na Carreira: cota do save antigo, gasto por célula, parada sem estoque, compra no mercado e reabertura.');
 }


 {
  const key=g.AGRO_SAVE_KEY,prior=JSON.parse(storage.get(key));
  prior.campSites.market={x:104,z:101};
  storage.set(key,JSON.stringify(prior));
  const moved=await import(entry.href+'?cooperativa-estrada');
  assert.deepEqual(moved.campSites.market,{x:4,z:12});
  assert.equal(moved.marketView.root.position.z,9);
  assert.deepEqual(moved.campHome,prior.campHome);
  moved.save();assert.deepEqual(JSON.parse(storage.get(key)).campSites.market,moved.campSites.market);
  const plot=prior.farm.plots[0];
  plot.x=15;plot.z=22;
  storage.set(key,JSON.stringify(prior));
  const occupied=await import(entry.href+'?acesso-ocupado');
  assert.deepEqual(occupied.campSites.market,prior.campSites.market);
  assert.equal(occupied.farm.get(plot.id).x,15);
  console.log('Mercado na estrada e preservação da lavoura no acesso antigo.');
 }
 assert.equal(storage.get('fabrik.agro.lab.save.v1.sandbox'),'sandbox-before');
 console.log('Carreira: demarcar dois cantos, remover campo inicial e restante, reabrir sem campo, recriar e preservar dinheiro, inventário, cabana e comércio.');
 console.log('Carreira: duas safras, moagem, duas vendas presenciais, compra do trator, milho, missão e reabertura; saves antigos intactos.');
 {
  const key=g.AGRO_SAVE_KEY,data=JSON.parse(storage.get(key));
  data.campaign={...data.campaign,cash:6300,tractor:true,fleet:{medium:true}};
  storage.set(key,JSON.stringify(data));
  const shop=await import(entry.href+'?loja-q4');
  if(!shop.walk)shop.startWalk();
  assert(!shop.campAux.q4);
  Object.assign(shop.walk,{x:shop.campSites.shop.x+1,z:shop.campSites.shop.z});
  shop.campaignShop();click(/^Catálogo de veículos/);
  const card=desc(els.get('panelBody')).find(n=>n.tag==='button'&&n.children.some(c=>c.textContent?.includes('MTZ Q4')));
  assert(card&&!card.disabled);card.onclick();
  assert.equal(shop.campaign.state().cash,100);
  const q=shop.campAux.q4;
  assert(q.fab.plow.parked&&q.fab.seed.parked);assert.equal(q.fab.fertilizer.holder,shop.campAux.medium,'a adubadora continua no engate do FABSE7');
  // O conjunto é um só: o segundo trator grande usa os implementos que o primeiro trouxe.
  assert.equal(q.fab.items.length,3);assert.equal(q.fab.plow,shop.campAux.medium.fab.plow);
  const reload=await import(entry.href+'?entrega-q4');
  assert(reload.campaign.owns('q4'));assert.equal(reload.campaign.state().cash,100);
  assert.deepEqual(reload.campAux.q4.fab.seed.parked,q.fab.seed.parked);
  console.log('Q4 · compra pela concessionária, implementos em comum com o FABSE7 e reabertura.');
 }
 {
  // Topo de linha: comprado no catálogo, sai da vaga de exposição e ainda lá depois de reabrir.
  const key=g.AGRO_SAVE_KEY,data=JSON.parse(storage.get(key));
  data.campaign={...data.campaign,cash:12399};storage.set(key,JSON.stringify(data));
  const short=await import(entry.href+'?loja-brasa-falta');
  if(!short.walk)short.startWalk();
  Object.assign(short.walk,{x:short.campSites.shop.x+1,z:short.campSites.shop.z});
  const offer=()=>desc(els.get('panelBody')).find(n=>n.tag==='button'&&n.children.some(c=>c.textContent?.includes('BRASA X6')));
  short.campaignShop();click(/^Catálogo de veículos/);
  assert(offer(),'à venda no catálogo');assert(offer().disabled,'sem saldo não compra');
  data.campaign.cash=12500;storage.set(key,JSON.stringify(data));
  const shop=await import(entry.href+'?loja-brasa');
  if(!shop.walk)shop.startWalk();
  Object.assign(shop.walk,{x:shop.campSites.shop.x+1,z:shop.campSites.shop.z});
  shop.campaignShop();click(/^Catálogo de veículos/);
  assert(!offer().disabled);offer().onclick();
  assert.equal(shop.campaign.state().cash,100);
  const b=shop.campAux.brasa;assert(b&&shop.campaign.owns('brasa'));
  assert(b.fab.plow.parked&&b.fab.seed.parked&&b.fab.fertilizer.holder===shop.campAux.medium,'os mesmos três implementos');
  const sx=Math.sin(b.pose.yaw),cz=Math.cos(b.pose.yaw),lot=shop.verts.bayPose('brasa');
  assert(Math.hypot(b.pose.x-lot.x,b.pose.z-lot.z)<.001&&shop.verts.sold.has('brasa'),'fica na vaga onde estava exposto');
  for(const t of ['plow','seed'])assert(!shop.verts.yard(b.fab[t].parked.x,b.fab[t].parked.z),'implemento fora do pátio');
  Object.assign(shop.walk,{x:b.pose.x-1.3*cz+sx,z:b.pose.z+1.3*sx+cz});
  await shop.startAux('brasa');assert.equal(shop.mode,'brasa');
  const from={...b.pose};for(let i=0;i<50;i++)shop.moveAux(1/60,new Set(['up']));
  assert(Math.hypot(b.pose.x-from.x,b.pose.z-from.z)>.5,'sai da vaga');
  const at={x:b.pose.x,z:b.pose.z};shop.save();
  const reload=await import(entry.href+'?entrega-brasa');
  assert(reload.campaign.owns('brasa')&&reload.campaign.owns('q4'));assert.equal(reload.campaign.state().cash,100);
  assert(Math.hypot(reload.campAux.brasa.pose.x-at.x,reload.campAux.brasa.pose.z-at.z)<.001);
  console.log('BRASA X6 · catálogo, compra por 12.400, na própria vaga do pátio, condução e reabertura.');
 }
} finally {unlinkSync(entry);}
