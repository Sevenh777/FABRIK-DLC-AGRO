// Fazendeiro animado no Sandbox: falha e atraso no carregamento, câmera, ferramentas e veículo.
import assert from 'node:assert/strict';
import {unlinkSync} from 'node:fs';
import {glbBytes} from './glb-node.mjs';
import {entry,els,storage} from './sandbox-harness.mjs';
const base=globalThis.fetch,warn=console.warn,until=async ok=>{for(let i=0;i<300&&!ok();i++)await new Promise(r=>setTimeout(r,10));assert(ok(),'tempo esgotado');};
const click=id=>els.get(id).onclick();
try{
 const main='fabrik.agro.lab.save.v1.sandbox';storage.set(main,'sandbox-anterior');
 location.search='?visita=fazendeiro';
 // 1. Sem os GLB, o jogo abre e trabalha como antes: modelo antigo e ferramenta em primeira pessoa.
 const warned=[];console.warn=m=>warned.push(m);let asked=0;
 globalThis.fetch=async u=>/\.glb/.test(u)?(asked++,{ok:false,status:404}):base(u);
 const old=await import(entry.href+'?sem-modelo');await until(()=>warned.length>0);
 assert(warned.every(m=>/fazendeiro animado indisponível/i.test(m)));
 assert.equal(old.mode,'walk');assert.equal(old.farmer.root.name,'Fazendeiro');assert(!old.farmerModel);
 old.frames(3);assert(old.farmer.root.visible);
 Object.assign(old.walk,{x:61,z:115});click('handTool');old.frames(3);assert(old.handActive&&old.handSwing&&!old.farmer.root.visible);
 old.frames(90);assert(old.farm.bagged()>0,'o modelo antigo segue o mesmo ritmo');
 click('handTool');old.frames(30);assert(old.farmer.root.visible);
 const before=asked;old.startWalk({x:61.5,z:119.6,yaw:0,pitch:-.2});assert(asked>before,'nova caminhada tenta carregar outra vez');
 await new Promise(r=>setTimeout(r,30));storage.delete('fabrik.agro.lab.save.v1.sandbox.fazendeiro');

 // 2. Os GLB chegam tarde: começa com o antigo e troca durante a caminhada, sem dois na tela.
 let release;const gate=new Promise(r=>release=r);
 globalThis.fetch=async u=>{const m=/modelos\/(\w+)\.glb/.exec(u);if(!m)return base(u);await gate;return {ok:true,arrayBuffer:async()=>glbBytes(m[1])};};
 const g=await import(entry.href+'?modelo-tarde');g.frames(3);
 const first=g.farmer;assert.equal(first.root.name,'Fazendeiro');assert(first.root.visible);
 release();await until(()=>g.farmerModel);g.frames(2);
 assert.equal(g.farmer,g.farmerModel);assert(g.farmer.root.visible&&!first.root.visible);
 assert.deepEqual(g.farm.list().map(p=>g.farm.stage(p)),['ripe','sprout','prepared']);

 // 3. Colher em terceira pessoa; trocar de câmera com a ferramenta ativa; guardar.
 const held=n=>g.farmer.root.getObjectByName(n).visible,hand=()=>g.camera.children.some(c=>c.visible&&c.children.length>=4);
 const go=(n,...keys)=>{for(let i=0;i<n;i++)g.moveWalk(1/60,new Set(keys));};
 // Parado fora do campo, com a foice ligada: carrega e não golpeia.
 Object.assign(g.walk,{x:61.5,z:121.4});click('handTool');go(120);assert(g.handActive&&held('foice')&&!g.handSwing&&!g.farmer.state().working);
 click('handTool');Object.assign(g.walk,{x:61,z:116.4});click('handTool');go(1,'up');
 assert(g.handSwing&&!g.farm.bagged(),'o golpe começa antes do corte');
 // Preso no lugar até o fim do ciclo, sem pular; o corte acontece no meio dele.
 const from={...g.walk};let frames=0,cut=0;g.jumpWalk();
 while(g.handSwing&&frames<400){go(1,'up');frames++;if(!cut&&g.farm.bagged())cut=frames;if(g.handSwing)assert(g.walk.x===from.x&&g.walk.z===from.z&&!g.jumpHeight);}
 assert(Math.abs(frames/60-1.4)<.06&&Math.abs(cut/60-.64)<.06,`ciclo ${frames} corte ${cut}`);
 const bag=g.farm.bagged();go(4,'up');assert(g.walk.z<from.z-.15&&!g.handSwing,'segue andando na célula já colhida');
 go(400);assert.equal(g.farm.bagged(),bag);assert(!g.farmer.state().working,'parado na célula colhida não repete');
 // Guardar antes do golpe cancela; a célula fica como estava e o jogador anda na hora.
 while(!g.handSwing)go(1,'up');go(20);click('handTool');const at=g.walk.z;go(3,'up');
 assert(!g.handSwing&&g.farm.bagged()===bag&&g.walk.z<at);
 click('handTool');Object.assign(g.walk,{x:60,z:115});go(2,'up');
 assert(g.handActive&&g.farmer.root.visible&&held('foice')&&held('feixe_trigo')&&!hand());
 assert(g.farm.bagged()>0,'trigo no saco');
 assert(g.camera.position.distanceTo(g.farmer.root.position)>1.5);
 click('walkCamera');g.moveWalk(1/60,new Set(['up']));assert(!g.farmer.root.visible&&g.handActive&&hand(),'primeira pessoa mantém a ferramenta da câmera');
 click('walkCamera');g.moveWalk(1/60,new Set(['up']));assert(g.farmer.root.visible&&!hand());
 click('handTool');g.frames(1);assert(!g.handActive&&!held('foice')&&!held('feixe_trigo')&&g.farmer.root.visible&&!hand());

 // 4. Regador, que só existe nesta visita, molha a lavoura nova.
 click('handChoose');const list=els.get('panelBody').children.at(-1);list.children.find(b=>b.textContent==='Regador').onclick();
 click('handTool');Object.assign(g.walk,{x:67,z:115});g.frames(100);
 const p=g.farm.at(67,115);assert(held('regador')&&g.farm.waterLeft(p)<p.area&&g.farmer.water.visible);

 // 5. Entrar em um veículo com a ferramenta na mão e voltar a pé.
 await g.startAux('grader');assert.equal(g.mode,'grader');assert(!g.farmer.root.visible&&!g.handActive&&!g.farmer.water.visible);
 g.frames(3);assert(!g.farmer.root.visible);
 els.get('exit').onclick();if(g.mode!=='walk')g.startWalk({x:61.5,z:119.6,yaw:0,pitch:-.2});
 g.frames(2);assert.equal(g.farmer,g.farmerModel);assert(g.farmer.root.visible&&!held('regador')&&!g.handActive);
 let bodies=0;g.scene.traverseVisible(o=>{if(/^Fazendeiro/.test(o.name))bodies++;});assert.equal(bodies,1);

 // Moto: piloto novo, câmera interna só com os braços e volta a pé com um único fazendeiro.
 g.startWalk({x:61.5,z:119.6,yaw:0,pitch:-.2});await g.startAux('bike');await new Promise(r=>setTimeout(r,30));g.frames(3);
 if(g.mode!=='bike'){g.startWalk({x:g.campAux.bike.pose.x+1,z:g.campAux.bike.pose.z,yaw:0,pitch:-.2});await g.startAux('bike');await new Promise(r=>setTimeout(r,30));g.frames(3);}
 assert.equal(g.mode,'bike');const rider=g.campAux.bike.visual.root.getObjectByName('Fazendeiro animado');assert(rider&&!g.farmer.root.visible);
 assert.notEqual(rider,g.farmer.root);els.get('exit').onclick();if(g.mode!=='walk')g.startWalk({x:61.5,z:119.6,yaw:0,pitch:-.2});g.frames(2);
 assert(!rider.parent&&g.farmer.root.visible);bodies=0;g.scene.traverseVisible(o=>{if(/^Fazendeiro/.test(o.name))bodies++;});assert.equal(bodies,1);

 // 6. O campo comum do Sandbox não ganhou regador e a partida dele não foi tocada.
 g.save();assert.equal(storage.get(main),'sandbox-anterior');storage.delete(main);
 console.log('Fazendeiro animado: falha, atraso, câmera, foice, regador, veículo e saves validados.');
}finally{console.warn=warn;unlinkSync(entry);}
