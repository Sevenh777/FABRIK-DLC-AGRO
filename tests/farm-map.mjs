import test from 'node:test';
import assert from 'node:assert/strict';
import {mapView,edgePoint,guideAngle,distanceText,spreadPins,bindMapTab} from '../farm-map-001.js';

test('Mapa · janela não sai do terreno, toque volta à célula certa e lugar distante encosta na borda',()=>{
 for(const [x,z] of [[96,96],[0,0],[191,4]]){
  const v=mapView({x,z},62,340,192,192);
  assert(v.x({x:-.5})<=1e-9&&v.x({x:191.5})>=340-1e-9&&v.y({z:-.5})<=1e-9&&v.y({z:191.5})>=340-1e-9);
  const q=v.cell(v.x({x:40}),v.y({z:77}));assert(Math.abs(q.x-40)<1e-9&&Math.abs(q.z-77)<1e-9);
 }
 const v=mapView({x:96,z:96},62,340,192,192),far=edgePoint(v,{x:190,z:96},15),near=edgePoint(v,{x:98,z:90},15);
 assert(far.outside&&Math.abs(far.x-325)<1e-9&&Math.abs(far.y-170)<1e-9);assert(!near.outside&&near.x>170&&near.y<170);
});
test('Mapa · a seta aponta para o lado certo e a distância sai em metros',()=>{
 const me={x:10,z:10},north={x:0,z:-1};
 assert.equal(guideAngle(me,north,{x:10,z:0}),0);
 assert(Math.abs(guideAngle(me,north,{x:20,z:10})-Math.PI/2)<1e-9);
 assert(Math.abs(guideAngle(me,north,{x:0,z:10})+Math.PI/2)<1e-9);
 assert(Math.abs(guideAngle(me,{x:1,z:0},{x:10,z:20})-Math.PI/2)<1e-9);
 assert.equal(distanceText(35),'65 m');assert.equal(distanceText(135),'250 m');assert.equal(distanceText(.1),'5 m');
});
test('Mapa · lugares vizinhos não se cobrem nem saem do quadro',()=>{
 const pins=spreadPins([[20,20],[20,20],[23,21],[18,25],[2,2]].map(([x,y])=>({x,y,r:12})),300);
 for(const [i,a] of pins.entries()){assert(a.x>=14-1e-9&&a.y>=14-1e-9);for(const b of pins.slice(0,i))assert(Math.hypot(a.x-b.x,a.y-b.y)>24);}
});
test('Mapa · a aba abre puxando, fecha empurrando e alterna no toque',()=>{
 const on={},tab={style:{},addEventListener:(n,f)=>on[n]=f};let open=false;
 bindMapTab(tab,{isOpen:()=>open,setOpen:v=>open=v});
 const drag=d=>{on.pointerdown({clientX:100});on.pointermove({clientX:100+d});on.pointerup({clientX:100+d});on.click({});};
 drag(60);assert(open);drag(50);assert(open);drag(-40);assert(!open);
 drag(12);assert(open,'dedo que treme ainda é toque');drag(0);assert(!open);drag(0);assert(open);
});
