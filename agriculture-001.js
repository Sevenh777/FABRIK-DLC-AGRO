// Agricultural plots are independent of the industrial grid and save schema.
import {wheatStage,nextWheatChange,WHEAT_MATURE_TICKS,cropTicks,CROPS} from './crop-stages-001.js?v=005';
export {wheatStage,WHEAT_MATURE_TICKS};
export const AGRICULTURE_ENABLED=true;
const MAX_BAGGED=Number.MAX_SAFE_INTEGER;
// No gameplay limit in the Agro lab; only guard exact integer accounting.
export const MAX_FIELD_STOCK=Number.MAX_SAFE_INTEGER;
// SET7: quatro carretinhas no mínimo. Em talhões maiores, o dobro do volume anterior.
export const harvestTankCapacity=plot=>Math.max(96,2*Math.ceil(plot.area/3));
export const plotRect=(a,b)=>({x:Math.min(a.x,b.x),z:Math.min(a.z,b.z),
 width:Math.abs(a.x-b.x)+1,depth:Math.abs(a.z-b.z)+1});
const no=reason=>({ok:false,reason});
// Alcance do aspersor, em células, a partir do centro dele.
export const SPRINKLER_REACH=6;
export function createAgriculture(world,{protectedCell=()=>false,yieldQuarter=null,freeform=false,seeds=null,fertilizer=null,watering=false}={}){
 // Rega da Carreira: planta regada rende 5/4, a mesma regra da umidade no Sandbox.
 let sprinklers=[],sprayed=new Set();
 if(watering)yieldQuarter??=(p,j)=>p.watered?.[j]==='1'?5:4;
 const plots=new Map(),cells=new Uint32Array(world.W*world.H);
 const growing=new Map();
 let nextId=1,bagged=0,bags=Object.freeze({}),nextUpdate=Infinity;
 const addCount=(obj,crop,n)=>Object.freeze({...obj,[crop]:(obj[crop]??0)+n});
 const validCounts=(data,total)=>data&&typeof data==='object'&&!Array.isArray(data)&&Object.entries(data).every(([k,n])=>Object.hasOwn(CROPS,k)&&Number.isSafeInteger(n)&&n>=0)&&Object.values(data).reduce((a,n)=>a+n,0)===total;
 const now=()=>world.getClock?.()??0;
 function plan(p,t){
  const due=nextWheatChange(p,t);
  if(Number.isFinite(due)){growing.set(p.id,due);nextUpdate=Math.min(nextUpdate,due);}
  else growing.delete(p.id);
 }
 function updateClock(){
  const t=now();
  if(t<nextUpdate)return false;
  let changed=false;nextUpdate=Infinity;
  for(const [id,due] of growing){
   if(t>=due){plan(plots.get(id),t);changed=true;}
   else nextUpdate=Math.min(nextUpdate,due);
  }
  return changed;
 }
 function check(r,loading=false){
  if(!r||![r.x,r.z,r.width,r.depth].every(Number.isSafeInteger)||r.x<0||r.z<0||
   r.width<1||r.depth<1||r.width>world.W-r.x||r.depth>world.H-r.z)return no('Área fora do mapa');
  const road=world.publicRoads;
  // Vehicle and reservation checks share the same occupancy as ordinary construction.
  for(let z=r.z;z<r.z+r.depth;z++)for(let x=r.x;x<r.x+r.width;x++){
   if(loading&&(r.free||r.expanded)&&r.cover[(z-r.z)*r.width+x-r.x]==='.')continue;
   const i=world.idx(x,z);
   if(cells[i])return no('Já existe um terreno agrícola nessa área');
   if(!world.unlocked(i))return no('A região precisa estar desbloqueada');
   if(world.grid[i])return no('Há uma estrutura na área');
   if(world.waterAt(i)&&!(loading&&freeform))return no('A demarcação cruza um rio ou lago');
   if(!freeform&&world.land[i]!=null)return no('A demarcação cruza uma jazida');
   if(!freeform&&road?.mask[i])return no('A demarcação cruza uma estrada');
   if((!freeform&&(road?.buildings[i]||road?.timber?.clear.has(i)))||protectedCell(i,loading))return no('Área reservada do mapa');
   if(!loading&&world.fleet?.collision?.occupied(i))return no('Há um veículo na área');
  }
  return {ok:true};
 }
 // Conta só lados compartilhados com células reais, inclusive em campos em L.
 function adjacent(r,preferred){
  const sides=new Map();
  function touch(x,z){
   if(x<0||z<0||x>=world.W||z>=world.H)return;
   const id=cells[world.idx(x,z)];
   if(id)sides.set(id,(sides.get(id)??0)+1);
  }
  for(let x=r.x;x<r.x+r.width;x++){touch(x,r.z-1);touch(x,r.z+r.depth);}
  for(let z=r.z;z<r.z+r.depth;z++){touch(r.x-1,z);touch(r.x+r.width,z);}
  const id=sides.has(preferred)?preferred:[...sides.keys()].sort((a,b)=>sides.get(b)-sides.get(a)||a-b)[0];
  return plots.get(id)??null;
 }
 function extend(p,r){
  const x=Math.min(p.x,r.x),z=Math.min(p.z,r.z);
  const width=Math.max(p.x+p.width,r.x+r.width)-x,depth=Math.max(p.z+p.depth,r.z+r.depth)-z;
  function remap(source,empty){
   if(source==null)return null;
   const out=Array(width*depth).fill(empty);
   for(let j=0;j<source.length;j++)out[(p.z-z+Math.floor(j/p.width))*width+p.x-x+j%p.width]=source[j];
   if(empty==='.')for(let row=0;row<r.depth;row++){
    const start=(r.z-z+row)*width+r.x-x;
    out.fill('0',start,start+r.width);
   }
   return out.join('');
  }
  const plot=replace(p,{x,z,width,depth,area:p.area+r.width*r.depth,expanded:true,
   seasonArea:p.plantedAt===null?null:p.seasonArea??p.area,
   cover:remap(p.cover,'.'),treated:remap(p.treated,'0'),watered:remap(p.watered,'0')});
  fill(r,p.id);
  return {ok:true,plot,previous:p};
 }
 function fill(r,id){
  for(let z=r.z;z<r.z+r.depth;z++){
   const i=world.idx(r.x,z);
   if(!r.free&&!r.expanded)cells.fill(id,i,i+r.width);
   else for(let x=0;x<r.width;x++)if(r.cover[(z-r.z)*r.width+x]!=='.')cells[i+x]=id;
  }
 }
 function record(r,id,axis,plantedAt=null,stock=0,cover='0'.repeat(r.width*r.depth),tank=0,crop='wheat',stockCrops=stock?{wheat:stock}:{},treated=null,fertilized=0,portionRemainder=0,watered=null){
  const p=Object.freeze({id,x:r.x,z:r.z,width:r.width,depth:r.depth,area:r.free||r.expanded?cover.replaceAll('.','').length:r.width*r.depth,...(r.free?{free:true}:{}),...(r.expanded?{expanded:true,seasonArea:r.seasonArea??null}:{}),state:'prepared',axis,plantedAt,stock,cover,tank,crop,stockCrops:Object.freeze({...stockCrops}),treated,fertilized,...(watering?{watered}:{}),...(yieldQuarter?{portionRemainder}:{})});
  plots.set(id,p);fill(p,id);plan(p,now());return p;
 }
 function replace(p,changes){
  const next=Object.freeze({...p,...changes,...(p.expanded&&changes.plantedAt===null?{seasonArea:null}:{})});
  plots.set(p.id,next);plan(next,now());return next;
 }
 const validAxis=axis=>axis==='x'||axis==='z';
 // cut.dry só confere: responde quantas células mudariam, sem alterar o campo nem gastar sementes.
 function work(id,tool,x,z,dx,dz,cut=null){
  const p=plots.get(id);if(!p)return no('Terreno não encontrado');
  if(!Number.isFinite(x)||!Number.isFinite(z)||Math.abs(Math.hypot(dx,dz)-1)>1e-7||
   !Number.isFinite(dx)||!Number.isFinite(dz))return no('Percurso inválido');
  if(tool==='plow'&&p.plantedAt!==null)return no('Não é possível arar uma cultura em crescimento');
  if(tool==='seed'&&(p.plantedAt!==null||p.cover.includes('0')))return no('Are todo o terreno antes de semear');
  if(tool==='harvest'&&wheatStage(p,now())!=='ripe')return no('A cultura ainda não está madura');
  const parts={plow:['0','1'],seed:['1','2'],harvest:['2','0']}[tool];
  if(!Array.isArray(parts))return no('Implemento inválido');
  const [before,after]=parts,selected=new Set();
  // The cutter is in front of the combine. The plow and seeder trail the tractor.
  // Quem ensaca (mão ou colheitadeira velha) não usa o tanque do campo.
  const hand=cut?.hand===true,bag=hand||cut?.bag===true;
  const offset=hand?0:cut?.offset??(tool==='harvest'?.62:-.48);
  const width=cut?.halfWidth;
  const across=hand||cut?.single?[0]:width?[-width,-width*.5,0,width*.5,width]:[-.6,0,.6];
  for(const spread of across){
   const ix=Math.floor(x+dx*offset-dz*spread+.5)-p.x;
   const iz=Math.floor(z+dz*offset+dx*spread+.5)-p.z;
   if(ix<0||iz<0||ix>=p.width||iz>=p.depth)continue;
   const j=iz*p.width+ix;
   if(p.cover[j]===before)selected.add(j);
  }
  // Com sementes compradas, cada célula semeada gasta uma. Sem a opção, semear é livre.
  const seedLeft=tool==='seed'&&seeds?seeds.left(p.crop):Infinity;
  if(selected.size&&seedLeft<=0)return {...no('Sem sementes de '+CROPS[p.crop].toLowerCase()+'. Compre no Mercado Agrícola.'),needSeeds:true};
  let capacity=bag?MAX_BAGGED-bagged:harvestTankCapacity(p)-p.tank,tank=p.tank,done=0,produced=0,
   remainder=p.portionRemainder??0,cover=p.cover,full=false;
  for(const j of selected){
   if(done>=seedLeft)break;
   if(tool==='harvest'){
    const total=remainder+(yieldQuarter?yieldQuarter(p,j):4),qty=Math.floor(total/4);
    if(capacity<=0||qty>capacity){full=true;break;}
    remainder=total%4;produced+=qty;if(!bag)tank+=qty;capacity-=qty;
   }
   cover=cover.slice(0,j)+after+cover.slice(j+1);
   done++;
  }
  if(!done)return {ok:true,plot:p,changed:0,full:tool==='harvest'&&(full||capacity<=0)};
  if(cut?.dry)return {ok:true,plot:p,changed:done};
  if(seedLeft<Infinity)seeds.use(p.crop,done);
  if(bag&&tool==='harvest'&&produced){bags=addCount(bags,p.crop,produced);bagged+=produced;}

  let plantedAt=p.plantedAt;
  if(tool==='seed'&&!cover.includes('1'))plantedAt=now();
  const reset=tool==='harvest'&&!cover.includes('2');
  if(reset)plantedAt=null;
  const portion=yieldQuarter?{portionRemainder:reset?0:remainder}:{};
  return {ok:true,changed:done,produced,plot:replace(p,reset?{cover,plantedAt,tank,treated:null,fertilized:0,...(watering?{watered:null}:{}),...portion}:{cover,plantedAt,tank,...portion}),full:tool==='harvest'&&(full||capacity<=0)};
 }
 function manualWork(tool,x,z,dx,dz,cut=null){
  if(!freeform||![x,z,dx,dz].every(Number.isFinite)||Math.abs(Math.hypot(dx,dz)-1)>1e-7)return no('Percurso inválido');
  const hand=cut?.hand===true,offset=hand?0:cut?.offset??(tool==='harvest'?.62:-.48),w=hand?0:cut?.halfWidth??.6;
  const n=Math.max(1,Math.ceil(w/.30)),samples=new Map();
  for(let k=-n;k<=n;k++){
   const spread=w*k/n,a=Math.round(x+dx*offset-dz*spread),b=Math.round(z+dz*offset+dx*spread),i=world.idx(a,b);
   if(i>=0)samples.set(i,{x:a,z:b});
  }
  const touched=new Set(),created=[];
  let changed=0,reason='';
  if(tool==='plow')for(const [i,q] of samples){
   if(cells[i]){touched.add(cells[i]);continue;}
   const valid=check({...q,width:1,depth:1});
   if(!valid.ok){reason=valid.reason;continue;}
   if(cut?.dry){changed++;continue;}
   // Extend a neighbouring free plot only before seeding starts; never
   // resize a live crop, consume stock or overwrite a legacy field.
   const neighbours=[];
   for(const [u,v] of [[-1,0],[1,0],[0,-1],[0,1],[-1,-1],[-1,1],[1,-1],[1,1]]){
    const p=plots.get(cells[world.idx(q.x+u,q.z+v)]);
    if(p?.free&&p.plantedAt===null&&!p.cover.includes('2')&&!p.tank)neighbours.push(p);
   }
   const p=neighbours.sort((a,b)=>a.id-b.id)[0];
   if(!p){
    if(nextId>=0xffffffff)continue;
    const r={...q,width:1,depth:1,free:true};
    const f=record(r,nextId++,Math.abs(dx)>Math.abs(dz)?'x':'z',null,0,'1');
    touched.add(f.id);
   }else{
    const X=Math.min(p.x,q.x),Z=Math.min(p.z,q.z),W=Math.max(p.x+p.width,q.x+1)-X,D=Math.max(p.z+p.depth,q.z+1)-Z;
    const cover=Array(W*D).fill('.');
    for(let j=0;j<p.cover.length;j++)if(p.cover[j]!=='.')cover[(p.z+Math.floor(j/p.width)-Z)*W+p.x+j%p.width-X]=p.cover[j];
    cover[(q.z-Z)*W+q.x-X]='1';
    replace(p,{x:X,z:Z,width:W,depth:D,cover:cover.join(''),area:p.area+1});
    cells[i]=p.id;touched.add(p.id);
   }
   created.push(q);changed++;
  }
  for(const i of samples.keys())if(cells[i])touched.add(cells[i]);
  // Existing fields retain their normal crop cycle, including old rectangles.
  for(const id of touched){
   let p=plots.get(id);if(!p)continue;
   // Work on the exact swept samples, including a wide blade's interior.
   for(const [i,q] of samples)if(cells[i]===id){
    const current=plots.get(id),j=(q.z-current.z)*current.width+q.x-current.x;
    if(current.cover[j]!==({plow:'0',seed:'1',harvest:'2'}[tool]))continue;
    const out=work(id,tool,q.x,q.z,dx,dz,{hand,single:true,offset:0,dry:cut?.dry});
    changed+=out.changed??0;if(!out.ok)reason=out.reason;
   }
  }
  return {ok:true,changed,created,reason};
 }
 return {check,at:(x,z)=>plots.get(cells[world.idx(x,z)])??null,contains:i=>!!cells[i],list:()=>[...plots.values()],
  get:id=>plots.get(id)??null,bagged:()=>bagged,baggedCrops:()=>bags,updateClock,stage:p=>wheatStage(p,now()),work,manualWork,
  coverage:p=>{let raw=0,tilled=0,seeded=0;for(const v of p.cover){if(v==='0')raw++;else if(v==='1')tilled++;else if(v==='2')seeded++;}return {raw,tilled,seeded};},
  secondsLeft:p=>p.plantedAt===null?0:Math.ceil(Math.max(0,p.plantedAt+cropTicks(p)-now())*2/5),
  adjacent,
  demarcate(r,preferred){
   if(r?.free||r?.expanded)return no('Demarcação inválida');
   const c=check(r);if(!c.ok)return c;
   const p=adjacent(r,preferred);
   return p?extend(p,r):this.add(r);
  },
  add(r,axis='z'){
   if(r?.free||r?.expanded)return no('Use ferramentas para criar um campo livre');
   const c=check(r);if(!c.ok)return c;
   if(!validAxis(axis)||nextId>=0xffffffff)return no('Dados de terreno inválidos');
   return {ok:true,plot:record(r,nextId++,axis)};
  },
  // A cut/fill physically destroys the crop at that cell. Storage and the
  // field's identity survive; a raw cell must be worked again before sowing.
  disturb(x,z){
   if(!freeform)return false;
   const p=plots.get(cells[world.idx(x,z)]);if(!p)return false;
   const j=(z-p.z)*p.width+x-p.x;
   if(p.cover[j]==='0'||p.cover[j]==='.')return false;
   const cover=p.cover.slice(0,j)+'0'+p.cover.slice(j+1);
   const plantedAt=cover.includes('2')?p.plantedAt:null;
   const treated=plantedAt===null?null:p.treated?p.treated.slice(0,j)+'0'+p.treated.slice(j+1):null;
   replace(p,{cover,plantedAt,treated,fertilized:treated?treated.replaceAll('0','').length:0});
   return true;
  },
  fertilize(points){
   // Com adubo comprado, cada célula adubada gasta uma dose. Sem a opção, adubar é livre.
   const byPlot=new Map(),t=now();let left=fertilizer?fertilizer.left():Infinity;
   for(const {x,z} of points){
    const p=plots.get(cells[world.idx(x,z)]);
    if(!p||p.plantedAt===null||wheatStage(p,t)==='ripe')continue;
    const j=(z-p.z)*p.width+x-p.x;
    if(p.cover[j]!=='2'||p.treated?.[j]==='1')continue;
    if(!byPlot.has(p.id))byPlot.set(p.id,new Set());
    const which=byPlot.get(p.id);if(which.has(j))continue;
    if(left<=0)break;
    which.add(j);left--;
   }
   let changed=0;
   for(const [id,which] of byPlot){
    if(!which.size)continue;
    const p=plots.get(id),marks=(p.treated??'0'.repeat(p.cover.length)).split('');
    for(const j of which)marks[j]='1';
    replace(p,{treated:marks.join(''),fertilized:p.fertilized+which.size});changed+=which.size;
   }
   if(changed&&fertilizer)fertilizer.use(changed);
   return changed;
  },
  // Quantas células em crescimento ainda não foram regadas nesta safra.
  waterLeft:p=>!watering||!p||p.plantedAt===null||wheatStage(p,now())==='ripe'?0:(p.seasonArea??p.area)-(p.watered?.replaceAll('0','').length??0),
  // Cada célula precisa de água uma vez por safra. Devolve quantas foram regadas; dry só conta, sem regar.
  water(points,left=Infinity,dry=false){
   let changed=0;
   for(const {x,z} of points){
    if(changed>=left)break;
    const p=plots.get(cells[world.idx(x,z)]);if(!this.waterLeft(p))continue;
    const j=(z-p.z)*p.width+x-p.x,marks=p.watered??'0'.repeat(p.cover.length);
    if(p.cover[j]!=='2'||marks[j]==='1')continue;
    if(dry){changed++;continue;}
    replace(p,{watered:marks.slice(0,j)+'1'+marks.slice(j+1)});changed++;
   }
   return changed;
  },
  // Aspersores ligados à rede: cada um guarda as células que alcança.
  setSprinklers(list){
   sprinklers=list.map(({id,x,z})=>{
    const spots=[];
    for(let b=-SPRINKLER_REACH;b<=SPRINKLER_REACH;b++)for(let a=-SPRINKLER_REACH;a<=SPRINKLER_REACH;a++){
     const px=x+a,pz=z+b;
     if(Math.hypot(a,b)<=SPRINKLER_REACH+.3&&px>=0&&pz>=0&&px<world.W&&pz<world.H)spots.push({x:px,z:pz,d:a*a+b*b});
    }
    return {id,spots:spots.sort((p,q)=>p.d-q.d)};
   });
   sprayed=new Set(sprinklers.flatMap(s=>s.spots.map(q=>world.idx(q.x,q.z))));
  },
  // Quantas células de lavoura um aspersor em x,z alcançaria.
  sprinklerCover(x,z){
   let n=0;
   for(let b=-SPRINKLER_REACH;b<=SPRINKLER_REACH;b++)for(let a=-SPRINKLER_REACH;a<=SPRINKLER_REACH;a++)if(Math.hypot(a,b)<=SPRINKLER_REACH+.3&&this.at(x+a,z+b))n++;
   return n;
  },
  // Cada aspersor rega a célula seca mais próxima. Devolve os que trabalharam.
  sprinkle(){
   const busy=new Set();
   for(const s of sprinklers)if(s.spots.some(q=>this.water([q],1)))busy.add(s.id);
   return busy;
  },
  // Células secas que nenhum aspersor alcança: só estas pedem o regador.
  dryByHand(p){
   if(!this.waterLeft(p))return 0;
   let n=0;
   for(let j=0;j<p.cover.length;j++)if(p.cover[j]==='2'&&p.watered?.[j]!=='1'&&!sprayed.has(world.idx(p.x+j%p.width,p.z+Math.floor(j/p.width))))n++;
   return n;
  },
  rain(){
   let changed=false;
   // Uma chuva rega metade da lavoura, em células alternadas; o resto fica para o regador.
   for(const p of plots.values()){
    if(!this.waterLeft(p))continue;
    const old=p.watered??'0'.repeat(p.cover.length);
    const watered=[...old].map((v,j)=>p.cover[j]!=='2'||(p.x+j%p.width+p.z+Math.floor(j/p.width))%2?v:'1').join('');
    if(watered!==old){replace(p,{watered});changed=true;}
   }
   return changed;
  },
  setCrop(id,crop){
   const p=plots.get(id);
   if(!p||!Object.hasOwn(CROPS,crop))return false;
   if(p.crop===crop)return true;
   if(p.tank||p.plantedAt!==null||p.cover.includes('2'))return false;
   replace(p,{crop});return true;
  },
  unload(id){
   const p=plots.get(id);if(!p?.tank)return no('Tanque da colheitadeira vazio');
   const quantity=Math.min(p.tank,MAX_FIELD_STOCK-p.stock);
   if(!quantity)return no('Estoque cheio. Ensaque o trigo para liberar espaço.');
   return {ok:true,quantity,plot:replace(p,{tank:p.tank-quantity,stock:p.stock+quantity,stockCrops:addCount(p.stockCrops,p.crop,quantity)})};
  },
  withdrawTank(id,capacity){
   const p=plots.get(id);
   if(!p?.tank||!Number.isSafeInteger(capacity)||capacity<=0)return 0;
   const n=Math.min(p.tank,capacity);
   replace(p,{tank:p.tank-n});return n;
  },
  returnBags(crop,quantity){
   if(!Object.hasOwn(CROPS,crop)||!Number.isSafeInteger(quantity)||quantity<=0||quantity>MAX_BAGGED-bagged)return false;
   bags=addCount(bags,crop,quantity);bagged+=quantity;return true;
  },
  takeBags(crop,quantity){
   if(!Object.hasOwn(CROPS,crop)||!Number.isSafeInteger(quantity)||quantity<=0||(bags[crop]??0)<quantity)return false;
   bags=addCount(bags,crop,-quantity);bagged-=quantity;return true;
  },
  collect(id){
   const p=plots.get(id);if(!p?.stock)return no('Estoque da borda vazio');
   if(p.stock>MAX_BAGGED-bagged)return no('Limite de trigo ensacado atingido');
   bagged+=p.stock;
   for(const [crop,n] of Object.entries(p.stockCrops))bags=addCount(bags,crop,n);
   return {ok:true,quantity:p.stock,plot:replace(p,{stock:0,stockCrops:Object.freeze({})})};
  },
  remove(id){const p=plots.get(id);if(!p||p.stock||p.tank)return null;plots.delete(id);growing.delete(id);fill(p,0);return p;},
  snapshot:()=>({version:freeform?6:5,nextId,bagged,baggedCrops:bags,plots:[...plots.values()]}),
  load(data){
   if(data===undefined)return;
   if(plots.size||!(freeform?[1,2,3,4,5,6]:[1,2,3,4,5]).includes(data?.version)||!Array.isArray(data.plots)||data.plots.length>cells.length||
    !Number.isSafeInteger(data.nextId)||data.nextId<1||data.nextId>0xffffffff||
    (data.version>=2&&(!Number.isSafeInteger(data.bagged)||data.bagged<0)))throw Error('Terrenos agrícolas inválidos');
   const legacy=data.version===1;
   if(data.version>=5&&!validCounts(data.baggedCrops,data.bagged))throw Error('Estoque ensacado inválido');
   try{
    for(const p of data.plots){
     if(!Number.isSafeInteger(p?.id)||p.id<1||p.id>=data.nextId||plots.has(p.id)||
      !validAxis(p.axis)||p.state!=='prepared'||
      (p.free&&(!freeform||data.version!==6))||
      (p.expanded&&(p.expanded!==true||data.version<5||p.seasonArea!=null&&(!Number.isSafeInteger(p.seasonArea)||p.seasonArea<1||p.seasonArea>p.area||p.plantedAt===null)))||
      (p.free||p.expanded?(typeof p.cover!=='string'||p.cover.length!==p.width*p.depth||p.area!==p.cover.replaceAll('.','').length||p.area<1):p.area!==p.width*p.depth)||!check(p,true).ok)throw Error('Terreno agrícola inválido ou sobreposto');
     const plantedAt=legacy?null:p.plantedAt,stock=legacy?0:p.stock;
     const tank=data.version<4?0:p.tank;
     const cover=data.version<3?(plantedAt===null?'1':'2').repeat(p.area):p.cover;
     if((plantedAt!==null&&(!Number.isSafeInteger(plantedAt)||plantedAt>now()))||
      !Number.isSafeInteger(stock)||stock<0||!Number.isSafeInteger(tank)||tank<0||tank>harvestTankCapacity(p)||typeof cover!=='string'||cover.length!==p.width*p.depth||
      (p.free||p.expanded?/[^012.]/:/[^012]/).test(cover)||(plantedAt!==null&&(!cover.includes('2')||cover.includes('1')))||
      (!p.expanded&&plantedAt===null&&cover.includes('2')&&cover.includes('0')))throw Error('Safra ou estoque inválido');
     const crop=data.version>=5?p.crop:'wheat',stockCrops=data.version>=5?p.stockCrops:stock?{wheat:stock}:{};
     if(!Object.hasOwn(CROPS,crop)||!validCounts(stockCrops,stock))throw Error('Cultura ou estoque inválido');
     const treated=data.version>=5?p.treated??null:null;
     if(treated!==null&&(plantedAt===null||typeof treated!=='string'||treated.length!==p.cover.length||/[^01]/.test(treated)))throw Error('Adubação inválida');
     const fertilized=treated===null?0:treated.replaceAll('0','').length;
     const watered=watering?p.watered??null:null;
     if(watered!==null&&(plantedAt===null||typeof watered!=='string'||watered.length!==p.cover.length||/[^01]/.test(watered)))throw Error('Rega inválida');
     const rest=p.portionRemainder??0;
     if(yieldQuarter&&(!Number.isInteger(rest)||rest<0||rest>3))throw Error('Saldo da colheita inválido');
     record(p,p.id,p.axis,plantedAt,stock,cover,tank,crop,stockCrops,treated,fertilized,rest,watered);
    }
    nextId=data.nextId;bagged=legacy?0:data.bagged;bags=Object.freeze(data.version>=5?{...data.baggedCrops}:bagged?{wheat:bagged}:{});
   }catch(e){plots.clear();growing.clear();nextUpdate=Infinity;cells.fill(0);throw e;}
  }
 };
}
