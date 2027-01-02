import test from 'node:test';
import assert from 'node:assert/strict';
import * as T from 'three';
import {rodPose,ROD,ELBOW} from '../pesca-visual-001.js';
import {makePose} from '../fazendeiro-corpo-001.js';
// Tronco do fazendeiro medido no modelo, em células: meia largura .135 e meia fundura .11, da cintura ao peito.
const inside=(x,z)=>Math.hypot(x/.135,z/.11)<.93;
test('mão e cabo da vara ficam fora do tronco em toda a pescaria',()=>{
 const states=[];for(let t=0;t<=1.5;t+=.05)states.push({phase:'cast',t});for(let t=0;t<=.35;t+=.05)states.push({phase:'hook',t});
 for(let k=0;k<=1;k+=.1)states.push({phase:'reel',t:1,tension:k,fish:{fight:.7}});for(let t=0;t<=3;t+=.1)states.push({phase:'catch',t});for(const t of [0,.2,.6,1.2])states.push({phase:'lost',t});states.push({phase:'wait',t:1},{phase:'bite',t:1});
 for(const s of states)for(const time of [0,1.2,3.6]){
  const [x,y,z,up,turn]=rodPose(s,time).pose;
  for(const along of [0,-ROD.butt*.5,-ROD.butt]){const px=x+Math.sin(turn)*Math.cos(up)*along,pz=z+Math.cos(turn)*Math.cos(up)*along;assert(!inside(px,pz),`${s.phase} ${s.t.toFixed(2)} ${along}: ${px.toFixed(3)}, ${pz.toFixed(3)}`);}
 }
});
test('o cotovelo vai para o lado pedido, e sem pedido fica onde a animação deixou',()=>{
 const model=new T.Group();for(const s of ['D','E']){let at=model;for(const [n,y] of [['braco_',0],['antebraco_',-.17],['mao_',-.14],['pega_',-.05]]){const b=new T.Bone();b.name=n+s;b.position.y=y;at.add(b);at=b;}model.getObjectByName('antebraco_'+s).rotation.x=-.2;}
 const pose=makePose(model),goal=new T.Vector3(0,-.16,.16),palm=new T.Vector3(),elbow=new T.Vector3(),free=new T.Vector3();
 model.updateMatrixWorld(true);pose.reach('D',goal);model.getObjectByName('antebraco_D').getWorldPosition(free);assert(Math.abs(free.x)<.01);pose.undo();model.updateMatrixWorld(true);
 pose.reach('D',goal,undefined,1,new T.Vector3(...ELBOW.D).normalize());model.getObjectByName('antebraco_D').getWorldPosition(elbow);model.getObjectByName('pega_D').getWorldPosition(palm);
 assert(elbow.x<-.05,'para fora, à direita do corpo');assert(palm.distanceTo(goal)<.002,'a palma continua no cabo');
});
