import assert from 'node:assert/strict';
import {kg,impulse,glide} from '../agro-mass-001.js';
import {createTractorDrive} from '../tractor-drive-001.js';
const bike=impulse(kg.tractor,kg.bike,4),tool=impulse(kg.tractor,100,4);
assert.ok(bike.body>4 && bike.driver>3.8);
assert.ok(tool.driver>3.9);
assert.ok(impulse(kg.bike,kg.tractor,4).body<.15);
assert.ok(impulse(kg.tractor,kg.bike,1).body<bike.body);
assert.equal(impulse(100,100,2,3).body,3);
assert.ok(Math.abs(kg.tractor*(4-bike.driver)-kg.bike*bike.body)<1e-8);
function distance(fps){let u=bike.body,d=0;while(u>0){const r=glide(u,2.9,1/fps);u=r.speed;d+=r.distance;}return d;}
assert.ok(Math.abs(distance(30)-distance(120))<1e-6);
for(const sign of [-1,1]){
 let count=0;
 const driver=createTractorDrive({x:0,z:0,yaw:0},()=>true,{contact(a,b){
  assert.ok(sign*(b.z-a.z)>0);count++;
  a.speed=sign*impulse(kg.tractor,100,Math.abs(a.speed)).driver;return true;
 }});
 driver.update(.05,sign,0);assert.ok(driver.pose.z*sign>0&&count===2);
}
console.log('mass OK',bike,tool,distance(60));
import {readFileSync} from 'node:fs';
import {kindOf} from '../fleet-spares-001.js';
import {vehicleCovers,VEHICLE_BODY,bodyOf} from '../vehicle-exit-001.js';
const src=readFileSync(new URL('../agro.js',import.meta.url),'utf8');
const contact=src.slice(src.indexOf('const coasting=new Map();'),src.indexOf('function fleetImpact('));
const trial=new Function('kg','impulse','glide','createTractorDrive','vehicleCovers','VEHICLE_BODY','wall','tool','bodyOf','kindOf',`
 const fabPool=null,spares=null;
 const earth={height:()=>0},campAux={},compactHaul=null,largeRack=null,fleetDamage=null,aux=null,mode='tractor';
 const fabKits=()=>[],canWalk=(x,z)=>z<wall;
 const p={x:0,z:4,yaw:0};
 const walkingVehicles=()=>tool?[]:[{id:'bike',pose:p,boardable:true}];
 const moveParkedVehicle=(id,q)=>{Object.assign(p,q);return true;},vehiclePose=()=>p;
 const compactTools={root:{visible:true},render(){}},largeTools=null;
 const compactRack=tool?{ids:['plow'],getPos:()=>p}:null;
 const implementContains=(q,x,z)=>Math.abs(q.x-x)<.48&&z-q.z<-.27&&z-q.z>-1.16;
 ${contact}
 const driver=weightedDrive('tractor',{x:0,z:0,yaw:0},()=>true,{});
 for(let i=0;i<90;i++){driver.update(1/60,1,0);coastTick(1/60);}
 return [p.z,driver.pose.z];
`);
const simulate=(wall,tool)=>trial(kg,impulse,glide,createTractorDrive,vehicleCovers,VEHICLE_BODY,wall,tool,bodyOf,kindOf);
const free=simulate(100,false),blocked=simulate(5,false),light=simulate(100,true);
assert.ok(free[0]>5&&free[1]>3);
assert.ok(blocked[0]<5&&blocked[1]<3);
assert.ok(light[0]>5&&light[1]>3);
// Preso entre o trator e uma parede, o implemento segura; livre para os lados, ele escorrega.
const pinned=simulate(4.3,true);assert.ok(pinned[0]<4.4&&pinned[1]<3.2,'implemento não atravessa a parede '+pinned);
console.log('contacts OK',free,blocked,light);