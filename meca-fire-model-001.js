import * as T from 'three';
const hot=new T.MeshBasicMaterial({color:0xffb844});
const steel=new T.MeshStandardMaterial({color:0x474b4c,roughness:.43,metalness:.6});
const trim=new T.MeshStandardMaterial({color:0xd18b31,roughness:.56,metalness:.35});
function mesh(root,g,m,x=0,y=0,z=0){const o=new T.Mesh(g,m);o.position.set(x,y,z);root.add(o);return o;}
export function createFireCore(body){
 const root=new T.Group();root.name='SET7 JFB-01 · Núcleo ígneo';root.position.set(0,1.18,-1.10);body.add(root);root.visible=false;
 const collar=mesh(root,new T.CylinderGeometry(.43,.38,.22,10),steel,0,0,-.06);collar.rotation.x=Math.PI/2;
 const ring=mesh(root,new T.TorusGeometry(.31,.075,6,12),trim,0,0,-.20);
 const lens=mesh(root,new T.IcosahedronGeometry(.23,1),hot,0,0,-.27);
 const haloMat=new T.MeshBasicMaterial({color:0xff5522,transparent:true,opacity:.15,depthWrite:false,blending:T.AdditiveBlending});
 const halo=mesh(root,new T.SphereGeometry(.34,12,8),haloMat,0,0,-.24);
 for(let i=0;i<6;i++){const a=i*Math.PI/3;mesh(root,new T.BoxGeometry(.08,.08,.12),trim,Math.cos(a)*.36,Math.sin(a)*.36,-.12);}
 return {root,animate(frame,equipped){root.visible=equipped;const c=equipped&&frame.jumpKind==='fire'?frame.charge??0:0;
  const pulse=.65+.32*Math.sin((frame.jumpTime??0)*22);lens.scale.setScalar(1+c*pulse*.32);halo.visible=c>0;halo.scale.setScalar(1+c*pulse);haloMat.opacity=.16+c*.40;}};
}
// Reusable low-poly, terrain-following orange wave. No complex particle physics.
export function createFireRingView(scene){
 const root=new T.Group();root.name='JFB-01 · Onda ígnea';root.visible=false;scene.add(root);
 const N=96,strips=[];
 const makeStrip=(color,opacity,width,offset)=>{
  const g=new T.BufferGeometry(),positions=new Float32Array((N+1)*6),idx=[];
  for(let i=0;i<N;i++){const a=i*2;idx.push(a,a+1,a+2,a+1,a+3,a+2);}
  g.setAttribute('position',new T.BufferAttribute(positions,3).setUsage(T.DynamicDrawUsage));g.setIndex(idx);
  const m=new T.MeshBasicMaterial({color,opacity,transparent:true,side:T.DoubleSide,depthWrite:false,blending:T.AdditiveBlending});
  const o=mesh(root,g,m);o.frustumCulled=false;strips.push({o,positions,width,offset,opacity});
 };
 makeStrip(0xff5c16,.75,1.3,0);makeStrip(0xffc449,.9,.45,.08);makeStrip(0xff311a,.25,2.5,-1.0);
 const flames=new T.InstancedMesh(new T.ConeGeometry(.44,1.65,5),new T.MeshBasicMaterial({color:0xff8b27,transparent:true,opacity:.68,depthWrite:false,blending:T.AdditiveBlending}),N);
 flames.frustumCulled=false;root.add(flames);const pose=new T.Object3D(),color=new T.Color();
 const flashMat=new T.MeshBasicMaterial({color:0xffdc78,transparent:true,opacity:.8,depthWrite:false,blending:T.AdditiveBlending});
 const flash=mesh(root,new T.SphereGeometry(1,14,8),flashMat);
 let elapsed=0;
 return {root,begin(origin,height){elapsed=0;root.visible=true;root.position.set(origin.x,0,origin.z);flash.position.set(0,height(origin.x,origin.z)+.35,0);},show(radius,height,dt){
  elapsed+=dt;const fade=Math.max(.05,1-Math.max(0,radius-19)/6);
  for(const s of strips){const arr=s.positions;for(let i=0;i<=N;i++){const a=i/N*Math.PI*2,cs=Math.cos(a),sn=Math.sin(a);
   for(let k=0;k<2;k++){const r=Math.max(.05,radius+s.offset+(k-.5)*s.width),x=cs*r,z=sn*r,j=(i*2+k)*3;arr[j]=x;arr[j+1]=height(root.position.x+x,root.position.z+z)+.05+k*.12;arr[j+2]=z;}
  }s.o.geometry.attributes.position.needsUpdate=true;s.o.material.opacity=s.opacity*fade;}
  for(let i=0;i<N;i++){const a=i/N*Math.PI*2,zig=.16*Math.sin(i*7.31+elapsed*13),x=Math.cos(a)*(radius+zig),z=Math.sin(a)*(radius+zig),h=.55+.65*(.5+.5*Math.sin(i*19.7+elapsed*15));
   pose.position.set(x,height(root.position.x+x,root.position.z+z)+h*.65,z);pose.rotation.set(Math.sin(a)*.28,a,-Math.cos(a)*.28);pose.scale.set(1,h,1);pose.updateMatrix();flames.setMatrixAt(i,pose.matrix);flames.setColorAt(i,color.set(i%3===0?0xffe26a:i%3===1?0xff7922:0xff4a14));}
  flames.instanceMatrix.needsUpdate=true;if(flames.instanceColor)flames.instanceColor.needsUpdate=true;flames.material.opacity=.68*fade;
  flash.visible=elapsed<.42;flash.scale.setScalar(.7+elapsed*8);flashMat.opacity=.75*Math.max(0,1-elapsed/.42);
 },hide(){root.visible=false;}};
}
