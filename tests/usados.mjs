import test from 'node:test';
import assert from 'node:assert/strict';
import {USED,usedPrice,readScrapped,saleBlock} from '../used-market-001.js';
import {createCampaign,CAMP_FLEET,FIRST_COMBINE_PRICE} from '../campaign-001.js';
import {WORKSHOP_LOT,workshopLayout,findWorkshop} from '../workshop-view-001.js';
test('usado vale menos que o novo, então comprar e vender nunca dá lucro',()=>{
 for(const v of Object.values(CAMP_FLEET)){const p=usedPrice(v.price);assert(Number.isSafeInteger(p)&&p>0&&p<v.price,v.name);}
 assert.equal(usedPrice(620),372);assert.equal(usedPrice(0),0);assert.equal(usedPrice(NaN),0);
});
test('travas: último trator pequeno, implemento, carga, serviço e peças antes do primeiro trator',()=>{
 assert(saleBlock({id:'compact',last:true}));assert.equal(saleBlock({id:'compact'}),'');
 assert.match(saleBlock({id:'medium',last:true,tool:true}),/implemento/);assert.match(saleBlock({id:'truck',cargo:3}),/Descarregue/);assert(saleBlock({id:'truck',busy:true}));
 assert(saleBlock({id:'old',tractor:false}));assert.equal(saleBlock({id:'old',tool:true}),'');
});
test('o save só aceita peças conhecidas',()=>{
 assert.deepEqual([...readScrapped(['old','utv','old',3,null])],['old']);assert.equal(readScrapped(undefined).size,0);assert.equal(readScrapped('old').size,0);assert(USED.scrap.old>USED.scrap.bicycle);
});
test('caixa: paga uma vez, tira a posse e permite comprar de novo',()=>{
 const c=createCampaign({tractor:true,combine:true,cash:10,fleet:{utv:true}}),p=usedPrice(CAMP_FLEET.utv.price);
 assert.equal(c.sellUsed(p,()=>false,'utv'),0);assert(c.owns('utv'));assert.equal(c.state().cash,10);
 assert.equal(c.sellUsed(p,()=>true,'utv'),p);assert(!c.owns('utv'));assert.equal(c.sellUsed(p,()=>true,'utv'),0);assert.equal(c.state().cash,10+p);
 assert.equal(c.sellUsed(usedPrice(FIRST_COMBINE_PRICE),()=>true,'combine'),324);assert.equal(c.state().combine,false);
 for(const bad of [0,-1,1.5,NaN])assert.equal(c.sellUsed(bad,()=>true),0);
 assert.equal(createCampaign({cash:0}).sellUsed(5,()=>true),0);c.receiveBonus(5000);assert(c.buyVehicle('utv',()=>true));
});
test('oficina: entra a pé, veículo fica no pátio, em qualquer virada',()=>{
 for(const turn of [0,1,2,3]){
  const s=workshopLayout({x:50,z:50,turn}),at=(x,z)=>s.at(x,z),q=(x,z,v)=>{const p=at(x,z);return s.blocks(p.x,p.z,v);};
  assert(!q(1.4,.6,false)&&q(1.4,.6,true),'vão do galpão');assert(!q(1.4,4.6,true)&&!q(6.6,1.5,true)&&!q(6.6,3.5,true),'pátio');assert(q(-2.15,0,false),'elevador');
  for(let z=6.4;z>1.2;z-=.1)assert(!q(1.35,z,false),'caminho a pé '+z);
  const a=at(1,1);assert(s.inside(a.x,a.z)&&s.floor(a.x,a.z)>.08);assert(s.yard(s.front.x,s.front.z));
 }
});
test('lugar: à beira da estrada, sem cobrir nada, e fica onde foi gravado',()=>{
 const W=80,H=80,mask=new Uint8Array(W*H),idx=(x,z)=>x<0||z<0||x>=W||z>=H?-1:z*W+x;
 for(let x=0;x<W;x++)for(let z=40;z<43;z++)mask[idx(x,z)]=1;
 const world={W,H,idx,publicRoads:{mask}},free=(x,z)=>idx(x,z)>=0&&!mask[idx(x,z)]&&!(x>30&&x<50&&z<40),where={home:{x:40,z:30},town:{x:70,z:30}};
 const s=findWorkshop(world,where,free);assert(s);const l=workshopLayout(s);
 for(let j=Math.floor(WORKSHOP_LOT.z0);j<=6;j++)for(let i=-6;i<=9;i++){const p=l.at(i,j);assert(free(p.x,p.z));}
 const d=l.at(2,7);assert(mask[idx(d.x,d.z)]);assert.deepEqual(findWorkshop(world,{home:{x:5,z:5},town:{x:5,z:5}},free,s),s);
 assert.equal(findWorkshop(world,where,()=>false),null);
});
