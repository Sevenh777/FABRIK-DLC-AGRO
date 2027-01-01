// Sujeira dos veículos e lavagem. Só as regras; o desenho fica em grime-view-001.js e wash-view-001.js.
// Veículo sujo não perde força nem valor: a lavagem é paga e opcional, e só dá vantagem.
export const GRIME=Object.freeze({
 field:.0018,grass:.0011,road:.0005,   // por célula andada
 mud:.012,wet:2.5,                     // poça de lama; terreno molhado
 clean:.15,                            // até aqui conta como limpo
 wash:.05                              // abaixo disto não há o que lavar
});
const clamp=v=>Math.max(0,Math.min(1,v));
// kind: 0 piso limpo, 1 mato, 2 lavoura, 3 estrada de terra
export const grimeRate=(kind,wet=false,mud=0)=>([0,GRIME.grass,GRIME.field,GRIME.road][kind]??0)*(wet?GRIME.wet:1)+(mud>0?GRIME.mud:0);
export const grimeName=v=>v<GRIME.clean?'Limpo':v<.4?'Empoeirado':v<.75?'Sujo':'Coberto de barro';
export function createGrime(old,oldPaid){
 const map=new Map(),paid=new Set();
 if(old&&typeof old==='object'&&!Array.isArray(old))for(const [id,v] of Object.entries(old))if(/^[a-z]\w*(#\d+)?$/i.test(id)&&Number.isFinite(v)&&v>0)map.set(id,clamp(v));
 if(Array.isArray(oldPaid))for(const id of oldPaid)if(map.has(id))paid.add(id);
 const set=(id,v)=>{v=clamp(v);v>0?map.set(id,v):map.delete(id);return v;};
 return {
  level:id=>map.get(id)??0,isClean:id=>(map.get(id)??0)<GRIME.clean,set,drop(id){map.delete(id);paid.delete(id);},
  // Lavagem paga vale até terminar. Sair rodando com o veículo encerra a que ficou pela metade.
  paid:id=>paid.has(id),pay:id=>paid.add(id),finish(id){paid.delete(id);map.delete(id);},get paidList(){return [...paid];},
  drive(id,cells,kind,wet,mud){if(!(cells>0))return map.get(id)??0;if(cells>.1)paid.delete(id);return set(id,(map.get(id)??0)+cells*grimeRate(kind,wet,mud));},
  swap(a,b){const x=map.get(a)??0,y=map.get(b)??0;set(a,y);set(b,x);const p=paid.has(a),q=paid.has(b);paid.delete(a);paid.delete(b);if(p)paid.add(b);if(q)paid.add(a);},
  get size(){return [...map.values()].filter(v=>v>=.01).length;},snapshot:()=>Object.fromEntries([...map].filter(([,v])=>v>=.01).map(([id,v])=>[id,Math.round(v*100)/100]))
 };
}
// Grade de sujeira em volta do veículo. x de lado, y para cima, z para a frente.
export const GRID=Object.freeze({x:14,y:8,z:20});
export const cellAt=(i,j,k)=>i+GRID.x*(j+GRID.y*k);
// Quanto barro aparece num ponto: embaixo acumula mais. A mesma conta está no desenho.
export const grimeSeen=(v,height)=>clamp(v*1.35-height*.75);
// Preço da lavagem: 1% do preço de loja, de R$ 5 em R$ 5. Sempre menos do que o veículo limpo devolve.
export const WASH=Object.freeze({rate:.01,least:10,reach:4.6,done:.9});
export const washPrice=price=>Number.isFinite(price)&&price>0?Math.max(WASH.least,Math.round(price*WASH.rate/5)*5):WASH.least;
// occ: células que têm lataria; dirt: sujeira 0..1 por célula (é alterada aqui); size: caixa em células do jogo.
// eye: altura dos olhos de quem lava. O que só se vê de cima não entra na conta: sai no enxágue final.
export function createWashJob({occ,dirt,size,eye=.9}){
 const {x:X,y:Y,z:Z}=GRID,seen=new Uint8Array(X*Y*Z),full=new Float32Array(X*Y*Z),wet=new Float32Array(X*Y*Z);let total=0,done=false;
 const first=(n,at)=>{for(let q=0;q<n;q++){const c=at(q);if(occ[c]){seen[c]=1;return;}}};
 for(let j=0;j<Y;j++)for(let k=0;k<Z;k++){first(X,i=>cellAt(i,j,k));first(X,i=>cellAt(X-1-i,j,k));}
 for(let j=0;j<Y;j++)for(let i=0;i<X;i++){first(Z,k=>cellAt(i,j,k));first(Z,k=>cellAt(i,j,Z-1-k));}
 for(let k=0;k<Z;k++)for(let i=0;i<X;i++)for(let j=Y-1;j>=0;j--)if(occ[cellAt(i,j,k)]){if((j+1)/Y*size.y<eye)seen[cellAt(i,j,k)]=1;break;}
 const each=f=>{for(let j=0;j<Y;j++)for(let k=0;k<Z;k++)for(let i=0;i<X;i++){const c=cellAt(i,j,k);if(seen[c])f(c,(j+.5)/Y);}};
 // Ponto da lataria na mira, em 0..1 dentro da caixa; null se o jato passar direto.
 const trace=(o,d,far=Infinity)=>{
  const s=[size.x,size.y,size.z],a=[o.x,o.y,o.z],b=[d.x,d.y,d.z];let t0=0,t1=far;
  for(let n=0;n<3;n++){if(Math.abs(b[n])<1e-9){if(a[n]<0||a[n]>s[n])return null;continue;}const p=-a[n]/b[n],q=(s[n]-a[n])/b[n];t0=Math.max(t0,Math.min(p,q));t1=Math.min(t1,Math.max(p,q));}
  const step=Math.min(size.x/X,size.y/Y,size.z/Z)*.4;
  for(let t=t0+1e-4;t<t1;t+=step){
   const x=(a[0]+b[0]*t)/s[0],y=(a[1]+b[1]*t)/s[1],z=(a[2]+b[2]*t)/s[2],i=Math.floor(x*X),j=Math.floor(y*Y),k=Math.floor(z*Z);
   if(i>=0&&j>=0&&k>=0&&i<X&&j<Y&&k<Z&&occ[cellAt(i,j,k)])return {x,y,z,t};
  }
  return null;
 };
 // Dá uma volta no veículo e tira da conta o que ninguém consegue enxergar, como o fundo da caçamba.
 const ring=[];for(let n=0;n<16;n++){const a=n*Math.PI/8,c=Math.cos(a),s=Math.sin(a),m=Math.max(Math.abs(c),Math.abs(s));ring.push([size.x/2+c/m*(size.x/2+.5),size.z/2+s/m*(size.z/2+.5)]);}
 for(let j=0;j<Y;j++)for(let k=0;k<Z;k++)for(let i=0;i<X;i++){
  const c=cellAt(i,j,k);if(!seen[c])continue;const x=(i+.5)/X*size.x,y=(j+.5)/Y*size.y,z=(k+.5)/Z*size.z,near=Math.max(size.x/X,size.y/Y,size.z/Z)*1.2;
  seen[c]=ring.some(([ox,oz])=>{const d=Math.hypot(x-ox,y-eye,z-oz),h=trace({x:ox,y:eye,z:oz},{x:(x-ox)/d,y:(y-eye)/d,z:(z-oz)/d});return !!h&&h.t>d-near;})?1:0;
 }
 each((c,h)=>{full[c]=grimeSeen(dirt[c],h);total+=full[c];});
 return {
  trace,seen,wet,get done(){return done;},
  progress(){if(done||!total)return 1;let n=0;each((c,h)=>{if(full[c])n+=Math.min(full[c],grimeSeen(dirt[c],h));});return n>=total*.9999?0:1-n/total;},
  // Água num ponto: limpa em volta, mais forte no meio, e deixa molhado. Devolve quanto barro saiu.
  spray(p,radius,dt){
   let out=0;
   for(let k=0;k<Z;k++){const dz=((k+.5)/Z-p.z)*size.z;if(Math.abs(dz)>radius)continue;for(let j=0;j<Y;j++){const dy=((j+.5)/Y-p.y)*size.y;if(Math.abs(dy)>radius)continue;for(let i=0;i<X;i++){
    const dx=((i+.5)/X-p.x)*size.x,r=Math.hypot(dx,dy,dz);if(r>radius)continue;const c=cellAt(i,j,k),n=Math.min(dirt[c],dt*6.5*(1-.6*r/radius));dirt[c]-=n;out+=n;wet[c]=Math.min(1,wet[c]+dt*6);
   }}}
   return out;
  },
  // A água escorre para baixo e vai secando.
  drain(dt){for(let j=0;j<Y;j++)for(let k=0;k<Z;k++)for(let i=0;i<X;i++){const c=cellAt(i,j,k);if(j+1<Y){const u=wet[cellAt(i,j+1,k)];if(u>wet[c])wet[c]+=(u-wet[c])*Math.min(1,dt*2.6);}if(wet[c])wet[c]=wet[c]<.01?0:wet[c]*(1-dt*.10);}},
  rinse(){done=true;dirt.fill(0);wet.fill(1);},
  mean(){let n=0,k=0;for(let c=0;c<seen.length;c++)if(seen[c]){n+=dirt[c];k++;}return k?n/k:0;}
 };
}
