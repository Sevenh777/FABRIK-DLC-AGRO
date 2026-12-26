import * as T from 'three';
const steel=new T.MeshStandardMaterial({color:0x34313f,metalness:.6,roughness:.42});
const rim=new T.MeshStandardMaterial({color:0x9b83cc,metalness:.42,roughness:.45});
const glow=new T.MeshBasicMaterial({color:0xd3a0ff});
function mesh(root,g,m,x=0,y=0,z=0){const o=new T.Mesh(g,m);o.position.set(x,y,z);root.add(o);return o;}
export function createEtherCore(body){
 const root=new T.Group();root.name='SET7 E-01 · Núcleo do Éter';root.position.set(0,1.18,-1.10);body.add(root);root.visible=false;
 const collar=mesh(root,new T.CylinderGeometry(.43,.38,.22,10),steel,0,0,-.06);collar.rotation.x=Math.PI/2;
 const ring=mesh(root,new T.TorusGeometry(.31,.075,6,12),rim,0,0,-.20);
 const lens=mesh(root,new T.IcosahedronGeometry(.23,1),glow,0,0,-.27);
 const haloMat=new T.MeshBasicMaterial({color:0x9b38ff,transparent:true,opacity:.15,depthWrite:false,blending:T.AdditiveBlending});
 const halo=mesh(root,new T.SphereGeometry(.34,12,8),haloMat,0,0,-.24);
 for(let i=0;i<6;i++){const a=i*Math.PI/3;mesh(root,new T.BoxGeometry(.08,.08,.12),rim,Math.cos(a)*.36,Math.sin(a)*.36,-.12);}
 const arc=mesh(root,new T.TorusGeometry(.39,.026,6,24,Math.PI*1.35),glow,0,0,-.30);
 const streaks=new T.Group();root.add(streaks);const streakMat=new T.MeshBasicMaterial({color:0xb267ff,transparent:true,opacity:.32,depthWrite:false,blending:T.AdditiveBlending});
 for(const side of [-1,1]){const jet=mesh(streaks,new T.ConeGeometry(.105,.90,5),streakMat,side*.30,0,-.72);jet.rotation.x=-Math.PI/2;}
 return {root,animate(boost,equipped,moving){
  root.visible=equipped;if(!equipped)return;
  const charge=boost.phase==='charge',active=boost.phase==='active',pulse=.5+.5*Math.sin(boost.visualTime*(active?22:12));
  const c=active?1:charge?boost.fraction:0;
  lens.scale.setScalar(1+c*pulse*.25);halo.visible=charge||active;halo.scale.setScalar(1+c*(.4+pulse*.5));haloMat.opacity=.16+c*.35;
  arc.visible=charge||active;arc.rotation.z=boost.visualTime*(active?11:4);ring.rotation.z=active?boost.visualTime*4:0;
  streaks.visible=active&&moving;streaks.scale.z=.5+boost.rate*.21;
 }};
}
