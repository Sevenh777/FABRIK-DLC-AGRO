import {buildFertilizer,AXLE,BOOM,NOZZLES} from './fabse7-fertilizer-001.js?v=001';
import * as T from 'three';
import {createAutoHitch,hitchMatch,AUTO_HITCH_DISTANCE,AUTO_HITCH_ANGLE} from './auto-hitch-001.js?v=002';
import {UNIT} from './medium-fabse7-001.js?v=002';
import {buildPlow} from './fabse7-plow-001.js?v=005';
import {buildSeeder,ROWS,DROP} from './fabse7-seeder-001.js?v=002';
import {buildOldPlow,OLD_PLOW} from './old-plow-001.js?v=002';
import {buildOldSeeder,OLD_SEEDER} from './old-seeder-001.js?v=002';
import {buildOldHarvester,OLD_HARVESTER} from './old-harvester-001.js?v=002';

// CAD dimensions from the two lower eyes. +Z faces the tractor.
const LOW=-.48,HIGH=.17,DEPTH=19.2,unit=UNIT*1.03;
const reach=angle=>58+19*Math.cos(angle);
const models={
 plow:{build:buildPlow,label:'Arado',tip:37,half:76,depth:52,width:80},
 fertilizer:{build:buildFertilizer,label:'Adubadora',tip:AXLE,half:120,depth:128,width:120},
 seed:{build:buildSeeder,label:'Semeadeira',tip:DROP,half:Math.max(...ROWS),depth:90,width:73},
 // Só do trator velho: faixa estreita e o quadro pula de vez em quando, deixando falhas.
 oldPlow:{build:buildOldPlow,label:'Arado velho',work:'plow',hops:true,...OLD_PLOW},
 // Só do trator velho: duas linhas, e o dosador de cada uma emperra de vez em quando.
 oldSeed:{build:buildOldSeeder,label:'Plantadora velha',work:'seed',jams:true,...OLD_SEEDER},
 // Só do trator velho: corta trigo e canola, ensaca o grão e às vezes embucha.
 oldHarvest:{build:buildOldHarvester,label:'Colheitadeira velha',work:'harvest',chokes:true,...OLD_HARVESTER}
};
export const FAB_KIT=Object.freeze(['plow','seed','fertilizer']);
// back: recuo extra dos pinos nos tratores maiores que o FABSE7.
export function pinAt(p,angle=HIGH,back=0){
 const d=reach(angle)*unit+back;
 return {x:p.x-d*Math.sin(p.yaw),z:p.z-d*Math.cos(p.yaw),yaw:p.yaw};
}
function world(p,x,z){
 return {x:p.x+unit*(x*Math.cos(p.yaw)+z*Math.sin(p.yaw)),z:p.z+unit*(z*Math.cos(p.yaw)-x*Math.sin(p.yaw))};
}
export function covers(pin,x,z,pad=0,id='plow'){
 if(!pin)return false;
 const a=x-pin.x,b=z-pin.z,c=Math.cos(pin.yaw),s=Math.sin(pin.yaw),m=models[id];
 const u=Math.abs(a*c-b*s),v=-(a*s+b*c);
 if(v< -pad||v>m.depth*unit+pad)return false;
 if(id==='fertilizer'){
  if(Math.abs(v-BOOM*unit)<=4*unit+pad)return u<=120*unit+pad;
  return u<=(v<36*unit-pad?16:v<60*unit-pad?36:47)*unit+pad;
 }
 if(v<13*unit-pad)return u<=15*unit+pad;
 if(id==='seed'&&v>32*unit+pad){
  const w=(v>59*unit+pad?10:15)*unit+pad;
  return u<=w||Math.abs(u-m.half*unit)<=w;
 }
 return u<=m.width*unit+pad;
}
export function footprint(pin,blocked,id='plow'){
 if(id==='fertilizer'){
  for(const z of [15,29,41,54,67,80,93,106,116,BOOM]){
   const width=z===BOOM?120:z<36?16:z<60?36:47,n=Math.ceil(width/14);
   for(let i=-n;i<=n;i++){
    const q=world(pin,i*width/n,-z);if(blocked(q.x,q.z))return true;
   }
  }
  return false;
 }
 const m=models[id];
 for(let z=15;z<=m.depth+8;z+=11){
  const depth=Math.min(z,m.depth-1);
  for(let i=-6;i<=6;i++){
   const x=i*m.width/6;
   if(id==='seed'&&depth>32&&Math.min(Math.abs(x),Math.abs(Math.abs(x)-m.half))>(depth>59?11:16))continue;
   const p=world(pin,x,-depth);
   if(blocked(p.x,p.z))return true;
  }
 }
 return false;
}
export function compatible(p,pin,back=0){
 const {distance,angle}=hitchMatch(pinAt(p,LOW,back),pin);
 return distance<=AUTO_HITCH_DISTANCE&&angle<=AUTO_HITCH_ANGLE;
}
function placement(p,free,back){
 const base=pinAt(p,HIGH,back);
 if(free(base))return base;
 for(const x of [185,-185,260,-260]){
  const q={...world(base,x,0),yaw:p.yaw};
  if(free(q))return q;
 }
 for(let r=2;r<=12;r++)for(let i=0;i<16;i++){
  const a=i*Math.PI/8,q={x:p.x+r*Math.sin(a),z:p.z+r*Math.cos(a),yaw:p.yaw};
  if(free(q))return q;
 }
 return null;
}
export function createFabHitch(scene,v,saved,{height,free,valid,dry=()=>false,kit=FAB_KIT,random=Math.random,solid=()=>true}){
 const tractor=v.visual,back=tractor.hitchBack??0,auto=createAutoHitch({armed:true});
 const items=kit.map(id=>[id,models[id]]).map(([id,spec])=>({id,...spec,...spec.build(),parked:null,
  cut:{offset:-(reach(LOW)+spec.tip)*unit-back,halfWidth:spec.half*unit}}));
 const pick=id=>items.find(i=>i.id===id),plow=pick('plow'),seed=pick('seed'),fertilizer=pick('fertilizer');
 const sows=item=>!!item&&(item.work??item.id)==='seed';
 for(const item of items)if(item.jams)for(const row of item.rows){row.jam=0;row.jamIn=1+3*random();}
 let hop=0,hopIn=0,choke=0,chokeIn=2+3*random();
 let bend=0,axle=null;
 const wrap=a=>Math.atan2(Math.sin(a),Math.cos(a));
 // Project the axle behind the swivel without mutating state during collision probes.
 function hitchPose(p,angle=tractor.lift.rotation.x){
  const pin=pinAt(p,angle,back);
  if(mounted!==fertilizer)return pin;
  const pivot=world(pin,0,-16);
  const diff=axle?wrap(Math.atan2(pivot.x-axle.x,pivot.z-axle.z)-p.yaw):bend;
  const yaw=p.yaw+T.MathUtils.clamp(diff,-.95,.95);
  return {...world({...pivot,yaw},0,16),yaw};
 }
 let mounted=null,cycle=null,lowered=false,searchTime=0;
 function park(item,pin){
  const {root,tip}=item;
  item.parked=pin;scene.add(root);root.visible=true;root.scale.setScalar(unit);
  const end=world(pin,0,-tip),a=world(pin,-70,-tip),b=world(pin,70,-tip);
  root.position.set(pin.x,height(pin.x,pin.z)+DEPTH*unit,pin.z);
  root.rotation.set(Math.atan2(height(end.x,end.z)-height(pin.x,pin.z),tip*unit),pin.yaw,
   Math.atan2(height(b.x,b.z)-height(a.x,a.z),140*unit),'YXZ');
  if(item.deck)item.deck.rotation.x=0;
  item.animate?.(0,0,item!==fertilizer,height,unit);
 }
 function mount(item){
  const {root}=item;
  tractor.socket.add(root);root.position.set(0,0,0);root.rotation.set(0,0,0);
  if(item===fertilizer){
   axle=null;bend=Number.isFinite(saved?.bend)&&!item.parked?T.MathUtils.clamp(saved.bend,-.95,.95):0;
   if(item.parked)bend=wrap(item.parked.yaw-v.pose.yaw);
  }
  root.scale.setScalar(1);item.parked=null;mounted=item;v.tool=item.id;tractor.setAttached(true);
 }
 function parkedAt(x,z,pad=0,except=null){
  return items.some(i=>i.id!==except&&covers(i.parked,x,z,pad,i.id)&&solid(i.id));
 }
 function clear(item,pin,delivery=false){
  if(footprint(pin,(x,z)=>parkedAt(x,z,.13,item.id),item.id))return false;
  if(delivery&&item.id!=='plow'&&!item.id.startsWith('old')){
   // Preserve the departure lane for the tractor with the plow fitted.
   for(const z of [75,120,165,210,255])for(const x of back?[-68,0,68]:[-50,0,50]){
    const p=world(v.pose,x,z+back/unit);
    if(covers(pin,p.x,p.z,.16,item.id))return false;
   }
   for(const z of back?[15,60,120,180,225,270]:[15,60,120,180,225])for(const x of back?[-68,0,68]:[-50,0,50]){
    const p=world(pin,x,z);
    if(parkedAt(p.x,p.z,.12,item.id))return false;
   }
  }
  return free(pin,item.id,delivery);
 }
 // Restore the exact parked positions first. Only the missing tools need a new bay.
 v.tool=null;v.down=false;tractor.setAttached(false);
 for(const item of items){
  if(saved?.tool===item.id){mount(item);v.down=saved.down===true;continue;}
  const q=saved?.[item.id];
  if(q&&[q.x,q.z,q.yaw].every(Number.isFinite)&&valid(q,item.id)&&
    !footprint(q,(x,z)=>parkedAt(x,z,.05),item.id)){
   park(item,{x:q.x,z:q.z,yaw:q.yaw});
   if(saved[item.id+'Released']===true)auto.hold(item.id);
  }
 }
 for(const item of items)if(item!==mounted&&!item.parked){
  const q=placement(v.pose,p=>clear(item,p,true)&&(!mounted||
   !footprint(p,(x,z)=>covers(hitchPose(v.pose,v.down?LOW:HIGH),x,z,.14,mounted.id),item.id)),back);
  if(q)park(item,q);else item.root.visible=false;
 }
 function direction(item){
  if(!item.parked)return item.label+' sem vaga';
  const pin=pinAt(v.pose,LOW,back),a=item.parked.x-pin.x,b=item.parked.z-pin.z;
  const angle=Math.atan2(a,b)-v.pose.yaw,d=Math.hypot(a,b);
  if(d<.18)return item.label+' · '+(auto.held(item.id)?'avance 0,7 célula':compatible(v.pose,item.parked,back)?'dê ré para engatar':'alinhe os pinos');
  const side=Math.sin(angle)>.38?'à esquerda':Math.sin(angle)<-.38?'à direita':'';
  return item.label+' a '+d.toFixed(1)+' cél. '+(Math.cos(angle)<-.38?'atrás ':Math.cos(angle)>.38?'à frente ':'')+side;
 }
 function message(){
  if(cycle)return (cycle.pick?'Engatando ':'Soltando ')+cycle.item.label.toLowerCase()+'…';
  if(mounted===fertilizer)return dry()?'Adubadora vazia · compre adubo no Mercado Agrícola':v.down?'Adubadora baixada · avance para aplicar':'Adubadora em transporte';
  if(mounted)return mounted.label+(v.down?(sows(mounted)?' baixada · avance para semear':mounted.chokes?(choke>0?' embuchada · siga em frente e repasse':' baixada · avance para colher'):' baixado · avance para arar'):(sows(mounted)||mounted.chokes?' levantada':' levantado'));
  if(v.down)return 'Levante o engate e dê ré com os pinos alinhados';
  return items.map(direction).join(' • ');
 }
 function approach(travel,blocked=false){
  if(cycle||mounted)return false;
  const p=v.pose,pin=pinAt(p,LOW,back),ready=!v.down&&tractor.lift.rotation.x>=.28&&!blocked;
  return !!auto.update(items.map(item=>({id:item.id,pin,socket:item.parked,ready:ready&&!!item.parked,attach(){
   if(!clear(item,pin))return false;
   cycle={item,pick:true,pin,phase:0};return true;
  }})),p.speed??0,travel<0&&p.speed<0,p);
 }
 function release(towing){
  if(cycle||!mounted)return message();
  if(towing)return 'Solte o cabo de reboque primeiro.';
  if(Math.abs(v.pose.speed??0)>.005)return 'Pare o trator para operar o engate.';
  if(v.down||tractor.lift.rotation.x<HIGH-.01)return 'Levante o engate e aguarde o fim do movimento.';
  const pin=pinAt(v.pose,LOW,back);
  if(mounted===fertilizer&&Math.abs(bend)>.10)return 'Alinhe a adubadora antes de soltar.';
  if(!clear(mounted,pin))return 'Sem espaço livre atrás do trator.';
  cycle={item:mounted,pick:false,pin,phase:0};return message();
 }
 function step(dt){
  if(!cycle)return false;
  cycle.phase+=dt;
  if(cycle.phase>=.75&&!cycle.switched){
   cycle.switched=true;
   if(cycle.pick)mount(cycle.item);
   else{
    park(mounted,cycle.pin);auto.hold(mounted.id);
    mounted=null;tractor.setAttached(false);v.tool=null;
   }
  }
  if(cycle.phase<1.86)return false;
  cycle=null;return true;
 }
 const h=new T.Vector3();
 let previousYaw=v.pose.yaw;
 function update(dt,travel){
  const delta=v.pose.yaw-previousYaw;
  previousYaw=v.pose.yaw;
  lowered=false;
  if(!mounted){
   if(!cycle&&Math.abs(v.pose.speed??0)<.005&&(searchTime-=dt)<=0){
    searchTime=.5;
    for(const item of items)if(!item.parked){
     const pin=pinAt(v.pose,HIGH,back);
     if(clear(item,pin))park(item,pin);
    }
   }
   return;
  }
  lowered=!cycle&&v.down&&tractor.lift.rotation.x<=LOW+.015;
  // O arado velho pula: por meio segundo o quadro sobe e não corta.
  if(mounted.hops){
   if(lowered&&travel){if(hop>0)hop-=dt;else if((hopIn-=dt)<=0){hop=.5+.4*random();hopIn=1.2+1.6*random();}}else{hop=0;hopIn=Math.max(hopIn,.6);}
   if(hop>0)lowered=false;
  }
  // Embuchada: por um ou dois segundos a máquina passa sem cortar; o pé fica para repassar.
  if(mounted.chokes){
   if(lowered&&travel){if(choke>0)choke-=dt;else if((chokeIn-=dt)<=0){choke=.8+1.2*random();chokeIn=3+4*random();}}
   mounted.animate(dt,travel,lowered,height,unit,choke>0);
   if(choke>0)lowered=false;
   return;
  }
  if(mounted===fertilizer){
   const pin=hitchPose(v.pose),next=world(pin,0,-AXLE);
   const turn=wrap(pin.yaw-previousYaw+delta-bend);
   const roll=axle&&travel?((next.x-axle.x)*Math.sin(pin.yaw)+(next.z-axle.z)*Math.cos(pin.yaw)):0;
   bend=wrap(pin.yaw-v.pose.yaw);axle=next;
   fertilizer.animate(dt,roll,lowered,height,unit,bend,travel?turn:0);
   if(dry())fertilizer.mist.visible=false;
   return;
  }
  // Dosador emperrado: a linha passa sem soltar semente por um ou dois segundos.
  if(mounted.jams)for(const row of mounted.rows){
   if(!lowered||!travel)continue;
   if(row.jam>0)row.jam-=dt;else if((row.jamIn-=dt)<=0){row.jam=.8+1.2*random();row.jamIn=2+4*random();}
  }
  if(mounted.rows){
   const turn=travel?Math.atan2(Math.sin(delta),Math.cos(delta)):0;
   mounted.animate(dt,travel,lowered,height,unit,turn);return;
  }
  let target=0;const tool=mounted;
  if(lowered){
   tool.deck.localToWorld(h.set(0,0,0));
   const end=world(pinAt(v.pose,LOW,back),0,-tool.tip);
   target=T.MathUtils.clamp(Math.atan2(height(end.x,end.z)+DEPTH*unit-h.y,(tool.tip-14)*unit)-tractor.root.rotation.x,-.3,.3);
  }else if(hop>0)target=-.2;
  tool.deck.rotation.x+=(target-tool.deck.rotation.x)*(dt?1-Math.exp(-dt*16):1);
  if(lowered||hop>0)for(const {part,r} of tool.rollers)part.rotation.x+=travel/(unit*r);
 }
 // One sample per physical boot. The farm owns validation, inventory and crop changes.
 function sow(work){
  if(!lowered||!sows(mounted)||!v.down||cycle)return;
  const pin=pinAt(v.pose,LOW,back);
  for(const row of mounted.rows){
   if(row.jam>0)continue;
   const p=world(pin,row.x,-(mounted.drop??DROP)),result=work(p.x,p.z);
   if(result?.changed)row.feed=Math.min(Math.PI,row.feed+Math.PI/3);
   if(result?.needSeeds)break;
  }
 }
 function spray(){
  if(mounted!==fertilizer||!fertilizer.mist.visible||!lowered)return [];
  // The ground end of each fan lies 18 units behind the boom.
  return NOZZLES.map(x=>{
   h.set(x,-27,-18);fertilizer.bar.localToWorld(h);
   return {x:Math.round(h.x),z:Math.round(h.z)};
  });
 }
 function snapshot(){
  const state={down:!!mounted&&v.down};
  if(mounted===fertilizer)state.bend=bend;
  for(const item of items){
   state[item.id]=item.parked?{...item.parked}:null;
   if(item.parked&&auto.held(item.id))state[item.id+'Released']=true;
  }
  return state;
 }
 function attachedAt(x,z,pad=0){
  return !!mounted&&covers(hitchPose(v.pose),x,z,pad,mounted.id);
 }
 return {plow,seed,fertilizer,items,shiftParked(item,q){if(item.parked&&items.includes(item))park(item,q);},get work(){return mounted?.work??mounted?.id;},get hopping(){return hop>0;},get choked(){return !!mounted?.chokes&&choke>0;},get jammed(){return !!mounted?.jams&&mounted.rows.some(r=>r.jam>0);},straighten(){axle=null;bend=0;},hitchPose,spray,approach,release,driveInput:auto.driveInput,message,direction,step,update,sow,snapshot,
  get busy(){return !!cycle;},get working(){return lowered&&v.down&&!cycle;},
  get lower(){return cycle?cycle.phase<1.19:v.down;},
  get cut(){return mounted?.cut;},fill(amount){mounted?.fill?.(amount);},get label(){return mounted?.label;},
  parkedAt,attachedAt,contains:(x,z,pad=0)=>parkedAt(x,z,pad)||attachedAt(x,z,pad),
  dispose(){for(const item of items)item.dispose();}
 };
}
