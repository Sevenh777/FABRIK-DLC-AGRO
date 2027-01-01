// Implementos grandes da Carreira: cada unidade é comprada sozinha e serve em qualquer trator com engate de três pontos.
// Preços provisórios.
export const IMPLEMENT_SHOP=Object.freeze({
 plow:Object.freeze({name:'Arado',price:80,help:'Sete hastes. Serve em qualquer trator médio ou grande: dê ré alinhado para engatar.'}),
 seed:Object.freeze({name:'Semeadeira',price:120,help:'Seis linhas. Serve em qualquer trator médio ou grande. A semente é comprada à parte.'}),
 fertilizer:Object.freeze({name:'Adubadora líquida',price:150,help:'Barra larga. Serve em qualquer trator médio ou grande. Usa o adubo do Mercado Agrícola.'}),
});
export const IMPLEMENT_IDS=Object.freeze(Object.keys(IMPLEMENT_SHOP));
// Tratores que usam os implementos grandes.
export const PUSHERS=Object.freeze(['medium','tracked','q4','boreal','brasa']);
const spot=q=>q&&[q.x,q.z,q.yaw].every(Number.isFinite)?{x:q.x,z:q.z,yaw:q.yaw}:null;
// Lê a lista gravada. Partida antiga, com os implementos presos a cada trator, é convertida sem perder nenhum.
export function readImplements(save,owned=()=>true){
 const items=[],hitched={};
 if(Array.isArray(save?.implements)){
  const seen=new Set();
  for(const q of save.implements){
   if(!q||!Object.hasOwn(IMPLEMENT_SHOP,q.id)||typeof q.uid!=='string'||!/^imp\d{1,6}$/.test(q.uid)||seen.has(q.uid))continue;
   seen.add(q.uid);items.push({uid:q.uid,id:q.id,at:spot(q),held:q.held===true});
  }
  return {items,hitched};
 }
 const add=(id,at)=>{const uid='imp'+(items.length+1);items.push({uid,id,at,held:false});return uid;};
 for(const kind of PUSHERS){
  const f=save?.fleetPos?.[kind];if(!f||!owned(kind))continue;
  for(const id of IMPLEMENT_IDS){
   // O trator de esteiras trazia arado e semeadeira embutidos: viram dois implementos de verdade.
   const inside=kind==='tracked'&&id!=='fertilizer',at=spot(f[id]);
   if(f.tool===id){hitched[kind]=add(id,null);items.at(-1).held=true;}
   else if(at||inside)add(id,at);
  }
 }
 return {items,hitched};
}
export const implementRows=pool=>pool.items.map(i=>i.parked?{uid:i.uid,id:i.id,x:i.parked.x,z:i.parked.z,yaw:i.parked.yaw}:{uid:i.uid,id:i.id,held:true});
export function nextImplementId(pool){
 let n=1;while(pool.get('imp'+n))n++;
 return 'imp'+n;
}
