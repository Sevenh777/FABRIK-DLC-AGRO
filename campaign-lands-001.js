// Terras da Carreira: malha fixa de lotes, alinhada para o campo inicial caber em um só.
const SIZE=16,COLS='ABCDEFGHIJKLMNOPQRSTUVWXYZ';
export function lotEdges(length,anchor,size=SIZE){
 const cuts=[0];
 // Sobras estreitas da borda ficam no lote ao lado.
 for(let v=anchor%size;v<length;v+=size)if(v>=size/2&&length-v>=size/2)cuts.push(v);
 return [...cuts,length];
}
export function createLands(world,starter,saved){
 const X=lotEdges(world.W,starter.x-7),Z=lotEdges(world.H,starter.z-4),cols=X.length-1,rows=Z.length-1;
 const find=(edges,v)=>{let k=0;while(v>=edges[k+1])k++;return k;};
 const lotAt=(x,z)=>world.idx(x,z)<0?-1:find(Z,z)*cols+find(X,x);
 const home=lotAt(starter.x,starter.z),owned=new Set([home]);
 const valid=id=>Number.isInteger(id)&&id>=0&&id<cols*rows;
 if(Array.isArray(saved))for(const id of saved)if(valid(id))owned.add(id);
 const rect=id=>{const c=id%cols,r=Math.floor(id/cols);return {x:X[c],z:Z[r],width:X[c+1]-X[c],depth:Z[r+1]-Z[r]};};
 const useful=[];
 function info(id){
  if(!valid(id))return null;
  const c=id%cols,r=Math.floor(id/cols),q=rect(id);
  if(useful[id]===undefined){
   let n=0;
   for(let z=q.z;z<q.z+q.depth;z++)for(let x=q.x;x<q.x+q.width;x++){
    const i=world.idx(x,z);if(!world.waterAt(i)&&!world.publicRoads.mask[i]&&world.land[i]==null&&!world.protectedCells.has(i))n++;
   }
   useful[id]=n;
  }
  const ring=Math.max(Math.abs(c-home%cols),Math.abs(r-Math.floor(home/cols)));
  const near=[[1,0],[-1,0],[0,1],[0,-1]].some(([a,b])=>c+a>=0&&c+a<cols&&r+b>=0&&r+b<rows&&owned.has(id+a+b*cols));
  return {...q,id,name:'Lote '+COLS[c]+(r+1),useful:useful[id],owned:owned.has(id),
   price:10*Math.round((60+useful[id]*.6)*(1+.15*Math.max(0,ring-1))/10),forSale:!owned.has(id)&&near};
 }
 return {count:cols*rows,lotAt,info,owns:(x,z)=>owned.has(lotAt(x,z)),
  covers(q){for(let z=q.z;z<q.z+q.depth;z++)for(let x=q.x;x<q.x+q.width;x++)if(!owned.has(lotAt(x,z)))return false;return true;},
  // Terra que já tem uso (saves antigos, cabana) passa a ser do jogador, sem cobrança.
  claim(q){for(let z=q.z;z<q.z+q.depth;z++)for(let x=q.x;x<q.x+q.width;x++){if(q.cover?.[(z-q.z)*q.width+x-q.x]==='.')continue;const id=lotAt(x,z);if(id>=0)owned.add(id);}},
  buy(id,ledger){
   const lot=info(id);
   if(!lot?.forSale)return {ok:false,reason:lot?.owned?'Este lote já é seu.':'Compre antes um lote vizinho a ele.'};
   if(!ledger.spendCash(lot.price))return {ok:false,reason:'Saldo insuficiente.'};
   owned.add(id);return {ok:true,lot:info(id)};
  },
  owned:()=>[...owned],snapshot:()=>[...owned].sort((a,b)=>a-b)};
}
