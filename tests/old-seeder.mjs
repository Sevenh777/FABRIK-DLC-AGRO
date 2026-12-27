import test from 'node:test';
import assert from 'node:assert/strict';
import {Scene} from 'three';
import {createOldTractor} from '../old-tractor-model-001.js';
import {createFabHitch,covers,pinAt} from '../fabse7-hitch-001.js';
import {buildOldSeeder,OLD_SEEDER_ROWS} from '../old-seeder-001.js';
import {ROWS} from '../fabse7-seeder-001.js';

function rig(random=Math.random,saved={tool:'oldSeed'}){
 const scene=new Scene(),tractor=createOldTractor(scene,1.03,{smoke:false});
 const v={visual:tractor,pose:{x:20,z:20,yaw:0,speed:0},tool:null,down:false};
 const fab=createFabHitch(scene,v,saved,{kit:['oldPlow','oldSeed'],height:()=>0,free:()=>true,valid:()=>true,random});
 const frame=(dt=1/30,travel=0)=>{tractor.render({...v.pose,dt,down:fab.lower,travel});fab.update(dt,travel);};
 return {scene,tractor,v,fab,frame};
}
test('plantadora velha · modelo enferrujado e leve, duas linhas com dosador e roda compactadora',()=>{
 const p=buildOldSeeder();let meshes=0,tris=0;
 p.root.traverse(o=>{if(o.isMesh){meshes++;tris+=o.geometry.attributes.position.count/3;assert(o.material.map,'textura de ferrugem');}});
 assert(meshes<=16,'malhas: '+meshes);assert(tris<4000,'triângulos: '+tris);
 assert.equal(p.rows.length,2);assert.equal(OLD_SEEDER_ROWS.length,ROWS.length-1,'uma linha a menos que a semeadeira nova');
 for(const r of p.rows)assert(r.arm.getObjectByName('Dosador')&&r.arm.getObjectByName('Roda compactadora'));
 p.dispose();
});
test('plantadora velha · engata no trator velho junto do arado velho e semeia em duas linhas',()=>{
 const {v,fab,frame}=rig(()=>.99);
 assert.deepEqual(fab.items.map(i=>i.id),['oldPlow','oldSeed']);assert.equal(v.tool,'oldSeed');assert.equal(fab.work,'seed');
 assert.equal(fab.label,'Plantadora velha');assert(fab.items[0].parked,'o arado fica estacionado');
 v.down=true;for(let i=0;i<40;i++)frame();
 assert(fab.working);assert.match(fab.message(),/Plantadora velha baixada · avance para semear/);
 const hits=[];fab.sow((x,z)=>{hits.push([x,z]);return {changed:true};});
 assert.equal(hits.length,2);const gap=Math.hypot(hits[0][0]-hits[1][0],hits[0][1]-hits[1][1]);
 assert(gap>.85&&gap<1.1,'linhas a cerca de uma célula: '+gap.toFixed(2));
 const pin=pinAt(v.pose);assert(covers(pin,pin.x,pin.z-.4,0,'oldSeed'));
});
test('plantadora velha · o dosador emperra e a linha passa sem semear',()=>{
 let k=0;const seq=[.5,.1,.9,.3,.7,.2,.6];
 const {v,fab,frame}=rig(()=>seq[k++%seq.length]);
 v.down=true;for(let i=0;i<40;i++)frame();
 let sown=0,tries=0,jammed=0;
 for(let i=0;i<1200;i++){frame(1/30,.08);if(fab.jammed)jammed++;fab.sow(()=>{sown++;return {changed:false};});tries+=2;}
 const miss=1-sown/tries;
 assert(jammed>0,'chegou a emperrar');assert(miss>.12&&miss<.4,'falhas: '+(miss*100).toFixed(0)+'%');
 const before=fab.items[1].rows.map(r=>r.jam);for(let i=0;i<60;i++)frame();
 assert.deepEqual(fab.items[1].rows.map(r=>r.jam),before,'parado não emperra nem desemperra');
});
test('plantadora velha · solta, fica estacionada e volta pelo save',()=>{
 const {v,fab,frame}=rig();
 for(let i=0;i<20;i++)frame();
 assert.match(fab.release(false),/Soltando plantadora velha/);for(let i=0;i<70;i++){fab.step(1/30);frame();}
 assert(!v.tool&&fab.items[1].parked);const snap=fab.snapshot();assert(snap.oldSeed&&snap.oldPlow);
 const back=rig(Math.random,snap);assert(!back.v.tool);assert.deepEqual(back.fab.items[1].parked,snap.oldSeed);
 back.fab.dispose();
});
