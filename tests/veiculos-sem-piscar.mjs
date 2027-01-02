import test from 'node:test';
import assert from 'node:assert/strict';
import * as T from 'three';
import {flickering} from '../tools/coplanar-faces.mjs';
import {displayModel} from '../verts-stock.js';
import {buildOldPlow} from '../old-plow-001.js';
import {buildOldSeeder} from '../old-seeder-001.js';
import {buildOldHarvester} from '../old-harvester-001.js';
import {createOldTractor} from '../old-tractor-model-001.js';
import {createAgroCombine} from '../combine-model-001.js';
import {buildCornHeader} from '../corn-header-001.js';
import {createBackhoe} from '../backhoe-model-001.js';
import {createBatExcavator} from '../excavator-model-001.js';
import {createMotorGrader} from '../grader-model-001.js';
import {createMineHauler} from '../mine-hauler-model-001.js';
import {createAgroPlane} from '../agro-plane-model-001.js';

const still={x:0,y:0,z:0,yaw:0,steer:0,speed:0,pitch:0,roll:0};
const inScene=make=>{const g=new T.Group(),v=make(g);try{v?.render?.(still,0);}catch{/* a pose inicial já basta */}return g;};
const tool=make=>{const g=new T.Group();g.add(make().root);g.scale.setScalar(.0147);return g;};
const clean=(name,g)=>assert.deepEqual(flickering(g),[],name+': faces coladas vão piscar');

test('o detector acha duas caixas de cores diferentes com o topo na mesma altura',()=>{
 const g=new T.Group(),box=(c,x,h)=>{const m=new T.Mesh(new T.BoxGeometry(1,h,1),new T.MeshStandardMaterial({color:c}));m.position.set(x,h/2,0);g.add(m);return m;};
 box(0xff0000,0,1);const b=box(0x00ff00,.5,1);assert(flickering(g).length>0);
 b.position.y+=.01;b.position.z=.01;assert.equal(flickering(g).length,0);
});
// A Raptor fica fora: o modelo dela vai ser trocado.
test('veículos e implementos da concessionária não têm faces coladas',()=>{
 for(const id of ['trailer','compact','medium','boreal','q4','brasa','tractor','tracked','utv','bike','truck','combine','plow','seed','fertilizer'])clean(id,displayModel(id));
});
test('veículos velhos, obra, avião e plataforma de milho não têm faces coladas',()=>{
 clean('arado velho',tool(buildOldPlow));clean('plantadora velha',tool(buildOldSeeder));clean('colheitadeira velha',tool(buildOldHarvester));
 clean('trator velho',inScene(g=>createOldTractor(g)));
 clean('plataforma de milho',inScene(g=>createAgroCombine(g,null,buildCornHeader)));
 clean('retroescavadeira',inScene(createBackhoe));clean('escavadeira',inScene(createBatExcavator));
 clean('motoniveladora',inScene(createMotorGrader));clean('caminhão da mina',inScene(createMineHauler));
 clean('avião',inScene(g=>createAgroPlane(g,{x:0,z:0,width:10,depth:40,axis:'z'})));
});
