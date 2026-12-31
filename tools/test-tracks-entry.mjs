// Rastros: cada veículo marca o chão debaixo das próprias rodas, dentro do limite, e nada vai para o save.
import assert from 'node:assert/strict';
import {readFileSync,writeFileSync,unlinkSync} from 'node:fs';
import {entry,key,storage} from './sandbox-harness.mjs';
writeFileSync(entry,readFileSync(entry,'utf8')+'\nexport const rastros={tick:()=>updateTracks(),get wheels(){return wheelTracks;},get feet(){return footTracks;},list:()=>walkingVehicles(),get cart(){return compactHaul.trailer;}};');
try{
 storage.set(key,'sandbox-anterior');location.search='?visita=pequeno';
 const g=await import(entry.href+'?rastros'),{earth,world,rastros:r}=g,{CONTACTS}=await import('../tracks-001.js');
 r.tick();assert.equal(r.wheels.state().serial,0,'parados não marcam');
 // Faixa de grama, plana e livre.
 let spot=null;const {trackAt}={trackAt:(x,z)=>g.canWalk(x,z)&&!g.farm.contains(world.idx(Math.round(x),Math.round(z)))&&!((g.riverTrial?.depth(x,z)??0)>0)&&Math.abs(earth.height(x,z))<.05};
 for(let z=20;z<world.H-20&&!spot;z++)for(let x=12;x<world.W-12&&!spot;x++){let ok=true;for(let a=-5;a<=5&&ok;a++)for(let b=-6;b<=6&&ok;b++)ok=trackAt(x+a,z+b);if(ok)spot={x,z};}
 assert(spot,'faixa livre');
 const marks=since=>{const d=r.wheels.mesh.geometry.attributes.position.data.array,out=[];for(let i=0;i<d.length;i+=28)if(d[i+6]>0&&d[i+5]>since)out.push([0,7,14,21].map(k=>[d[i+k],d[i+k+2]]));return out;};
 const seen=[];
 for(const {id,pose} of [...r.list(),{id:'trailer',pose:r.cart}]){
  if(id==='meca'||id==='plane')continue;
  const list=CONTACTS[id];assert(list,'sem contatos: '+id);
  const home={x:pose.x,z:pose.z,yaw:pose.yaw},root=id==='tractor'?g.tractor.root:null,since=()=>r.wheels.state().serial;
  const put=(x,z,yaw)=>{Object.assign(pose,{x,z,yaw});if(root){root.position.x=x;root.position.z=z;root.rotation.y=yaw;}};
  put(spot.x,spot.z-1.5,0);r.tick();const from=since();
  for(let i=1;i<=60;i++){put(spot.x,spot.z-1.5+i*.05,0);r.tick();}
  const m=marks(from);assert(m.length>=list.length*2,id+': '+m.length+' marcas');
  for(const c of list){const own=m.filter(q=>q.every(p=>Math.abs(p[0]-spot.x-c.x)<=c.w/2+.02));assert(own.length>=2,id+' sem faixa em x '+c.x);
   const end=Math.max(...own.flat().map(p=>p[1]));assert(end>=spot.z+1.5+c.z-.06,id+': rastro ficou para trás');}
  put(home.x,home.z,home.yaw);r.tick();seen.push(id);
 }
 assert(seen.length>=14,seen.join());assert(r.wheels.state().live<=r.wheels.state().capacity);
 g.save();assert(!/rastro|track(s|Marks)"/i.test(storage.get(g.AGRO_SAVE_KEY)??''));
 console.log('Rastros: passou — '+seen.join(', '));
}finally{unlinkSync(entry);}
process.exit(0);
