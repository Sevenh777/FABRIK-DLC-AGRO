import assert from 'node:assert/strict';
import {unlinkSync} from 'node:fs';
import {entry,els,key,storage} from './sandbox-harness.mjs';
try{
 storage.set(key,'sandbox-anterior');
 const original=storage.get(key);
 location.search='?visita=brasa';
 const game=await import(entry.href+'?brasa');
 const v=game.campAux.brasa;
 assert.equal(game.mode,'brasa');assert.equal(v.tool,null);
 assert(v.fab.plow.parked&&v.fab.seed.parked&&v.fab.fertilizer.parked);
 assert(game.campAux.q4&&game.campAux.medium,'os outros tratores continuam no pátio');
 const drive=(n,...keys)=>{for(let i=0;i<n;i++)game.moveAux(1/60,new Set(keys));};
 const start={...v.pose};
 drive(150,'down');assert.equal(v.tool,'plow',v.fab.message());assert(Math.hypot(v.pose.x-start.x,v.pose.z-start.z)<.05);
 assert.equal(v.fab.plow.root.parent,v.visual.socket);
 assert(!game.campAux.medium.tool&&!game.campAux.q4.tool);
 drive(2);els.get('auxTool').onclick();assert.equal(v.lights,1);
 els.get('mediumWarning').onclick();assert(!v.warning);
 els.get('implement').onclick();drive(50);assert(v.fab.working);
 drive(32,'up');assert(v.visual.pods.every(p=>p.distance>0));assert(v.pose.z-start.z>.3);
 drive(20);game.save();
 assert.equal(storage.get(key),original);
 const again=await import(entry.href+'?brasa-reload');
 const q=again.campAux.brasa;
 assert.equal(q.tool,'plow');assert(q.down);assert.equal(q.fab.plow.root.parent,q.visual.socket);
 els.get('implement').onclick();
 for(let i=0;i<60;i++)again.moveAux(1/60,new Set());
 // De volta à vaga: meia célula à frente, a barra da adubadora estacionada ocupa o lugar do arado.
 for(let i=0;i<200&&q.pose.z>start.z+.02;i++)again.moveAux(1/60,new Set(['down']));
 for(let i=0;i<30;i++)again.moveAux(1/60,new Set());
 els.get('fabHitch').onclick();assert(q.fab.busy,q.fab.message());
 for(let i=0;i<100;i++)again.moveAux(1/60,new Set());
 assert(!q.tool&&q.fab.plow.parked);
 const pos={...q.pose};again.save();
 const parked=await import(entry.href+'?brasa-volta');location.search='';
 assert(parked.verts);assert.equal(parked.campAux.brasa.pose.x,pos.x);assert.equal(parked.campAux.brasa.pose.z,pos.z);
 assert.equal(storage.get(key),original);
 // Partida de quando o BRASA era menor: arado estacionado colado nele.
 location.search='?modo=sandbox';storage.delete(key);
 const first=await import(entry.href+'?brasa-novo');first.save();
 const data=JSON.parse(storage.get(key)),was=data.fleetPos.brasa;
 was.plow={x:was.x-1.1064*Math.sin(was.yaw),z:was.z-1.1064*Math.cos(was.yaw),yaw:was.yaw};storage.set(key,JSON.stringify(data));
 const old=await import(entry.href+'?brasa-antigo'),o=old.campAux.brasa;
 assert.equal(o.pose.x,was.x);assert.equal(o.pose.z,was.z);
 assert(['plow','seed','fertilizer'].every(id=>o.fab[id].parked),'nenhum implemento perdido');
 assert(old.canTractor(o.pose.x,o.pose.z,o.pose.yaw,false,'brasa'),'arado saiu de baixo do trator');
 console.log('BRASA X6 · ré, engate, trabalho, iluminação, restauração e soltura.');
}finally{unlinkSync(entry);}
