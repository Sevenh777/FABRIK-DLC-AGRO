import test from 'node:test';
import assert from 'node:assert/strict';
import * as T from 'three';
import {createBrasa,BRASA_BASE,BRASA_WHEELS,BRASA_SCALE,BRASA_HITCH_BACK} from '../brasa-x6-001.js';
import {CAMP_FLEET,FIRST_COMBINE_PRICE,createCampaign} from '../campaign-001.js';
import {pinAt} from '../fabse7-hitch-001.js';
import {HEAVY_GROUND} from '../heavy-ground-001.js';
import {VEHICLE_BODY,findVehicleExit} from '../vehicle-exit-001.js';
import {canTractorOccupy} from '../tractor-collision-001.js';
import {bays} from '../verts-site.js';
import {showroomModel} from '../verts-stock.js';
const near=(a,b,e=.00001)=>assert(Math.abs(a-b)<e,a+' ≠ '+b);
test('BRASA X6: custa o dobro do segundo veículo mais caro e só é vendido com o valor inteiro',()=>{
 const others=Object.entries(CAMP_FLEET).filter(([id])=>id!=='brasa').map(([,v])=>v.price);
 assert.equal(CAMP_FLEET.brasa.price,2*Math.max(FIRST_COMBINE_PRICE,...others));
 const poor=createCampaign({tractor:true,cash:12399});assert(!poor.buyVehicle('brasa',()=>true));assert.equal(poor.state().cash,12399);
 const c=createCampaign({tractor:true,cash:12400});
 assert(!c.buyVehicle('brasa',()=>false));assert.equal(c.state().cash,12400);
 assert(c.buyVehicle('brasa',()=>true));assert.equal(c.state().cash,0);
 const again=createCampaign(c.state());assert(again.owns('brasa')&&again.spreads());
 assert(!createCampaign({tractor:true,cash:0,fleet:{q4:true}}).owns('brasa'));
});
test('BRASA X6: corpo dentro do contorno de colisão, leve para celular e apoiado no chão',()=>{
 const v=createBrasa(new T.Scene());
 assert(v.stats.triangles<19000&&v.stats.batches<=38,JSON.stringify(v.stats));
 v.render();v.root.updateMatrixWorld(true);
 const box=new T.Box3();v.root.traverse(o=>{if(o.isMesh&&!o.material.transparent)box.expandByObject(o,true);});
 const [w,nose,tail]=VEHICLE_BODY.brasa;
 assert(box.max.x<=w+.02&&box.min.x>=-w-.02,'largura '+box.max.x);
 assert(box.max.z<=nose+.02&&box.max.z>nose-.1,'nariz '+box.max.z);assert(box.min.z>=-tail-.1,'cauda '+box.min.z);
 assert(box.max.y*1.86>3.7&&box.max.y*1.86<4.1,'altura '+box.max.y);
 assert(-pinAt({x:0,z:0,yaw:0},-.48,BRASA_HITCH_BACK).z>=tail-.001,'pinos fora do corpo');
 assert(box.min.y>-.05&&box.min.y<.03,'solo '+box.min.y);
 v.dispose();assert.equal(v.root.parent,null);
});
test('BRASA X6: seis rodas com pivô próprio, sem deslizar, em torno de um só centro de giro',()=>{
 const v=createBrasa(new T.Scene());assert.equal(v.pods.length,6);
 v.render({travel:1});for(const p of v.pods)near(p.hub.rotation.x*p.r*.01442*BRASA_SCALE,1);
 v.render({travel:-1});for(const p of v.pods)near(p.hub.rotation.x,0);
 v.render({steer:.4});
 // A perpendicular de cada roda passa pelo mesmo ponto, sobre a linha da origem.
 const R=131/Math.tan(.4);
 for(const p of v.pods)near(p.x+p.z/Math.tan(p.p.rotation.y),R,.001);
 assert(v.pods[0].p.rotation.y>0&&v.pods[4].p.rotation.y<0);
 assert(v.root.getObjectByName('brasa_volante').rotation.z>0);v.dispose();
});
test('BRASA X6: rampa inclina o chassi e um ressalto move só a roda atingida',()=>{
 const v=createBrasa(new T.Scene()),plane=HEAVY_GROUND.brasa.wheels.map(q=>.1*q.v+.05*q.u+1);
 assert.deepEqual(HEAVY_GROUND.brasa.wheels,BRASA_WHEELS);near(BRASA_BASE,BRASA_WHEELS[0].v);
 v.render({contacts:plane});near(v.root.rotation.x,-Math.atan(.1));near(v.root.rotation.z,Math.atan(.05));
 for(const p of v.pods)near(p.p.position.y,p.r,.2);
 v.render({contacts:[1,1,1.06,1,1,1]});
 const lift=v.pods.map(p=>p.p.position.y-p.r);assert(lift[2]>2&&lift.every((h,i)=>i===2||h<lift[2]-1));v.dispose();
});
test('BRASA X6: pinos do engate coincidem com os implementos do FABSE7',()=>{
 const v=createBrasa(new T.Scene()),pose={x:30,z:18,yaw:.67};v.setAttached(true);
 for(const down of [true,false]){
  for(let i=0;i<60;i++)v.render({...pose,down,dt:.02});
  const a=pinAt(pose,down?-.48:.17,BRASA_HITCH_BACK),b=v.socket.getWorldPosition(new T.Vector3());
  near(a.x,b.x);near(a.z,b.z);assert(down?b.y>.24&&b.y<.27:b.y>.41&&b.y<.45);
 }
 v.dispose();
});
test('BRASA X6: neon em repouso estacionado, pleno com motorista; faróis, ré, freio e alerta',()=>{
 const v=createBrasa(new T.Scene());near(v.state.neon,.78);
 assert(!v.neon.toneMapped&&v.neon.isMeshBasicMaterial);
 for(let i=0;i<20;i++)v.render({occupied:true,dt:.1,lights:2,speed:-1});
 assert(v.state.neon>.9&&v.state.reverse);
 assert.equal(v.root.children.filter(o=>o.isSpotLight&&o.visible).length,2);
 v.render({occupied:true,dt:.1,braking:true});assert(v.state.brake&&!v.state.reverse);
 v.render();assert(!v.root.children.some(o=>o.isSpotLight&&o.visible));v.dispose();
});
test('BRASA X6: nariz longo respeita obstáculos e a saída fica ao lado da cabine',()=>{
 const world={idx:(x,z)=>x+100*z,waterAt:()=>false,publicRoads:{mask:[]}};
 const wall=(i,x,z)=>z>12.3;
 assert(canTractorOccupy(world,20,11,0,wall,true));assert(!canTractorOccupy(world,20,9.5,0,wall,'brasa'));
 assert(canTractorOccupy(world,20,8.8,0,wall,'brasa'));
 const exit=findVehicleExit('brasa',{x:20,z:20,yaw:0},()=>true);near(exit.z,21.33);near(exit.x,18.43);
});
test('BRASA X6: vaga própria na Verts, na escala de uso e com o neon aceso',()=>{
 const [,,,yaw,w,d]=bays.find(([id])=>id==='brasa'),m=showroomModel('brasa');m.rotation.y=yaw;
 const size=new T.Box3().setFromObject(m).getSize(new T.Vector3());
 assert(Math.abs(size.x-w)<.08&&Math.abs(size.z-d)<.08,size.x+' × '+size.z);
 assert(m.children.some(o=>o.material.userData.neon)&&m.children.length<=9);
});
