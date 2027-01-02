import * as T from 'three';
import {implementParts} from './fabse7-parts-001.js?v=003';

export function buildPlow(){
 const root=new T.Group(),deck=new T.Group(),rollers=[];
 root.name='FABSE7 · Arado de sete hastes';deck.name='Quadro basculante';root.add(deck);
 const green=0x347943,light=0x54974a,dark=0x1a432e,iron=0x343f44,rubber=0x202429,
  steel=0x8a9495,bright=0xccd2cb,amber=0xf4b625,red=0xc72723;
 const {add,box,hub,link,mast,finish}=implementParts(root),pi=Math.PI;
 mast(green,light,dark,amber,steel,bright);
 // Hinge behind the mast lets gauge wheels follow changes of grade.
 deck.position.z=-14;
 for(const z of [-3,-24]){
  box(deck,green,0,0,z,150,4.8,5);
  box(deck,light,0,2.5,z,150,.38,4.8);
  for(const s of [-1,1])box(deck,dark,75*s,0,z,1.2,5.6,5.8);
 }
 for(const x of [-65,-32,-10,10,32,65]){
  box(deck,green,x,0,-13,3.3,4,29.6);
  for(const z of [-3,-24]){
   box(deck,dark,x,2.85,z,5,.48,5);
   for(const s of [-1,1])add(deck,bright,new T.CylinderGeometry(.65,.65,.8,6),x+1.35*s,3.4,z);
  }
 }
 for(const s of [-1,1]){
  link(deck,light,[12*s,2,0],[48*s,2,-24],2,2.6);
  // Reflectors, end plates and adjustable depth wheels.
  box(deck,iron,69*s,4,-27,11,6,1.5);
  for(let k=0;k<4;k++)box(deck,k%2?bright:red,69*s+2.45*k-3.65,4,-27.85,2.45,4.8,.32);
  box(deck,amber,69*s,7.4,-27,7,.8,1.5);
  link(deck,iron,[65*s,1,-18],[74*s,-12,-31],2.5);
  const tire=new T.Group();tire.name='Roda de profundidade';tire.position.set(s*76,-12,-30);
  deck.add(tire);rollers.push({part:tire,r:7.2});
  hub(tire,rubber,0,0,0,7.2,6,18);hub(tire,amber,0,0,0,4.2,6.4,14);hub(tire,iron,0,0,0,1.75,7.4);
  for(let j=0;j<5;j++)hub(tire,bright,s*3.42,2.65*Math.sin(j*2*pi/5),2.65*Math.cos(j*2*pi/5),.42,.55,6);
 }
 // Seven sprung standards, curved shanks and replaceable swept shares.
 const shaft=new T.Group();shaft.name='Discos de corte';shaft.position.set(0,-11,-6);
 deck.add(shaft);rollers.push({part:shaft,r:8.2});
 for(let i=-3;i<=3;i++){
  const x=i*22;
  box(deck,dark,x,.4,-23,6,6,7.7);
  hub(deck,steel,x,.5,-24,1.55,7.8,8);
  link(deck,iron,[x,0,-24],[x,-9,-29],3,4);
  link(deck,iron,[x,-8,-29],[x,-16,-25],3,4);
  link(deck,steel,[x,-15,-26],[x,-19,-19],4,1.7);
  for(const s of [-1,1]){
   link(deck,steel,[x,-18,-20],[x+s*9,-16,-27],3.2,1.4);
   link(deck,bright,[x,-19,-19],[x+s*9,-17,-26],1.3,1.1);
  }
  link(deck,dark,[x,0,-3],[x,7,-20],1.8);
  for(let j=0;j<7;j++)add(deck,amber,new T.CylinderGeometry(1.66,1.66,.94,8).rotateX(-1.18),x,2.1+j*.55,-8-j*1.36);
  link(deck,iron,[x,7,-20],[x,0,-25],2.25);
  // Dish-shaped coulter with a polished cutting edge.
  link(deck,green,[x-2,0,-3],[x-2,-11,-6],1.6);
  hub(shaft,bright,x,0,0,8.2,.62,16);
  hub(shaft,iron,x,0,0,7.5,1.08,16);
  hub(shaft,steel,x,0,0,2.3,5.2,10);
  hub(shaft,dark,x,0,0,1.1,6,6);
 }
 return {root,deck,rollers,dispose:finish()};
}
