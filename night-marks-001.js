// Marcas no chão e na parede que surgem de madrugada em algumas noites da Carreira.
// Sem aviso, registro nem marcador, e sem efeito nenhum em plantação, dinheiro ou máquinas.
import * as T from 'three';
export const MARKS=Object.freeze({first:3,wall:4,again:5,every:4,hour:3,fade:[15.5,17.8],quiet:11});
// O que existe agora, só a partir do relógio: nada a gravar.
export function marksAt(hour,nights){
 const n=nights+(hour>=MARKS.hour&&hour<6?1:0),back=hour<6&&hour<MARKS.hour,[a,b]=MARKS.fade;
 const day=n===MARKS.first||n>=MARKS.again&&(n-MARKS.again)%MARKS.every===0;
 const strength=!day||back?0:hour<6?1:Math.max(0,Math.min(1,(b-hour)/(b-a)));
 return {ground:strength,route:n===MARKS.first?0:1+((n-MARKS.again)/MARKS.every|0)%2,wall:n>=MARKS.wall};
}
// Caminhos em coordenadas da cabana: chega, para junto da parede e vai embora.
const ROUTES=[
 [[-10.5,-6.4],[-7.4,-3.9],[-4.7,-1.3],[-2.75,.35],[-2.62,1.05]],
 [[-3.4,-10.6],[-2.7,-6.6],[-2.75,-2.9],[-2.62,.35],[-2.8,1.15],[-4.6,.2],[-8.2,-1.6],[-11.2,-1.9]],
 [[6.8,-9.6],[4.2,-5.6],[2.75,-2.6],[.2,-2.65],[-2.55,-2.7],[-2.7,.4],[-4.8,-2.6],[-6.4,-7.4],[-7.2,-10.6]]
];
export function marksPath(route,stride=.60){
 const p=ROUTES[route],out=[];let left=0,side=1;
 for(let i=1;i<p.length;i++){
  const [ax,az]=p[i-1],[bx,bz]=p[i],d=Math.hypot(bx-ax,bz-az),ux=(bx-ax)/d,uz=(bz-az)/d;
  for(;left<d;left+=stride*(.9+.2*Math.abs(Math.sin(out.length*2.3)))){out.push({x:ax+ux*left+uz*.115*side,z:az+uz*left-ux*.115*side,yaw:Math.atan2(ux,uz)+side*.10,side});side=-side;}
  left-=d;
 }
 return out;
}
function printMap(){
 const W=48,H=64,data=new Uint8Array(W*H*4),soft=(d,r)=>Math.max(0,Math.min(1,(r-d)*7+.5));
 for(let y=0;y<H;y++)for(let x=0;x<W;x++){
  const u=(x+.5)/W*2-1,v=(y+.5)/H;let a=soft(Math.hypot((u+.05)/.50,(v-.33)/.24),1);
  a=Math.max(a,soft(Math.hypot((u+.02)/.34,(v-.14)/.12),1)*.85);
  for(const [tu,tv,r] of [[-.50,.60,.17],[-.19,.70,.19],[.16,.71,.19],[.49,.61,.17]]){
   a=Math.max(a,soft(Math.hypot((u-tu)/r,(v-tv)/(r*.55)),1));
   // Risco fino à frente de cada dedo.
   const k=(v-tv-.10)/.15;if(k>0&&k<1)a=Math.max(a,soft(Math.abs(u-tu*(1+.10*k))/(.07*(1-k*.8)),1)*.9);
  }
  const i=(y*W+x)*4;data[i]=data[i+1]=data[i+2]=255;data[i+3]=Math.round(a*255);
 }
 const map=new T.DataTexture(data,W,H,T.RGBAFormat);map.magFilter=T.LinearFilter;map.minFilter=T.LinearMipmapLinearFilter;map.generateMipmaps=true;map.needsUpdate=true;return map;
}
// toWorld(x,z): cabana → mundo; ground(x,z): {y,k}; blocked: não marca; shell: parede onde ficam os riscos.
export function createNightMarks(scene,{toWorld,yaw,ground,blocked,home}){
 const root=new T.Group();root.name='Marcas';root.userData.noShadow=true;scene.add(root);
 const mat=new T.MeshLambertMaterial({color:0x2b1d11,transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-6,side:T.DoubleSide});
 let prints=null,shown=-1,wall=null;
 function build(route){
  if(prints){prints.removeFromParent();prints.geometry.dispose();}
  mat.map??=printMap();
  const pos=[],uv=[],index=[],normal=[];
  for(const s of marksPath(route)){
   const q=toWorld(s.x,s.z);if(blocked(q.x,q.z))continue;const g=ground(q.x,q.z);if(!g.k)continue;
   const a=s.yaw+yaw,fx=Math.sin(a)*.155,fz=Math.cos(a)*.155,rx=Math.cos(a)*.10*s.side,rz=-Math.sin(a)*.10*s.side,n=pos.length/3;
   for(const [i,j] of [[-1,-1],[1,-1],[1,1],[-1,1]]){const x=q.x+rx*i+fx*j,z=q.z+rz*i+fz*j;pos.push(x,ground(x,z).y+.006,z);uv.push((i+1)/2,(j+1)/2);normal.push(0,1,0);}
   if(s.side<0)index.push(n,n+1,n+2,n,n+2,n+3);else index.push(n,n+2,n+1,n,n+3,n+2);
  }
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setAttribute('normal',new T.Float32BufferAttribute(normal,3));g.setIndex(index);
  prints=new T.Mesh(g,mat);prints.name='Marcas no chão';prints.renderOrder=-.4;root.add(prints);shown=route;
 }
 // Quatro sulcos colados nas toras, ao lado da janela da esquerda.
 function scratch(){
  home.updateMatrixWorld(true);const shell=[];home.traverse(o=>{if(o.isMesh&&o.name==='Casca da cabana')shell.push(o);});
  const ray=new T.Raycaster(),from=new T.Vector3(),way=new T.Vector3(1,0,0).applyQuaternion(home.quaternion),inverse=home.matrixWorld.clone().invert(),pos=[],col=[];
  const hit=(z,y)=>{from.set(-3.2,y,z).applyMatrix4(home.matrixWorld);ray.set(from,way);ray.far=2;const h=ray.intersectObjects(shell,false)[0];return h?h.point.clone().applyMatrix4(inverse):null;};
  const inner=new T.Color(0x140c07),bare=new T.Color(0xc59a68);
  for(const [wide,lift,c] of [[.021,.006,bare],[.0115,.010,inner]])for(let i=0;i<4;i++){
   const long=[.46,.58,.55,.40][i],top=1.52+[-.05,.02,0,-.09][i],z0=1.16+i*.072,N=16;let last=null;
   for(let j=0;j<=N;j++){
    const t=j/N,y=top-long*t,z=z0-.15*t+.025*Math.sin(t*Math.PI),w=wide*Math.sin(Math.PI*Math.min(1,.08+t*.92))**.6*(1.1-.5*t),p=hit(z,y);
    if(!p){last=null;continue;}
    const a=[p.x-lift,y,z-w],b=[p.x-lift,y,z+w];
    if(last&&Math.abs(last[0][0]-a[0])<.07){pos.push(...last[0],...a,...b,...last[0],...b,...last[1]);for(let k=0;k<6;k++)col.push(c.r,c.g,c.b);}
    last=[a,b];
   }
  }
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('color',new T.Float32BufferAttribute(col,3));g.computeVertexNormals();
  wall=new T.Mesh(g,new T.MeshStandardMaterial({vertexColors:true,roughness:1,side:T.DoubleSide}));wall.name='Marcas na parede';wall.userData.noShadow=true;home.add(wall);
 }
 return {root,get prints(){return prints;},get wall(){return wall;},
  // away: o jogador não está olhando de perto; nada aparece na frente dele.
  update(hour,nights,away){
   const m=marksAt(hour,nights);
   if(m.ground>0){if(shown!==m.route&&away)build(m.route);if(prints&&shown===m.route){prints.visible=true;mat.opacity=.80*m.ground;}}
   else if(prints){prints.visible=false;shown=-1;}
   if(m.wall&&!wall&&away)scratch();
  }};
}
