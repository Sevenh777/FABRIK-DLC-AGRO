import test from 'node:test';
import assert from 'node:assert/strict';
import * as T from 'three';
import {makeCampaignHome} from '../campaign-home-model-001.js';
import {CABIN,HOME_INTERACTIONS,houseBlocks} from '../campaign-arrival-001.js';

const site={x:0,z:0,yaw:0,c:1,s:0},build=()=>{const home=makeCampaignHome(new T.Scene(),site);home.updateMatrixWorld(true);return home;};
const each=(o,fn)=>{const v=new T.Vector3();o.traverse(m=>{if(!m.isMesh)return;const p=m.geometry.attributes.position;for(let i=0;i<p.count;i++)fn(v.fromBufferAttribute(p,i).applyMatrix4(m.matrixWorld));});};
test('interior da cabana: por onde se anda não há móvel no caminho',()=>{
 const inside=build().getObjectByName('Interior da cabana');
 each(inside,v=>{
  const up=v.y-CABIN.floor-.025;if(up<.05||up>1.35)return;
  // Folga de um palmo para as peças rasas presas às paredes e para a borda dos móveis.
  const free=[[0,0],[.16,0],[-.16,0],[0,.16],[0,-.16]].every(([a,b])=>!houseBlocks(site,v.x+a,v.z+b));
  assert(!free,'solto em '+[v.x,up,v.z].map(n=>n.toFixed(2)).join());
 });
});
test('interior da cabana: ferramentas no painel, sob o marcador, e baú no lugar de sempre',()=>{
 const home=build(),box=n=>new T.Box3().setFromObject(home.getObjectByName(n),true),t=box('Ferramentas no suporte'),c=box('Baú de sementes'),{tools,seeds}=HOME_INTERACTIONS;
 assert(t.min.z>-1.66&&t.max.z<-1.38,'encostadas na parede');assert(t.min.x<tools.x&&t.max.x>tools.x,'o marcador cai sobre elas');assert(t.min.y>CABIN.floor+.3&&t.max.y<1.75);
 assert(Math.abs((c.min.x+c.max.x)/2-seeds.x)<.06&&Math.abs((c.min.z+c.max.z)/2-seeds.z)<.06);
});
test('interior da cabana: guia esconde ferramentas e sementes, abre o baú e longe da casa os móveis somem',()=>{
 const home=build(),{setKit,setNear}=home.userData,o=n=>home.getObjectByName(n);
 setKit({tools:false,seeds:false});assert(o('Ferramentas no suporte').visible&&o('Sementes de trigo').visible);assert.equal(o('Tampa articulada').rotation.x,0);
 const shut=new T.Box3().setFromObject(o('Tampa articulada'),true).max.y;
 setKit({tools:true,seeds:true});home.updateMatrixWorld(true);assert(!o('Ferramentas no suporte').visible&&!o('Sementes de trigo').visible);
 const open=new T.Box3().setFromObject(o('Tampa articulada'),true);assert(open.max.y>shut+.15);assert(open.max.x<1.86,'a tampa aberta não fura a parede');
 setNear(false);assert(!o('Interior da cabana').visible);assert(home.visible);setNear(true);assert(o('Interior da cabana').visible);
});
test('cabana: a folha da porta gira sem atravessar corrimão, barril ou lampião da varanda',()=>{
 const home=build(),door=home.getObjectByName('Porta da cabana'),shell=[],v=new T.Vector3();
 each({traverse:fn=>home.traverse(o=>{if(o.name==='Casca da cabana')fn(o);})},p=>{if(p.z>1.84&&p.z<2.6&&p.x>-.6&&p.x<1.5&&p.y>.345&&p.y<1.88)shell.push(p.clone());});
 assert(shell.length>200);
 for(let i=0;i<30;i++){
  home.userData.moveDoor(true,.02);home.updateMatrixWorld(true);
  for(const p of shell){v.copy(p);door.worldToLocal(v);assert(!(v.x>-.872&&v.x<0&&v.y>0&&v.y<1.40&&Math.abs(v.z)<.02),'bate em '+p.toArray().map(n=>n.toFixed(2)).join());}
 }
 assert.equal(home.userData.doorOpen(),1);
});
test('cabana: casca fecha a vista quando os móveis não são desenhados e mantém porta e janelas vazadas',()=>{
 const home=build();home.userData.setNear(false);const ray=new T.Raycaster(),hit=(a,b)=>{ray.set(new T.Vector3(...a),new T.Vector3(...b).sub(new T.Vector3(...a)).normalize());return ray.intersectObject(home,true).filter(h=>h.object.visible&&h.object.name==='Casca da cabana')[0];};
 // Pela janela da frente se vê o fundo escuro da parede de trás, não a paisagem.
 const back=hit([-1.13,1.1,4],[-1.13,1.1,0]);assert(back&&back.point.z<-1.5,'fundo em '+back?.point.z);
 for(const i of home.children)if(i.name==='Porta da cabana')i.visible=false;
 const through=hit([.05,1.0,4],[.05,1.0,0]);assert(through&&through.point.z<-1.5,'vão da porta livre');
});
