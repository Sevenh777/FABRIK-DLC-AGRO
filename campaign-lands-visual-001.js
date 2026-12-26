import * as T from 'three';
// Uma só malha no chão: miolo translúcido e moldura por lote, por cima do relevo.
export function createLandsVisual(scene,lands){
 const material=new T.MeshBasicMaterial({vertexColors:true,transparent:true,depthTest:false,depthWrite:false,side:T.DoubleSide});
 const mesh=new T.Mesh(new T.BufferGeometry(),material);
 mesh.name='Lotes da fazenda';mesh.renderOrder=5;mesh.frustumCulled=false;mesh.visible=false;scene.add(mesh);
 const color=new T.Color();
 function render(picked=-1){
  const at=[],rgba=[];
  const quad=(x0,z0,x1,z1,hex,a)=>{
   color.setHex(hex);
   for(const [x,z] of [[x0,z0],[x0,z1],[x1,z1],[x0,z0],[x1,z1],[x1,z0]]){at.push(x,.09,z);rgba.push(color.r,color.g,color.b,a);}
  };
  for(let id=0;id<lands.count;id++){
   const q=lands.info(id),on=id===picked,hex=q.owned?0x86d957:q.forSale?0xffd153:0xdfe6d8;
   // Células são centradas no inteiro: a divisa passa em meio.
   const x0=q.x-.4,z0=q.z-.4,x1=q.x+q.width-.6,z1=q.z+q.depth-.6,w=on?.6:q.owned||q.forSale?.38:.1,a=on?1:q.owned||q.forSale?.95:.4;
   quad(x0,z0,x1,z0+w,hex,a);quad(x0,z1-w,x1,z1,hex,a);quad(x0,z0+w,x0+w,z1-w,hex,a);quad(x1-w,z0+w,x1,z1-w,hex,a);
   if(on||q.owned||q.forSale)quad(x0+w,z0+w,x1-w,z1-w,hex,on?.36:q.owned?.2:.13);
  }
  mesh.geometry.dispose();mesh.geometry=new T.BufferGeometry();
  mesh.geometry.setAttribute('position',new T.Float32BufferAttribute(at,3));
  mesh.geometry.setAttribute('color',new T.Float32BufferAttribute(rgba,4));
 }
 render();
 return {mesh,render};
}
