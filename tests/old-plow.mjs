import test from 'node:test';
import assert from 'node:assert/strict';
import {Scene,Vector3} from 'three';
import {createOldTractor} from '../old-tractor-model-001.js';
import {createFabHitch,covers,pinAt} from '../fabse7-hitch-001.js';
import {buildOldPlow,OLD_PLOW} from '../old-plow-001.js';

function rig(random=Math.random,saved={tool:'oldPlow'}){
 const scene=new Scene(),tractor=createOldTractor(scene,1.03,{smoke:false});
 const v={visual:tractor,pose:{x:20,z:20,yaw:0,speed:0},tool:null,down:false};
 const fab=createFabHitch(scene,v,saved,{kit:['oldPlow'],height:()=>0,free:()=>true,valid:()=>true,random});
 const frame=(dt=1/30,travel=0)=>{tractor.render({...v.pose,dt,down:fab.lower,travel});fab.update(dt,travel);};
 return {scene,tractor,v,fab,frame};
}
test('arado velho · modelo enferrujado, leve, com discos e roda-guia que giram',()=>{
 const p=buildOldPlow();let meshes=0,tris=0;
 p.root.traverse(o=>{if(o.isMesh){meshes++;tris+=o.geometry.attributes.position.count/3;assert(o.material.map,'textura de ferrugem');}});
 assert(meshes<=10,'malhas: '+meshes);assert(tris<3000,'triângulos: '+tris);
 assert.equal(p.rollers.length,4);assert(p.root.getObjectByName('Roda-guia')&&p.root.getObjectByName('Disco'));
 p.dispose();
});
test('arado velho · só ele no engate do trator velho, com faixa mais estreita que o FABSE7',()=>{
 const {v,fab,tractor}=rig();
 assert.deepEqual(fab.items.map(i=>i.id),['oldPlow']);assert.equal(v.tool,'oldPlow');assert.equal(fab.work,'plow');assert.equal(fab.label,'Arado velho');
 assert.equal(fab.plow,undefined);assert(fab.items[0].root.parent===tractor.socket);
 const plow=createFabHitch(new Scene(),{visual:createOldTractor(new Scene(),1.03,{smoke:false}),pose:{x:0,z:0,yaw:0},tool:null,down:false},{tool:'plow'},{height:()=>0,free:()=>true,valid:()=>true});
 assert(fab.cut.halfWidth<plow.cut.halfWidth*.5,'corta menos da metade da largura');
 const pin=pinAt(v.pose);assert(covers(pin,pin.x,pin.z-.4,0,'oldPlow'));assert(!covers(pin,pin.x+1.5,pin.z-.4,0,'oldPlow'));
});
test('arado velho · baixado e andando, às vezes pula e deixa falhas',()=>{
 let k=0;const seq=[.5,.5,.2,.8,.9,.1];
 const {v,fab,frame}=rig(()=>seq[k++%seq.length]);
 v.down=true;for(let i=0;i<40;i++)frame();
 assert(fab.working,'baixado trabalha');
 let on=0,off=0,lift=0;
 for(let i=0;i<900;i++){frame(1/30,.08);if(fab.working)on++;else{off++;lift=Math.max(lift,-fab.items[0].deck.rotation.x);}}
 assert(off>0&&on>off*2,'falhas: '+off+' de '+(on+off));assert(off/(on+off)>.12&&off/(on+off)<.4);assert(lift>.1,'o quadro sobe ao pular');
 for(let i=0;i<40;i++)frame();assert(fab.working,'parado não pula');
 const disc=fab.items[0].rollers[0].part,before=disc.rotation.x;frame(1/30,.08);assert(disc.rotation.x!==before||!fab.working);
});
test('arado velho · solta, fica estacionado e volta pelo save',()=>{
 const {v,fab,frame}=rig();
 for(let i=0;i<20;i++)frame();
 assert.match(fab.release(false),/Soltando arado velho/);for(let i=0;i<70;i++){fab.step(1/30);frame();}
 assert(!v.tool&&fab.items[0].parked);const snap=fab.snapshot();assert(snap.oldPlow&&!('plow'in snap));
 const back=rig(Math.random,snap);assert(!back.v.tool);assert.deepEqual(back.fab.items[0].parked,snap.oldPlow);
 back.fab.dispose();
});
