// Peso: um implemento solto é empurrado e sai do caminho; só para o trator se estiver preso contra algo firme.
import assert from 'node:assert/strict';
import {readFileSync,writeFileSync,unlinkSync} from 'node:fs';
import {entry,els,key,storage} from './sandbox-harness.mjs';
writeFileSync(entry,readFileSync(entry,'utf8')+'\nexport {compactHaul,compactRack,compactDrive,moveCompact,startCompact,moveTractor,coastTick,impactBodies,leave,vehiclePose,ignition};');
const career=process.argv[2]==='carreira';
try{
 storage.set(key,'sandbox-anterior');location.search=career?'?modo=carreira&visita=chegada':'?visita=pequeno';
 const g=await import(entry.href+'?peso'),{earth,world}=g;
 if(career)g.finishArrival();else g.leave();
 // Faixa plana e vazia, longe de outros corpos.
 let spot=null;const bodies=g.impactBodies(null);
 for(let z=20;z<world.H-20&&!spot;z++)for(let x=12;x<world.W-12&&!spot;x++){
  let ok=!bodies.some(t=>Math.abs(t.pose.x-x)<8&&Math.abs(t.pose.z-z)<13);
  for(let a=-4;a<=4&&ok;a++)for(let b=-8;b<=8&&ok;b++)ok=g.canWalk(x+a,z+b)&&!((g.riverTrial?.depth(x+a,z+b)??0)>0)&&Math.abs(earth.height(x+a,z+b)-earth.height(x,z))<.25;
  if(ok)spot={x,z};
 }
 assert(spot);
 const at=id=>g.impactBodies(null).find(t=>t.id===id)?.pose;
 const put=(id,p)=>{const [h,k]=id.split(':');
  if(h==='small'||h==='big')Object.assign((h==='small'?g.compactRack:g.largeRack).getPos(k),p);
  else{const v=g.campAux[h];v.fab.shiftParked(v.fab.items.find(i=>i.id===k),{...p});}};
 const pose=id=>id==='tractor'?g.tractorDrive.pose:id==='compact'?g.compactDrive.pose:g.campAux[id].controller.pose;
 // Quem sai da faixa volta para a própria vaga.
 const homes={};let drive;const board=async(id,z)=>{
  const p={x:spot.x,z:spot.z+z,yaw:0};
  if(g.mode!==id){
   if(g.mode!=='map'){const last=g.mode;if(!career)drive(last,'',40);g.leave();if(homes[last])Object.assign(g.vehiclePose(last),homes[last]);}
   // A carretinha fica fora da faixa.
   if(id==='compact'){if(g.compactHaul.attached)g.compactHaul.hitch();Object.assign(g.compactHaul.trailer,{x:spot.x+30,z:spot.z});}
   if(id==='old'){const o=g.campAux.old.pose;g.startWalk({x:o.x+1.1,z:o.z,yaw:0,pitch:0});}else{homes[id]={...g.vehiclePose(id)};Object.assign(g.vehiclePose(id),p);}
   if(id==='tractor')g.startTractor();else if(id==='compact')g.startCompact();else await g.startAux(id);
   assert.equal(g.mode,id);
  }
  if(id==='old')Object.assign(g.campAux.old,{engine:true,crank:0,failIn:0,stallIn:1e9});
  return Object.assign(pose(id),p,{speed:0,steer:0});
 };
 drive=(id,k,n=180)=>{const keys=new Set([k]);for(let i=0;i<n;i++){(id==='tractor'?g.moveTractor:id==='compact'?g.moveCompact:g.moveAux)(1/60,keys);g.coastTick(1/60);}};
 const fleet=career?['old']:['compact','tractor','medium','q4','brasa','tracked','grader','backhoe'];
 const tools=career?['old:oldPlow','old:oldSeed','old:oldHarvest']:['small:plow','big:seed','medium:plow','medium:seed','medium:fertilizer'];
 let runs=0,worst=1;
 for(const id of fleet){
  const from=id==='grader'||id==='backhoe'?3:4;
  const free={};for(const dir of [1,-1]){const p=await board(id,-from*dir),z=p.z;drive(id,dir>0?'up':'down');free[dir]=Math.abs(p.z-z);assert(free[dir]>3,id+' anda livre');}
  for(const tool of tools)for(const dir of [1,-1])for(const [yaw,off] of [[0,0],[Math.PI/2,0],[Math.PI,.75],[.8,.75]]){
   // De ré e alinhado ao próprio implemento é engate, não empurrão.
   if(dir<0&&!yaw)continue;
   const home={...at(tool)},p=await board(id,-from*dir),z=p.z;
   put(tool,{x:spot.x+off+Math.sin(yaw)*.7,z:spot.z+Math.cos(yaw)*.7,yaw});
   const was={...at(tool)};drive(id,dir>0?'up':'down');
   const ratio=Math.abs(p.z-z)/free[dir],label=[id,tool,dir,yaw.toFixed(1),off].join(' ');
   assert(ratio>(id==='compact'?.5:.65),label+' travou em '+ratio.toFixed(2));
   assert(Math.abs(p.speed)>.5,label+' parou');
   if(!off)assert(Math.hypot(at(tool).x-was.x,at(tool).z-was.z)>.3,label+' não empurrou');
   const body=g.impactBodies(null).find(t=>t.id===tool);let inside=0;
   for(let u=-.4;u<=.41;u+=.1)for(let v=-.6;v<=.61;v+=.1)if(body.contains(p.x+u,p.z+v))inside++;
   assert.equal(inside,0,label+' atravessou');
   assert.equal(p.x.toFixed(3),spot.x.toFixed(3),label+' não sai do rumo');
   put(tool,home);runs++;worst=Math.min(worst,ratio);
  }
 }
 if(!career){
  // Fila: o implemento da frente leva o de trás junto.
  const p=await board('tractor',-5);put('small:plow',{x:spot.x,z:spot.z,yaw:0});put('medium:plow',{x:spot.x,z:spot.z+2.6,yaw:0});
  drive('tractor','up',110);assert(p.z>spot.z-1&&at('small:plow').z>spot.z+1&&at('medium:plow').z>spot.z+3);
  // Mineiro: 155 t não param num arado.
  drive('tractor','',40);g.leave();await g.startAux('mineHauler');g.ignition();g.frames(90);
  const m=pose('mineHauler'),z=m.z;put('small:plow',{x:m.x,z:m.z+8,yaw:.6});const w={...at('small:plow')};
  for(let i=0;i<240;i++){g.moveAux(1/60,new Set(['up']));g.coastTick(1/60);}
  assert(m.z-z>2.5&&at('small:plow').z-w.z>.5,'caminhão mineiro empurra o arado '+(m.z-z).toFixed(2));
 }
 if(career)assert.equal(storage.get(key),'sandbox-anterior');
 console.log('Peso'+(career?' na Carreira':'')+': '+runs+' contatos, menor avanço '+Math.round(worst*100)+'% da pista livre.');
}finally{unlinkSync(entry);}
