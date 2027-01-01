import * as T from 'three';
import {buildCompactImplement} from './compact-implements-001.js?v=001';

// Par de implementos do trator pequeno e do MK II. Ficam no chão onde o jogador soltar, sem marcação no terreno.
export function createFarmImplementModels(scene){
 const root=new T.Group(),kit={};root.name='Implementos agrícolas';scene.add(root);
 for(const id of ['plow','seed']){kit[id]=buildCompactImplement(id);root.add(kit[id].group);}
 function render(implementsState,pose,dt=.05,travel=0){
  for(const id of implementsState.ids){
   const def=kit[id],q=implementsState.getPos(id,pose),on=implementsState.attached===id;
   def.group.visible=!!q;if(!q)continue;
   def.group.position.set(q.x,0,q.z);def.group.rotation.y=q.yaw;
   def.stands.visible=!on;
   const angle=on?(implementsState.lowered?-.035:.28):0;
   def.lift.rotation.x+=(angle-def.lift.rotation.x)*Math.min(1,dt*10);
   if(on&&implementsState.lowered)def.spin+=travel/def.radius;
   for(const d of def.rollers)d.rotation.x=def.spin;
  }
 }
 return {root,kit,render};
}
