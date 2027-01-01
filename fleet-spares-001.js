import * as T from 'three';

// Unidades extras de um mesmo veículo. O jogo dirige uma de cada modelo por vez; as outras
// ficam paradas aqui, sólidas e com o próprio estado, e trocam de lugar com a dirigida quando o jogador entra nelas.
// O avião fica de fora: a pista da fazenda recebe um só.
export const SPARE_KINDS=Object.freeze(['utv','bike','medium','truck','tractor','tracked','raptor','boreal','q4','brasa','compact','combine']);
export const kindOf=id=>String(id).split('#')[0];
const pose=p=>p&&[p.x,p.z,p.yaw].every(Number.isFinite)?{x:p.x,z:p.z,yaw:p.yaw}:null;
const plain=v=>v&&typeof v==='object'&&!Array.isArray(v)?JSON.parse(JSON.stringify(v)):{};
export function readSpares(rows,owned=()=>true){
 const out=[],seen=new Set();
 for(const r of Array.isArray(rows)?rows:[]){
  const at=pose(r),kind=r?.kind;
  if(!at||!SPARE_KINDS.includes(kind)||!owned(kind)||typeof r.uid!=='string'||!new RegExp('^'+kind+'#\\d{1,6}$').test(r.uid)||seen.has(r.uid))continue;
  seen.add(r.uid);out.push({uid:r.uid,kind,pose:at,state:plain(r.state)});
 }
 return out;
}
// model(kind): malha parada de exposição, com userData.offset até a origem de direção. level(pose): apoio no terreno.
export function createFleetSpares(scene,{model,level=()=>({})}){
 const list=[];
 function seat(holder,p){
  const g=level(p);
  holder.position.set(p.x,.006+(g.ground??0),p.z);holder.rotation.set(g.pitch??0,p.yaw,g.roll??0,'YXZ');
 }
 function shown(kind){
  const holder=new T.Group(),m=model(kind),o=m.userData.offset??{x:0,z:0};
  m.position.set(-o.x,0,-o.z);holder.add(m);holder.name='Unidade parada · '+kind;scene.add(holder);return holder;
 }
 function place(s){
  s.root??=shown(s.kind);seat(s.root,s.pose);
  const cart=s.kind==='compact'?pose(s.state.trailer):null;
  if(cart){s.cart??=shown('trailer');s.cart.visible=true;seat(s.cart,cart);}else if(s.cart)s.cart.visible=false;
 }
 return {list,get:uid=>list.find(s=>s.uid===uid)??null,
  of:kind=>list.filter(s=>s.kind===kind),
  add(kind,at,state={},uid=null){
   let n=2;while(list.some(s=>s.uid===kind+'#'+n))n++;
   const s={uid:uid??kind+'#'+n,kind,pose:{...at},state};list.push(s);place(s);return s;
  },
  remove(s){const k=list.indexOf(s);if(k<0)return;list.splice(k,1);s.root?.removeFromParent();s.cart?.removeFromParent();},
  move(s,at){s.pose=pose(at)??s.pose;place(s);return true;},place,
  snapshot:()=>list.map(s=>({uid:s.uid,kind:s.kind,...s.pose,...(Object.keys(s.state).length?{state:plain(s.state)}:{})})),
 };
}
