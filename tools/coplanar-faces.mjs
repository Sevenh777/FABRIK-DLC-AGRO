// Procura faces de cores diferentes coladas no mesmo plano: a placa de vídeo sorteia qual aparece e elas piscam.
// triangles(grupo) → conflicts(lista, folga) → seen(lista, par) diz se o par aparece por fora do modelo.
import * as T from 'three';
export function triangles(root){
 const out=[];root.updateMatrixWorld(true);const M=new T.Matrix4(),I=new T.Matrix4(),v=new T.Vector3(),base=new T.Color(),ic=new T.Color();
 root.traverseVisible(o=>{if(!o.isMesh)return;const g=o.geometry,p=g.attributes.position,ix=g.index,c=g.attributes.color,mats=Array.isArray(o.material)?o.material:[o.material];if(!p)return;
  let path=o.name||'';for(let q=o.parent;q&&q!==root;q=q.parent)if(q.name)path=q.name+'/'+path;
  const N=ix?ix.count:p.count;for(let k=0;k<(o.isInstancedMesh?o.count:1);k++){M.copy(o.matrixWorld);if(o.isInstancedMesh){o.getMatrixAt(k,I);M.multiply(I);}
   for(let i=0;i<N;i+=3){let m=mats[0];if(g.groups.length&&mats.length>1)for(const r of g.groups)if(i>=r.start&&i<r.start+r.count)m=mats[r.materialIndex];if(!m||m.visible===false||m.colorWrite===false)continue;
    const V=[],C=[0,0,0];for(let j=0;j<3;j++){const a=ix?ix.getX(i+j):i+j;v.fromBufferAttribute(p,a).applyMatrix4(M);V.push(v.x,v.y,v.z);if(c&&m.vertexColors){C[0]+=c.getX(a)/3;C[1]+=c.getY(a)/3;C[2]+=c.getZ(a)/3;}else{C[0]+=1/3;C[1]+=1/3;C[2]+=1/3;}}
    base.copy(m.color??ic.set(1,1,1));if(o.instanceColor){o.getColorAt(k,ic);base.multiply(ic);}
    const ux=V[3]-V[0],uy=V[4]-V[1],uz=V[5]-V[2],wx=V[6]-V[0],wy=V[7]-V[1],wz=V[8]-V[2];let nx=uy*wz-uz*wy,ny=uz*wx-ux*wz,nz=ux*wy-uy*wx;const l=Math.hypot(nx,ny,nz);if(l<1e-7)continue;const f=(M.determinant()<0?-1:1)/l;nx*=f;ny*=f;nz*=f;
    out.push({V,n:[nx,ny,nz],area:l/2,col:[C[0]*base.r,C[1]*base.g,C[2]*base.b].map(q=>Math.pow(Math.max(0,q),1/2.2)),m,side:m.side,path:path||'?',po:m.polygonOffset?m.polygonOffsetFactor+m.polygonOffsetUnits*.01:0,tr:m.transparent,map:!!m.map,mesh:o});}}
 });return out;
}
const clip=(P,Q)=>{let out=P;const s=Math.sign((Q[1][0]-Q[0][0])*(Q[2][1]-Q[0][1])-(Q[1][1]-Q[0][1])*(Q[2][0]-Q[0][0]));for(let i=0;i<3&&out.length;i++){const a=Q[i],b=Q[(i+1)%3],e=p=>s*((b[0]-a[0])*(p[1]-a[1])-(b[1]-a[1])*(p[0]-a[0])),inp=out;out=[];for(let j=0;j<inp.length;j++){const p=inp[j],q=inp[(j+1)%inp.length],ep=e(p),eq=e(q);if(ep>=0)out.push(p);if(ep>=0!==eq>=0){const t=ep/(ep-eq);out.push([p[0]+(q[0]-p[0])*t,p[1]+(q[1]-p[1])*t]);}}}return out;};
const area=P=>{let a=0;for(let i=0;i<P.length;i++){const p=P[i],q=P[(i+1)%P.length];a+=p[0]*q[1]-p[1]*q[0];}return Math.abs(a)/2;};
export function conflicts(ts,eps){
 const B=new Map();ts.forEach((t,i)=>{let [x,y,z]=t.n;const s=x>1e-3||Math.abs(x)<=1e-3&&(y>1e-3||Math.abs(y)<=1e-3&&z>0)?1:-1;t.s=s;t.c=[x*s,y*s,z*s];t.d=t.c[0]*t.V[0]+t.c[1]*t.V[1]+t.c[2]*t.V[2];const k=t.c.map(q=>Math.round(q*12)).join();if(!B.has(k))B.set(k,[]);B.get(k).push(t);});
 const pairs=[];for(const L of B.values()){L.sort((a,b)=>a.d-b.d);for(let i=0;i<L.length;i++)for(let j=i+1;j<L.length&&L[j].d-L[i].d<eps+.008;j++){const a=L[i],b=L[j];
  if(a.c[0]*b.c[0]+a.c[1]*b.c[1]+a.c[2]*b.c[2]<.99998)continue;if(a.s!==b.s&&a.side!==2&&b.side!==2)continue;if(a.tr&&b.tr)continue;if(a.po!==b.po)continue;
  const dc=Math.max(...a.col.map((q,k)=>Math.abs(q-b.col[k])));if(dc<.035&&a.map===b.map&&(a.m===b.m||a.m.emissive?.getHex()===b.m.emissive?.getHex()))continue;
  const n=a.c,ax=Math.abs(n[0])<.7?[1,0,0]:[0,1,0],u=[n[1]*ax[2]-n[2]*ax[1],n[2]*ax[0]-n[0]*ax[2],n[0]*ax[1]-n[1]*ax[0]],l=Math.hypot(...u);u.forEach((q,k)=>u[k]=q/l);const w=[n[1]*u[2]-n[2]*u[1],n[2]*u[0]-n[0]*u[2],n[0]*u[1]-n[1]*u[0]];
  const pr=t=>[0,3,6].map(k=>[t.V[k]*u[0]+t.V[k+1]*u[1]+t.V[k+2]*u[2],t.V[k]*w[0]+t.V[k+1]*w[1]+t.V[k+2]*w[2]]),P=pr(a),Q=pr(b);
  if(Math.max(P[0][0],P[1][0],P[2][0])<=Math.min(Q[0][0],Q[1][0],Q[2][0])||Math.max(Q[0][0],Q[1][0],Q[2][0])<=Math.min(P[0][0],P[1][0],P[2][0]))continue;
  const X=clip(P,Q);if(X.length<3)continue;const A=area(X);if(A<1e-5)continue;let cx=0,cy=0;for(const p of X){cx+=p[0]/X.length;cy+=p[1]/X.length;}
  const C=[0,1,2].map(k=>u[k]*cx+w[k]*cy),da=a.d-(a.c[0]*C[0]+a.c[1]*C[1]+a.c[2]*C[2]),db=b.d-(b.c[0]*C[0]+b.c[1]*C[1]+b.c[2]*C[2]);if(Math.abs(da-db)>eps)continue;
  pairs.push({a,b,A,gap:Math.abs(da-db),C:C.map((q,k)=>q+n[k]*(da+db)/2),n});}}
 return pairs;
}
export function seen(ts,p){ // algum raio escapa para fora?
 const dirs=[];const sg=p.a.s===p.b.s&&!(p.a.side===2&&p.b.side===2)?[p.a.s]:[1,-1];
 for(const s of sg){const n=p.n.map(q=>q*s);for(const e of [[0,0,0],[.9,0,0],[-.9,0,0],[0,.9,0],[0,-.9,0],[0,0,.9],[0,0,-.9],[.8,.5,.8],[-.8,.5,-.8],[.8,.5,-.8],[-.8,.5,.8]]){const d=n.map((q,k)=>q+e[k]),l=Math.hypot(...d);if((d[0]*n[0]+d[1]*n[1]+d[2]*n[2])/l>.25)dirs.push([d.map(q=>q/l),n]);}}
 let free=0;for(const [d,n] of dirs){if(d[1]<-.35)continue;const o=p.C.map((q,k)=>q+n[k]*.003);let hit=false;for(const t of ts){if(t.tr)continue;const V=t.V,ex=V[3]-V[0],ey=V[4]-V[1],ez=V[5]-V[2],fx=V[6]-V[0],fy=V[7]-V[1],fz=V[8]-V[2],hx=d[1]*fz-d[2]*fy,hy=d[2]*fx-d[0]*fz,hz=d[0]*fy-d[1]*fx,a=ex*hx+ey*hy+ez*hz;if(a>-1e-9&&a<1e-9)continue;const f=1/a,sx=o[0]-V[0],sy=o[1]-V[1],sz=o[2]-V[2],u=f*(sx*hx+sy*hy+sz*hz);if(u<0||u>1)continue;const qx=sy*ez-sz*ey,qy=sz*ex-sx*ez,qz=sx*ey-sy*ex,v=f*(d[0]*qx+d[1]*qy+d[2]*qz);if(v<0||u+v>1)continue;if(f*(fx*qx+fy*qy+fz*qz)>1e-4){hit=true;break;}}if(!hit)free++;if(free>1)return true;}
 return free>0;
}
// Pares visíveis, somando a área por par de cores. folga e área na escala do jogo (1 = 1,86 m).
export function flickering(root,eps=.0006,least=.0005){
 const ts=triangles(root),sum=new Map(),hex=c=>c.map(q=>Math.round(Math.min(1,q)*255).toString(16).padStart(2,'0')).join('');
 for(const p of conflicts(ts,eps)){
  const k=[hex(p.a.col),hex(p.b.col)].sort().join(' × ')+' '+p.n.map(q=>q.toFixed(1)).join();
  const e=sum.get(k)??{par:k,area:0,em:null,tries:0};sum.set(k,e);e.area+=p.A;
  if(!e.em&&e.tries++<12&&seen(ts,p))e.em=p.C.map(q=>+q.toFixed(3));
 }
 return [...sum.values()].filter(e=>e.em&&e.area>least).map(({par,area,em})=>({par,area:+area.toFixed(4),em}));
}
