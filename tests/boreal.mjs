import test from 'node:test';
import assert from 'node:assert/strict';
import * as T from 'three';
import {createBoreal} from '../boreal-001.js';
import {pinAt} from '../fabse7-hitch-001.js';
import {createCampaign,CAMP_FLEET} from '../campaign-001.js';
import {HEAVY_GROUND} from '../heavy-ground-001.js';
import {showroomModel} from '../verts-stock.js';
import {bays} from '../verts-site.js';
const near=(a,b,eps=.00001)=>assert(Math.abs(a-b)<eps,a+' ≠ '+b);
test('Boreal • esteiras independentes, ré e inclinação do solo',()=>{
 const v=createBoreal(new T.Scene()),m=new T.Matrix4(),p=i=>{v.pads.getMatrixAt(i,m);return new T.Vector3().setFromMatrixPosition(m);};
 assert.equal(v.pads.count,104);assert(v.stats.batches<=18&&v.stats.triangles<22000);
 const i=Array.from({length:52},(_,j)=>j).find(j=>p(j).y<2&&Math.abs(p(j).z)<10);
 const initial=p(i);
 v.render({travel:.05});near((initial.z-p(i).z)*.01442,.05);
 v.render({travel:-.05});near(initial.z,p(i).z);
 v.render({travel:1,steer:.5});assert(v.pods[0].distance>v.pods[1].distance);
 const contacts=HEAVY_GROUND.boreal.wheels.map(({u,v})=>.1*v+.05*u+1);
 v.render({contacts,occupied:true,braking:true,speed:-2});
 near(v.root.rotation.x,-Math.atan(.1),.001);near(v.root.rotation.z,Math.atan(.05),.001);
 assert(v.state.reverse&&v.state.brake);v.dispose();assert(!v.root.parent);
});
test('Boreal • carroceria, engate, preço, restauração e Verts',()=>{
 const v=createBoreal(new T.Scene()),p={x:8,z:7,yaw:1.51};
 v.setAttached(true);
 for(const down of [true,false]){
  v.render({...p,down});const pin=pinAt(p,down?-.48:.17),q=v.socket.getWorldPosition(new T.Vector3());
  near(q.x,pin.x);near(q.z,pin.z);
 }
 const c=createCampaign({tractor:true,cash:5400});
 assert(!c.buyVehicle('boreal',()=>false));assert(c.buyVehicle('boreal',()=>true));
 assert.equal(c.state().cash,0);assert(createCampaign(c.state()).owns('boreal'));
 assert(c.spreads());assert(CAMP_FLEET.q4.price>CAMP_FLEET.boreal.price);
 const m=showroomModel('boreal'),[,,,yaw,w,d]=bays.find(([id])=>id==='boreal');
 m.rotation.y=yaw;const box=new T.Box3().setFromObject(m),size=box.getSize(new T.Vector3());
 near(size.x,w,.06);near(size.z,d,.06);near(box.min.y,0,.01);v.dispose();
});
