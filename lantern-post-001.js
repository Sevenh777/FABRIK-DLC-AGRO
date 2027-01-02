// Três postes antigos na beira da mata. Regras, sem Three.js.
// Quem encontra, conserta se quiser: não custa nada, não dá nada e nada avisa.
export const POSTS=Object.freeze([
 Object.freeze({x:119,z:128,r:9}),   // entre a cabana e o rio
 Object.freeze({x:77,z:90,r:8}),     // caminho do povoado antigo
 Object.freeze({x:98,z:47,r:9})      // ao norte do rio, perto da estrada
]);
export const POST_STEPS=Object.freeze(['Endireitar','Amarrar','Pendurar','Acender']);
export const POST={reach:1.7,glade:1.9,time:[1.3,1.5,1.5,.9]};
const whole=q=>Number.isInteger(q?.[0])&&Number.isInteger(q?.[1]);
// free(x,z): lugar livre para nascer; kept(x,z): basta para um poste que já estava na partida.
export function createPosts(old,{free,kept}){
 const saved=Array.isArray(old?.at)?old.at:[];
 const list=POSTS.map((want,n)=>{
  const q=saved[n],step=whole(q)&&Number.isInteger(q[2])?Math.max(0,Math.min(4,q[2])):0;
  if(whole(q)&&kept(q[0],q[1]))return {n,x:q[0],z:q[1],step};
  let best=null,score=Infinity;
  for(let z=want.z-want.r;z<=want.z+want.r;z++)for(let x=want.x-want.r;x<=want.x+want.r;x++){const d=Math.hypot(x-want.x,z-want.z);if(d<score&&d<=want.r&&free(x,z)){score=d;best={x,z};}}
  return best&&{n,...best,step};
 });
 const live=list.filter(Boolean);
 return {
  list:live,
  get lit(){return live.filter(p=>p.step===4).length;},
  near:(x,z)=>live.find(p=>p.step<4&&Math.hypot(p.x-x,p.z-z)<POST.reach)??null,
  label:p=>POST_STEPS[p.step]??null,
  work(p){if(!p||p.step>=4)return false;p.step++;return true;},
  glade:(x,z)=>live.some(p=>Math.hypot(p.x-x,p.z-z)<POST.glade),
  // Um poste sem lugar hoje guarda o que já foi feito nele.
  snapshot:()=>({v:1,at:list.map((p,n)=>p?[p.x,p.z,p.step]:whole(saved[n])?saved[n]:null)})
 };
}
