import * as T from 'three';

// Medidas em centímetros de modelagem. Frente +Z. Uma malha por articulação.
export function criarFazendeiro(){
 const root=new T.Group(), material=new T.MeshStandardMaterial({vertexColors:true,flatShading:true,roughness:.91});
 root.name='Fazendeiro';
 root.scale.setScalar(.0061);
 const jeans=0x364e67,blue=0x486887,seam=0x25364a,skin=0xe6a177,hair=0x45281e,
 leather=0x79452a,glove=0x82664b,gold=0xe9ae4f,plaid=[0x8b3025,0xbb4933,0xbb4933,0xe16a46];
 function joint(parent,x,y,z,build){
  const mesh=new T.Mesh(new T.BufferGeometry(),material),pos=[],rgb=[],color=new T.Color();
  parent.add(mesh);mesh.position.set(x,y,z);
  function tri(a,b,c,tint){
   pos.push(...a,...b,...c);color.setHex(tint);
   for(let k=0;k<3;k++)rgb.push(color.r,color.g,color.b);
  }
  // Anéis elípticos de baixo para cima, com deslocamento opcional do centro.
  function form(tint,rows,n=10,x=0,z=0){
   let prev;
   for(const [j,[y,w,d,oz=0,ox=0]] of rows.entries()){
    const ring=Array.from({length:n},(_,i)=>{
     const a=(i+.5)*2*Math.PI/n;
     return [x+ox+w*Math.sin(a),y,z+oz+d*Math.cos(a)];
    });
    for(let i=0;i<n;i++){
     const h=(i+1)%n;
     if(prev){
      const t=Array.isArray(tint)?tint[(i%2)+2*(j%2)]:tint;
      tri(prev[i],prev[h],ring[i],t);tri(ring[i],prev[h],ring[h],t);
     }
     if(i>0&&i<n-1){
      const t=Array.isArray(tint)?tint[0]:tint;
      if(!j)tri(ring[0],ring[h],ring[i],t);
      if(j===rows.length-1)tri(ring[0],ring[i],ring[h],t);
     }
    }
    prev=ring;
   }
  }
  function box(c,x,y,z,w,h,d,shift=0){
   form(c,[[y-h/2,w*.7071,d*.7071],[y+h/2,w*.7071,d*.7071,0,shift]],4,x,z);
  }
  build?.(form,box,tri);
  mesh.geometry.setAttribute('position',new T.Float32BufferAttribute(pos,3));
  mesh.geometry.setAttribute('color',new T.Float32BufferAttribute(rgb,3));
  mesh.geometry.computeVertexNormals();
  return mesh;
 }
 const hips=joint(root,0,74,0,(f,b)=>{
  f(jeans,[[-8,15,10],[1,20,13],[12,19,12]]);
  f(seam,[[9,20,13],[14,20,13]]);
  b(gold,0,11.5,13,7,4,1);
  for(const s of [-1,1]){b(blue,s*10,11,11,2,6,2);b(blue,s*9,3,-10,11,10,3);}
 });
 const chest=joint(hips,0,13,0,(f,b,t)=>{
  f(plaid,Array.from({length:10},(_,j)=>[j*5,17+Math.min(j,6)*.94-(j>7?(j-7)*6:0),11+3*Math.sin(j*.35)]),24);
  f(blue,[[0,19.6,12.6],[8,20,14],[12,18,15],[28,16,15.5]]);
  b(jeans,0,16,15,21,13,2);b(blue,0,17,16,19,10,1);b(gold,7,20,17,1.7,1.7,1);
  for(const s of [-1,1]){
   b(blue,s*12,34,11,5,19,6,s*4);b(blue,s*12,33,-11,5,22,6,s*5);
   b(blue,s*16,42,0,5,4,22);
   b(gold,s*11,28,15,5.5,3,2);b(gold,s*11,25,15,2.8,3,2);
   t([s*12,38,14],[s*4,34,15],[0,44,13],0x721e17);
   t([s*4,34,15],[s*12,38,14],[0,44,13],0x721e17);
  }
  f(skin,[[36,1,2,14],[43,8,8,7],[53,8,8]]);
 });
 const head=joint(chest,0,47,0,(f,b)=>{
  f(skin,[[-1,7,8,4],[6,11,12,2],[16,12,13],[26,11,11],[30,7,8]]);
  f(hair,[[7,10,7,-5],[18,12.5,10,-4],[22,12.5,13],[29,11,12]]);
  f(0x573529,[[-3,6,7,6],[0,9,10,5],[6,11,11,4],[9,10,10,3]]);
  b(skin,0,4,15,9,3,1);b(hair,0,7.4,14.7,12,2.6,2);
  f(0xdb895d,[[9,2,2,14],[10,3,3,14],[16,1.3,1.2,12]],6);
  for(const s of [-1,1]){
   b(hair,s*9,11,6,3,15,3,s*2);
   f(skin,[[9,1,1],[13,2.5,3],[17,2,2]],6,s*12);
   b(0x261c19,s*4.8,14,12.4,2,2.5,1.7);
   b(hair,s*5,17,12.4,7,2,2,s*.9);
  }
  f(0xe4b963,[[20,24,22],[21,26,24],[22,25.5,23.5],[23,14,14],[33,11,11],[35,8,9]],16);
  f(leather,[[23,14.4,14.4],[27,13.3,13.3]],16);
 });
 const limbs=[-1,1].map(s=>{
  const thigh=joint(hips,s*10.6,0,0,(f,b)=>{
   f(jeans,[[-36,8,8],[-30,9,10],[-10,10,11],[4,9,10]],8);
   b(jeans,s*9,-18,0,4,13,12);b(blue,s*10,-13,0,4,5,13);b(gold,s*12,-13,0,1,2,2);
  });
  const leg=joint(thigh,0,-33,0,f=>{
   f(jeans,[[-29,7,8],[-26,9.5,9],[-22,8,8],[-12,9,9],[0,8,9],[4,6,7]],8);
  });
  const foot=joint(leg,0,-31,0,(f,b)=>{
   f(0x37251e,[[-10,9,15,5],[-7,9,15,5]]);
   f(leather,[[-7,9,15,5],[-3,9,14,5],[0,8,12,4],[4,7,8],[8,7,7]]);
   for(let j=0;j<3;j++)b(0x492d20,0,2+j*2.6,10-j*1.35,9,1,3);
  });
  const arm=joint(chest,s*20,35,0,f=>{
   f(plaid,[[-24,7,7],[-19,8,8],[-14,8,8],[-9,8,8],[-4,9,9],[1,8,8],[6,7,7],[9,4,5]],12);
   f(0x992f21,[[-26,8,8],[-24,9,9],[-20,9,9]],10);
  });
  const hand=joint(arm,0,-24,0,(f,b)=>{
   f(skin,[[-19,4,4],[-9,6,6],[2,6,6]]);
   f(glove,[[-31,4,5],[-26,5,7],[-19,5,6],[-14,6,6]]);
   f(0x59442e,[[-21,6,7],[-16,6.5,7]]);
   b(glove,-s*3,-26,6,4,8,4);b(0x59442e,s*4,-25,0,2,6,9);
   for(let i=0;i<4;i++)b(glove,0,-32,i*3-4.5,6,7-Math.abs(i-1),2.6,s*1.5);
  });
  return {s,thigh,leg,foot,arm,hand};
 });
 let time=0,phase=0,stride=0,flight=0,land=0,heading=0;
 function update(dt,distance,angle,air,impact){
  time+=dt;phase+=distance*2*Math.PI/1.54;
  const blend=1-Math.exp(-dt*16);
  stride+=(Math.min(1,distance/Math.max(.001,dt*2))-stride)*blend;
  heading+=Math.atan2(Math.sin(angle-heading),Math.cos(angle-heading))*(dt?blend:1);
  root.rotation.y=heading;
  flight+=((air?1:0)-flight)*blend;
  land=impact?1:Math.max(0,land-dt*5);
  const step=stride*(1-flight),breath=Math.sin(time*2.6),swing=Math.sin(phase)*step;
  hips.position.y=74-4*swing*swing-8*land;
  hips.rotation.y=-.12*swing;
  chest.rotation.set(.04+.11*step+.18*land+.15*flight+.013*breath,.24*swing,.022*Math.sin(time*1.6)*(1-step));
  chest.position.y=13+.55*breath;
  head.rotation.set(-.09*step+.026*breath,.18*Math.sin(time*1.14)*(1-step)-.12*swing,0);
  for(const {s,thigh,leg,foot,arm,hand} of limbs){
   const lift=Math.max(0,Math.cos(phase)*s)*step;
   thigh.rotation.x=-s*swing*.65-.45*lift-flight*(.64+s*.35)-.49*land;
   leg.rotation.x=.88*lift+.78*flight+land;
   foot.rotation.x=-.86*thigh.rotation.x-.73*leg.rotation.x;
   arm.rotation.set(s*swing*.57-.54*flight,.05*s,s*(.20+.012*breath+.69*flight));
   hand.rotation.x=-.19-.27*step-.39*flight;
  }
 }
 update(0,0,0,false,false);
 return {root,update,joints:{hips,chest,head,limbs}};
}
