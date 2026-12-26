import test from 'node:test';
import assert from 'node:assert/strict';
import {Scene,Vector3} from 'three';
import {createMedium,LOCK} from '../medium-fabse7-001.js';

function setup(){
 const m=createMedium(new Scene());
 const step=p=>m.render({x:0,z:0,dt:1/30,occupied:true,...p});
 step({});
 return {m,step};
}

test('FABSE7 · eixo dianteiro oscila, eixo traseiro inclina o chassi e cabine amortece',()=>{
 const {m,step}=setup();
 step({contacts:[0,.16,0,0]});
 assert(m.axle.rotation.z>.1);assert.equal(m.root.rotation.z,0);
 assert(m.root.rotation.x<0&&m.cabin.position.y<0);
 for(let i=0;i<90;i++)step({contacts:[0,.16,0,0]});
 assert(Math.abs(m.cabin.position.y)<.001);
 step({contacts:[0,0,.15,0]});
 assert(m.root.rotation.z<0&&m.axle.rotation.z>0);
 step({contacts:[0,0,0,0]});
 assert.equal(m.axle.rotation.z,0);
 assert(m.eye(new Vector3()).y>1);
 m.dispose();
});
test('FABSE7 · quatro cubos duplos, batentes e marcha a ré',()=>{
 const {m,step}=setup();
 assert.equal(m.drive.length,4);
 step({travel:.18,steer:1});
 for(const w of m.drive){
  assert(w.wheel.rotation.x>0);
  assert(w.front?w.hub.rotation.y>0&&w.hub.rotation.y<=LOCK:w.hub.rotation.y===0);
 }
 step({travel:-.18,steer:1});
 assert(m.drive.every(w=>Math.abs(w.wheel.rotation.x)<1e-7));
});
test('FABSE7 · faróis, trabalho, freio, ré, alerta e desligamento',()=>{
 const {m,step}=setup();
 const head=m.root.getObjectByName('faróis'),rear=m.root.getObjectByName('luz de trabalho');
 assert(!head.visible&&!rear.visible&&m.state.flash);
 step({lights:1,speed:2,warning:false});assert(head.visible&&!rear.visible&&!m.state.flash);
 step({lights:2,speed:2});assert(head.visible&&rear.visible&&!m.state.brake);
 step({speed:1.6,braking:true});assert(m.state.brake&&!m.state.reverse);
 for(let i=0;i<10;i++)step({speed:-1});
 assert(m.state.reverse&&!m.state.brake&&rear.visible&&!m.state.flash);
 step({occupied:false,lights:2,speed:-1});assert(!head.visible&&!rear.visible&&!m.state.flash&&!m.state.reverse);
});
test('FABSE7 · engate vazio, curso progressivo, travas e pino independente',()=>{
 const {m,step}=setup();
 assert.equal(m.socket.children.length,0);
 const pin=m.towPoint(new Vector3()),height=()=>m.socket.getWorldPosition(new Vector3()).y;
 const high=height();step({down:true});const middle=height();
 for(let i=0;i<25;i++)step({down:true});
 assert(high>middle&&middle>height()&&height()>.12);
 m.setAttached(true);
 for(let i=0;i<25;i++)step({});
 assert(m.lift.getObjectByName('trava do engate').rotation.x>1);
 assert(m.towPoint(new Vector3()).distanceTo(pin)<1e-6);
 m.setAttached(false);
 for(let i=0;i<25;i++)step({});
 assert.equal(m.lift.getObjectByName('trava do engate').rotation.x,0);
});
