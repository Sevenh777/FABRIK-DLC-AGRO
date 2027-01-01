import {unlit} from '../unlit-001.js?v=001';
import * as T from 'three';
import {companySites} from './village-roads-001.js?v=007';
import {TIMBER_REGION} from './timber-site-001.js?v=004';
import {createTimber} from './timber-inc-001.js?v=005';
import {FERRUM_ID,selectFerrumFit,selectFerrumSign} from './ferrum-site-001.js?v=002';
import {createFerrum} from './ferrum-inc-001.js?v=002';
const accents={0:0xc49044,1:0x47a491,2:0x995447,3:0xa57c4e,5:0xe8b84d,6:0x5a9da1,7:0x637ac2,8:0xb47d78};
import {buildRoadSurface,roadGrain} from './road-surface-001.js?v=003';
export function createVillageScenery(scene){
 const root=new T.Group();root.name='village_roads';scene.add(root);
 const {data,width,height}=roadGrain();
 const grain=new T.DataTexture(data,width,height,T.RGBAFormat);
 grain.wrapT=T.RepeatWrapping;grain.magFilter=T.LinearFilter;grain.minFilter=T.LinearMipmapLinearFilter;
 grain.colorSpace=T.SRGBColorSpace;grain.generateMipmaps=true;grain.anisotropy=4;grain.needsUpdate=true;
 const ground=new T.MeshStandardMaterial({map:grain,vertexColors:true,alphaTest:.42,roughness:.97,polygonOffset:true,polygonOffsetFactor:-1});
 const verge=unlit(new T.MeshBasicMaterial({vertexColors:true,transparent:true,alphaTest:.018,side:T.DoubleSide}));
 verge.forceSinglePass=true;
 let coverage=null,surfaces=null,roadMask=null;
 const cube=new T.BoxGeometry(),parts=new T.MeshStandardMaterial({roughness:.86});
 let current=null,ferrum=null,activeFit=null,timber=null;
 function syncFerrum(core){
  const plan=core.publicRoads,site=plan?.sites.find(p=>p.id===FERRUM_ID);
  const fit=site&&(selectFerrumFit(core,site,plan)||selectFerrumSign(core,site,plan));
  if(!fit){if(activeFit)ferrum.detach();activeFit=null;return;}
  if(!ferrum)ferrum=createFerrum(scene);
  const key=[fit.x,fit.z,fit.yaw,!!fit.only,...(fit.approach||[]).map(p=>p.x+','+p.z)].join('|');
  if(key!==activeFit?.key)ferrum.setPose(fit);
  fit.key=key;
  activeFit=fit;
 }
 function sign(name,color){
  if(typeof document==='undefined')return null;
  const canvas=document.createElement('canvas');canvas.width=384;canvas.height=84;
  const c=canvas.getContext('2d');if(!c)return null;
  c.fillStyle='#202a26';c.fillRect(0,0,384,84);
  c.fillStyle='#'+color.toString(16).padStart(6,'0');c.fillRect(0,0,384,8);
  c.font='bold 30px sans-serif';c.textAlign='center';c.fillStyle='#eee3ca';c.fillText(name,192,53,354);
  const tex=new T.CanvasTexture(canvas);tex.colorSpace=T.SRGBColorSpace;
  const m=new T.SpriteMaterial({map:tex,depthWrite:false}),label=new T.Sprite(m);label.scale.set(4.4,.96,1);return label;
 }
 // UV1 indexes the editable cells independently of the repeating tire marks.
 function refreshMask(){
  if(!coverage)return;
  const bytes=coverage.image.data;
  for(let i=0;i<roadMask.length;i++)bytes[i*2+1]=roadMask[i]?255:0;
  // The late driveway can cover cells already cleared in an older game.
  if(surfaces)for(const i of surfaces.snapshot())bytes[i*2+1]=0;
  coverage.needsUpdate=true;
 }
 function fitTerrain(plot,height){
  if(!height)return;
  for(const m of root.children){
   const {rest}=m.userData;if(!rest)continue;
   const g=m.geometry,{center,radius}=g.boundingSphere;
   if(plot&&(center.x+radius<plot.x-2||center.z+radius<plot.z-2||
     center.x-radius>plot.x+plot.width+2||center.z-radius>plot.z+plot.depth+2))continue;
   const pos=g.attributes.position,uv=m.material===verge?g.attributes.uv1:null;
   let lastX,lastZ,dy,changed=false;
   for(let k=0;k<pos.count;k++){
    // Move each whole plant with its root. A cut next to it must not stretch its leaves.
    const x=uv?uv.getX(k)*coverage.image.width-.5:pos.getX(k);
    const z=uv?uv.getY(k)*coverage.image.height-.5:pos.getZ(k);
    if(plot&&(x<plot.x-2||x>plot.x+plot.width+2||z<plot.z-2||z>plot.z+plot.depth+2))continue;
    if(x!==lastX||z!==lastZ){dy=height(x,z);lastX=x;lastZ=z;}
    const y=Math.fround(rest[k]+dy);
    if(pos.getY(k)!==y){pos.setY(k,y);changed=true;}
   }
   if(!changed)continue;
   pos.needsUpdate=true;
   if(m.material===ground)g.computeVertexNormals();
   g.computeBoundingSphere();
  }
 }
 function rebuildRoads(core,apron,gate,edits,height){
  for(const m of [...root.children])if(m.userData.terrain){
   root.remove(m);m.geometry.dispose();
  }
  coverage?.dispose();surfaces=edits;roadMask=core.publicRoads.mask;
  coverage=new T.DataTexture(new Uint8Array(core.W*core.H*2),core.W,core.H,T.RGFormat);
  coverage.channel=1;refreshMask();
  for(const mat of [ground,verge]){mat.alphaMap=coverage;mat.needsUpdate=true;}
  for(const c of buildRoadSurface(core,apron,gate)){
   const g=new T.BufferGeometry();
   g.setAttribute('position',new T.Float32BufferAttribute(c.points,3));
   if(c.detail)g.setAttribute('color',new T.BufferAttribute(Uint8Array.from(c.colors,v=>Math.round(v*255)),4,true));
   else g.setAttribute('color',new T.Float32BufferAttribute(c.colors,3));
   if(!c.detail)g.setAttribute('uv',new T.Float32BufferAttribute(c.uv,2));
   for(let j=0;j<c.cells.length;j+=2){
    c.cells[j]=(c.cells[j]+.5)/core.W;c.cells[j+1]=(c.cells[j+1]+.5)/core.H;
   }
   g.setAttribute('uv1',new T.Float32BufferAttribute(c.cells,2));
   g.setIndex(c.tri);if(!c.detail)g.computeVertexNormals();g.computeBoundingSphere();
   const m=new T.Mesh(g,c.detail?verge:ground);m.userData.terrain=true;m.receiveShadow=!c.detail;
   m.name=c.detail?'Margem da estrada':'Estrada de chão';
   if(height)m.userData.rest=Float32Array.from({length:c.points.length/3},(_,k)=>c.points[k*3+1]);
   root.add(m);
  }
  fitTerrain(null,height);
 }
 function sync(core){
  syncFerrum(core);
  if(current===core)return;
  timber?.dispose();timber=null;
  current=core;
  if(core.publicRoads?.timber)timber=createTimber(scene,core,core.publicRoads.timber);
  root.traverse(m=>{if(m.userData.terrain)m.geometry.dispose();if(m.isSprite){m.material.map.dispose();m.material.dispose();}if(m.isInstancedMesh)m.dispose();});
  root.clear();
  const plan=core.publicRoads;if(!plan)return;
  const color=new T.Color(),pose=new T.Object3D();
  for(const p of plan.sites){
   if(p.id===FERRUM_ID||p.id===TIMBER_REGION)continue;
   const {id,x,z}=p,accent=accents[id],spec=[];
   const part=(u,v,y,w,d,h,hex,angle=0)=>spec.push([x+u,z+v,y,w,d,h,hex,angle]);
   if(p.build){
    part(0,4,.09,4.8,4.7,.18,0x55534a);
    if(id===6){
     // Timber hamlet/resupply post: two separate sheds and a loading yard.
     part(-1.12,4.6,.9,2.12,2.5,1.63,id===3?0x65513c:0x475d55);
     part(-1.12,4.6,1.84,2.32,2.7,.19,accent);
     part(-1.12,3.33,.82,1,.08,1.2,0x2f3933);
     part(1.12,5,.78,1.9,1.84,1.37,id===3?0x6d573e:0x6d7e73);
     part(1.12,5,1.53,2.12,2.1,.16,0x3a4240);
     for(const x of [.57,1.08,1.59])part(x,2.85,.32,.43,.9,.39,id===3?0x936946:0x807549);
    }else{
     part(0,4,1.05,4.4,4,2,0x56564a);
     part(0,4,2.14,4.7,4.2,.22,accent);
     part(.2,4,2.34,4.5,2.6,.29,0x3b4240);
     part(0,1.96,.94,1.8,.13,1.7,0x292f32);
     part(-1.55,1.92,1.38,.72,.11,.52,0x8ea69c);
     part(1.55,1.92,1.38,.72,.11,.52,0x8ea69c);
     part(0,1.8,1.94,2.6,.48,.13,accent);
     part(-1.55,5.5,2.64,.6,.7,.7,0x5c6054);
     if(id===5){part(1,4,2.74,1.65,1.7,.08,0x285066,.24);part(-.9,4,2.74,1.65,1.7,.08,0x285066,.24);}
     if(id===7){part(1.56,5.3,2.55,.67,.67,3,0x56524f);part(1.56,5.3,4.1,.85,.84,.18,accent);}
     part(-1.8,2.09,.32,.55,.55,.55,0x956d49);
    }
   }else{
    // The actual sawmill is retained; its roadside sign marks the approach.
    part(0,-1.8,1,.12,.12,2,0x625745);
   }
   const m=new T.InstancedMesh(cube,parts,spec.length);
   for(let i=0;i<spec.length;i++){const [px,pz,y,w,d,h,hex,a]=spec[i];
    pose.position.set(px,y,pz);pose.rotation.set(0,a,0);pose.scale.set(w,h,d);pose.updateMatrix();m.setMatrixAt(i,pose.matrix);m.setColorAt(i,color.setHex(hex));}
   m.computeBoundingSphere();m.receiveShadow=true;root.add(m);
   const label=sign(companySites[id][0],accent);
   if(label){label.position.set(x,p.build?3.22:2.35,z+(p.build?2:-1.8));root.add(label);}
  }
 }
 return {sync,rebuildRoads,refreshMask,fitTerrain,clears:i=>activeFit?.clear.has(i)||current?.publicRoads?.timber?.clear.has(i)||false,
  blocks:(x,z,r)=>ferrum?.blocks(x,z,r)||timber?.blocks(x,z,r)||false,
  update:(camera,frustum,frame)=>{
   if(camera)for(const m of root.children)if(m.material===verge)
    m.visible=m.geometry.boundingSphere.distanceToPoint(camera.position)<29;
   if(frame){ferrum?.update(camera,frustum,frame);timber?.update(camera,frustum,frame);}}};
}
