import {createTractorDrive} from './tractor-drive-001.js?v=003';
import {agroFootprintBlock} from './tractor-collision-001.js?v=009';

// Bicicleta velha: medidas reais em células (1 = 1,86 m). Aro 28, 1,17 m entre eixos.
export const BICYCLE=Object.freeze({
 name:'Bicicleta velha',help:'Não usa combustível nem partida. Mais rápida que andar a pé.',
 wheel:.190,axle:.3139,crank:.0914,
 bottom:Object.freeze([0,.1534,-.0562]), // eixo dos pedais
 steer:Object.freeze([0,.3886,.2055]),tilt:-.2453, // base da caixa de direção e sua inclinação
 saddle:Object.freeze([0,.482,-.185]),
 speed:5.2,push:.55,gear:4.05 // células por segundo; empurrar para trás; avanço por volta do pedal
});
const BODY=[[0,0],[0,.46],[0,-.48],[-.14,.16],[.14,.16]];
export const bicycleClear=(world,x,z,yaw,extra=()=>false)=>
 !agroFootprintBlock(world,x,z,yaw,BODY,(i,a,b)=>world.agroBlockAt(i)||extra(a,b));

export function createBicycleDrive(pose,clear){
 const d=createTractorDrive(pose,clear,{forward:BICYCLE.speed,reverse:BICYCLE.push,wheelbase:2*BICYCLE.axle,steeringLimit:.58,neutralBrake:2.2});
 const s=d.pose;let lean=0,turn=0;
 s.crank=.9;s.pedaling=0;
 return {pose:s,get lean(){return lean;},update(dt,gas,wheel){
  const t=Math.min(.1,Math.max(0,dt)),fast=Math.abs(s.speed);
  // Direção suave em velocidade: o guidão vira menos e a bicicleta deita.
  turn+=(wheel-turn)*(1-Math.exp(-t*9));
  const travel=d.update(t,gas,turn/(1+fast*.72));
  const target=-Math.max(-.34,Math.min(.34,s.steer*fast*fast*.16));
  lean+=(target-lean)*(1-Math.exp(-t*7));
  // Roda livre: o pedal só gira com força para a frente.
  const push=gas>.05&&travel>0?1:0;
  s.pedaling+=(push-s.pedaling)*(1-Math.exp(-t*8));
  s.crank=(s.crank+travel*s.pedaling/BICYCLE.gear*Math.PI*2)%(Math.PI*2);
  return travel;
 }};
}
