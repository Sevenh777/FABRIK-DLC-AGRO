import test from 'node:test';
import assert from 'node:assert/strict';
import * as T from 'three';
import {createQ4,Q4_SCALE,Q4_HITCH_BACK} from '../mtz-q4-001.js';
import {CAMP_FLEET,createCampaign} from '../campaign-001.js';
import {pinAt} from '../fabse7-hitch-001.js';
import {VEHICLE_BODY} from '../vehicle-exit-001.js';
import {CONTACTS} from '../tracks-001.js';
import {HEAVY_GROUND} from '../heavy-ground-001.js';
const near=(a,b)=>assert(Math.abs(a-b)<.00001,a+' ≠ '+b);
test('Q4: quatro esteiras, contato sem deslizamento, diferencial e retorno em ré',()=>{
 const v=createQ4(new T.Scene());
 assert.equal(v.pods.length,4);assert(v.stats.triangles<21000&&v.stats.batches<=32);
 const p=v.pods[0],m=new T.Matrix4(),pos=i=>{p.pads.getMatrixAt(i,m);return new T.Vector3().setFromMatrixPosition(m);};
 const index=Array.from({length:p.pads.count},(_,i)=>i).find(i=>pos(i).y<1&&Math.abs(pos(i).z)<10);
 const start=pos(index),bolts=p.bolts.instanceMatrix.array.slice();
 v.render({travel:.01442*Q4_SCALE});near(pos(index).z,start.z-1);
 assert.notDeepEqual(p.bolts.instanceMatrix.array,bolts);
 v.render({travel:-.01442*Q4_SCALE});near(pos(index).z,start.z);
 v.render({travel:7,steer:.5});
 assert(v.root.getObjectByName('q4_volante').rotation.z>0);
 assert(p.distance>v.pods[1].distance);near(p.distance,v.pods[2].distance);
 v.render({travel:-7,steer:.5});
 v.pods.forEach(q=>near(q.distance,0));near(pos(index).z,start.z);
 v.dispose();assert.equal(v.root.parent,null);
});
test('Q4: chassi acompanha a rampa e um ressalto só oscila o conjunto atingido em relação aos outros',()=>{
 const v=createQ4(new T.Scene());
 const contacts=HEAVY_GROUND.q4.wheels.map(q=>.1*q.v+.05*q.u+1);
 v.render({contacts});near(v.root.rotation.x,-Math.atan(.1));near(v.root.rotation.z,Math.atan(.05));
 contacts[0]+=.14;v.render({contacts});
 assert(v.pods[0].p.rotation.x<v.pods[1].p.rotation.x);assert(v.pods[0].p.position.y>v.pods[1].p.position.y);
 v.dispose();
});
test('Q4: hidráulica gradual, nivelamento e posição real dos pinos nas duas alturas',()=>{
 const v=createQ4(new T.Scene()),pose={x:30,z:18,yaw:.67},point=()=>v.socket.getWorldPosition(new T.Vector3());
 v.setAttached(true);v.render(pose);const h=point().y;
 assert(h>.41&&h<.45);
 v.render({...pose,down:true,dt:.05});assert(point().y<h&&point().y>.38);
 for(const down of [true,false]){
  for(let i=0;i<45;i++)v.render({...pose,down,dt:.02});
  const a=pinAt(pose,down?-.48:.17,Q4_HITCH_BACK),b=point();near(a.x,b.x);near(a.z,b.z);
  near(v.socket.rotation.x,-v.lift.rotation.x);
  if(down)assert(b.y>.24&&b.y<.27);else near(b.y,h);
 }
 v.dispose();
});
test('Q4: luzes de serviço, faróis, alerta, ré e freio',()=>{
 const v=createQ4(new T.Scene()),active={occupied:true,dt:.1,lights:2};
 v.render({...active,speed:-1});assert(v.state.reverse&&v.state.flash);
 assert.equal(v.lamps.work.color.getHex(),0xfff9df);
 assert.equal(v.root.children.filter(o=>o.isSpotLight&&o.visible).length,2);
 v.render({...active,speed:0,braking:true});assert(v.state.brake&&!v.state.reverse);
 for(let i=0;i<4;i++)v.render(active);
 assert(!v.state.flash&&!v.state.brake);
 v.render();assert(!v.root.children.some(o=>o.isSpotLight&&o.visible));v.dispose();
});
test('Q4: só o BRASA X6 custa mais e adubo habilitado sem outro veículo aplicador',()=>{
 for(const [id,v] of Object.entries(CAMP_FLEET))if(id!=='q4'&&id!=='brasa')assert(CAMP_FLEET.q4.price>v.price);
 const c=createCampaign({tractor:true,cash:6200});assert(!c.spreads());
 assert(c.buyVehicle('q4',()=>true));assert.equal(c.state().cash,0);assert(createCampaign(c.state()).spreads());
});
test('Q4: tamanho perto do real, com o corpo, os apoios e o rastro acompanhando o modelo',()=>{
 const v=createQ4(new T.Scene());v.root.updateMatrixWorld(true);
 // 1 unidade = 1,86 m (o fazendeiro tem 0,967 de altura e 1,80 m).
 const s=new T.Box3().setFromObject(v.root).getSize(new T.Vector3()).multiplyScalar(1.86);
 assert(s.y>3.7&&s.y<4.1,'altura '+s.y);assert(s.z>5.8&&s.z<7,'comprimento '+s.z);
 const [width,nose,tail]=VEHICLE_BODY.q4,c=v.pods.map(q=>q.p.getWorldPosition(new T.Vector3()));
 for(const q of HEAVY_GROUND.q4.wheels)assert(c.some(p=>Math.abs(p.x-q.u)<.001&&Math.abs(p.z-q.v)<=.4701),'apoio sob a esteira');
 for(const q of CONTACTS.q4)assert(c.some(p=>Math.abs(p.x-q.x)<.01));
 for(const p of c)assert(Math.abs(p.x)<width&&p.z<nose&&p.z>-tail);
 // Os pinos ficam fora do corpo, senão a ré para antes de engatar.
 assert(-pinAt({x:0,z:0,yaw:0},-.48,Q4_HITCH_BACK).z>tail);
 v.dispose();
});
