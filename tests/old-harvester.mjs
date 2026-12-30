import test from 'node:test';
import assert from 'node:assert/strict';
import {Scene} from 'three';
import {createOldTractor} from '../old-tractor-model-001.js';
import {createFabHitch} from '../fabse7-hitch-001.js';
import {buildOldHarvester} from '../old-harvester-001.js';
import {createAgriculture} from '../agriculture-001.js';

function rig(random=Math.random,saved={tool:'oldHarvest'}){
 const scene=new Scene(),tractor=createOldTractor(scene,1.03,{smoke:false});
 const v={visual:tractor,pose:{x:20,z:20,yaw:0,speed:0},tool:null,down:false};
 const fab=createFabHitch(scene,v,saved,{kit:['oldPlow','oldSeed','oldHarvest'],height:()=>0,free:()=>true,valid:()=>true,random});
 const frame=(dt=1/30,travel=0)=>{tractor.render({...v.pose,dt,down:fab.lower,travel});fab.update(dt,travel);};
 return {v,fab,frame};
}
test('colheitadeira velha · modelo leve com textura de ferrugem, molinete e três sacos',()=>{
 const p=buildOldHarvester();let meshes=0,tris=0;
 p.root.traverse(o=>{if(o.isMesh){meshes++;tris+=o.geometry.attributes.position.count/3;assert(o.material.map);}});
 assert(meshes<=16,'malhas: '+meshes);assert(tris<4000,'triângulos: '+tris);
 assert(p.root.getObjectByName('Molinete'));assert.equal(p.sacks.length,3);p.dispose();
});
test('colheitadeira velha · engata, corta atrás do trator e embucha de vez em quando',()=>{
 const {v,fab,frame}=rig(()=>.5);
 assert.equal(v.tool,'oldHarvest');assert.equal(fab.work,'harvest');assert(fab.cut.offset<-1);
 v.down=true;for(let i=0;i<40;i++)frame();
 assert(fab.working);assert.match(fab.message(),/Colheitadeira velha baixada · avance para colher/);
 let choked=0,cutting=0;
 for(let i=0;i<1200;i++){frame(1/30,.08);if(fab.choked){choked++;assert(!fab.working);}else if(fab.working)cutting++;}
 const miss=choked/(choked+cutting);assert(miss>.12&&miss<.4,'falhas: '+miss);
});
test('colheitadeira velha · o grão vai para os sacos e o tanque do campo fica vazio',()=>{
 let time=0;const add={x:2,z:2,width:4,depth:6};
 const world={W:12,H:12,idx:(x,z)=>z*12+x,unlocked:()=>true,grid:[],land:[],waterAt:()=>false,getClock:()=>time};
 const f=createAgriculture(world),{plot:{id}}=f.add(add);
 const all=(tool,cut)=>{for(let z=2;z<8;z++)for(let x=2;x<6;x++)f.work(id,tool,x,z,0,1,cut);};
 all('plow',{single:true,offset:0});all('seed',{single:true,offset:0});time+=4000;
 all('harvest',{single:true,offset:0,bag:true});
 assert.equal(f.get(id).tank,0);assert.equal(f.baggedCrops().wheat,24);assert.equal(f.get(id).plantedAt,null);
});
test('colheitadeira velha · solta, fica estacionada e volta pelo save',()=>{
 const {v,fab,frame}=rig();for(let i=0;i<20;i++)frame();
 assert.match(fab.release(false),/Soltando colheitadeira velha/);for(let i=0;i<70;i++){fab.step(1/30);frame();}
 const snap=fab.snapshot();assert(!v.tool&&snap.oldHarvest);
 const back=rig(Math.random,snap);assert.deepEqual(back.fab.items[2].parked,snap.oldHarvest);
});
