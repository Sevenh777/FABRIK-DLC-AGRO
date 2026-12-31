// Fazendeiro animado na Carreira: passagem da abertura para o jogo e regador com e sem água.
import assert from 'node:assert/strict';
import {unlinkSync} from 'node:fs';
import {glbBytes} from './glb-node.mjs';
import {localPoint} from '../campaign-arrival-001.js';
import {entry,els,storage} from './sandbox-harness.mjs';
const base=globalThis.fetch,until=async ok=>{for(let i=0;i<300&&!ok();i++)await new Promise(r=>setTimeout(r,10));assert(ok(),'tempo esgotado');};
globalThis.fetch=async u=>{const m=/modelos\/(\w+)\.glb/.exec(u);return m?{ok:true,arrayBuffer:async()=>glbBytes(m[1])}:base(u);};
try{
 location.search='?modo=carreira';
 const g=await import(entry.href+'?carreira');
 assert.equal(g.campArrival,'cinematic');await until(()=>g.farmerModel);
 const shown=()=>{const names=[];g.scene.traverseVisible(o=>{if(/^Fazendeiro/.test(o.name))names.push(o.name);});return names;};
 g.frames(30);assert.deepEqual(shown(),['Fazendeiro animado'],'o modelo novo dirige na abertura');
 g.frames(20*60);assert.equal(g.campArrival,'house');assert.equal(g.mode,'walk');
 assert.equal(g.farmer,g.farmerModel);assert(shown().length<=1&&!shown().includes('Fazendeiro'),'um só fazendeiro ao passar para o jogo');assert.equal(g.farmer.root.rotation.z,0);
 // Dentro da casa a visão é em primeira pessoa; ferramentas e sementes são apanhadas como sempre.
 for(const [x,z] of [[.10,-.68],[.54,.78]]){Object.assign(g.walk,localPoint(g.campHome,x,z));g.frames(2);assert.deepEqual(shown(),[]);g.openHouseMural();}
 assert.equal(g.campArrival,'farm');
 const p=g.farm.get(g.starterId),out={x:p.x+1,z:p.z+p.depth+.1,yaw:0,pitch:-.2},held=n=>g.farmer.root.getObjectByName(n).visible;
 Object.assign(g.walk,out);g.frames(3);assert.deepEqual(shown(),['Fazendeiro animado']);
 // Fora do campo só carrega a enxada; dentro dele, trabalha.
 g.campaignWalkStatus();els.get('handTool').onclick();g.frames(2);assert(held('enxada')&&!g.farmer.state().working);
 Object.assign(g.walk,{x:p.x+1,z:p.z+1});g.frames(2);assert(g.farmer.state().working&&!g.farm.get(p.id).cover.includes('1'));g.frames(110);assert(!g.farmer.state().working&&g.farm.get(p.id).cover.includes('1'));
 // Regador com três medidas: molha, acaba, some da mão ao fim do gesto e não solta mais água.
 g.campaign.receiveSeeds(p.crop,200);
 for(const job of ['plow','seed'])for(let z=p.z;z<p.z+p.depth;z++)for(let x=p.x;x<p.x+p.width;x++)g.farm.work(p.id,job,x,z,0,1,{hand:true});
 g.frames(1);assert(held('regador')&&!held('enxada'),'a ferramenta acompanha a fase do campo');
 const dry=g.farm.waterLeft(g.farm.get(p.id));assert(g.campSites.well);
 while(g.campaign.waterStock()>3)g.campaign.takeWater(1);
 Object.assign(g.walk,{x:p.x+2,z:p.z+4});g.frames(1);assert.equal(g.campaign.waterStock(),3);g.frames(80);assert(held('regador')&&!g.handActive,'termina o gesto antes de guardar');g.frames(100);
 assert.equal(g.campaign.waterStock(),0);assert(g.farm.waterLeft(g.farm.get(p.id))<dry&&!g.handActive&&!held('regador'));
 assert.match(els.get('vehicleQuickNotice').textContent,/Regador vazio/);
 g.frames(90);assert.equal(g.farmer.water.count,0);
 g.campaignWalkStatus();assert(!held('regador'));
 g.save();const saved=storage.get(g.AGRO_SAVE_KEY);assert(!/farmer|fazendeiro|thirdPerson|jump/i.test(saved),'nada do personagem vai para o save');
 console.log('Fazendeiro animado na Carreira: abertura, casa, enxada, regador vazio e saves validados.');
}finally{unlinkSync(entry);}
