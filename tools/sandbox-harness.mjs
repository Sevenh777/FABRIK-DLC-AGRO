// Tela simulada em comum. Cada roteiro do Sandbox executa em seu próprio processo,
// para que as cenas 3D mantidas no cache de módulos sejam liberadas entre roteiros.
import * as T from 'three';
import assert from 'node:assert/strict';
import {readFileSync,writeFileSync} from 'node:fs';
const dir=new URL('../',import.meta.url);
const file=n=>new URL(n,dir);
const src=readFileSync(file('agro.js'),'utf8');
const map=JSON.parse(readFileSync(file('mapa-fabrik.json'),'utf8'));
const els=new Map(),storage=new Map();let reloads=0,failActiveWrite=false;
const noop=()=>{};
const brush=new Proxy({createLinearGradient:()=>({addColorStop:noop}),createRadialGradient:()=>({addColorStop:noop}),getImageData:()=>({data:new Uint8Array(4)}),measureText:t=>({width:t.length*12})},{get:(t,key)=>t[key]??noop});
const doc={hidden:false,addEventListener:noop,removeEventListener:noop,getElementById:id=>els.get(id),createElement:tag=>element(tag),getRootNode:()=>doc};
function element(tag){return {tag,dataset:{},style:{setProperty:noop},hidden:false,open:false,clientWidth:390,clientHeight:720,width:390,height:720,listeners:{},captureListeners:{},
 classList:{add:noop,remove:noop,toggle:noop,contains:()=>false},getContext:()=>brush,getRootNode:()=>doc,focus:noop,setAttribute:noop,
 setPointerCapture:noop,hasPointerCapture:()=>false,releasePointerCapture:noop,children:[],append(...children){for(const child of children)child.parentNode=this;this.children.push(...children);},prepend(...children){for(const child of children)child.parentNode=this;this.children.unshift(...children);},before(...children){const p=this.parentNode;if(p){for(const child of children)child.parentNode=p;p.children.splice(p.children.indexOf(this),0,...children);}},after(...children){const p=this.parentNode;if(p){for(const child of children)child.parentNode=p;p.children.splice(p.children.indexOf(this)+1,0,...children);}},
 querySelector(){return element("span");},replaceChildren(...children){this.children=[];this.append(...children);}, addEventListener(n,fn,opt){(this.listeners[n]??=[]).push(fn);if(opt?.capture)(this.captureListeners[n]??=[]).push(fn);},removeEventListener:noop,
 getBoundingClientRect:()=>({left:0,top:0,right:390,bottom:720,width:390,height:720}),showModal(){this.open=true;},close(){this.open=false;}};}
const html=readFileSync(file('index.html'),'utf8');
for(const [,id] of html.matchAll(/id="([^"]+)"/g))els.set(id,element(id));
for(const id of ['coopMode','campaignMode','coopInvite','coopLobby'])assert(!els.has(id),'controle legado presente: '+id);
doc.body=element('body');doc.documentElement=element('html');doc.defaultView=globalThis;
Object.assign(globalThis,{Path2D:class{},document:doc,window:globalThis,innerWidth:390,innerHeight:720,devicePixelRatio:1,addEventListener:noop,requestAnimationFrame:()=>1,cancelAnimationFrame:noop,localStorage:{getItem:k=>storage.get(k)??null,removeItem:k=>storage.delete(k),setItem:(k,v)=>{if(failActiveWrite)throw Error('QuotaExceededError');storage.set(k,v);}},
 fetch:async()=>({ok:true,json:async()=>map}),location:{search:'',reload:()=>reloads++},matchMedia:()=>({matches:false,addEventListener:noop})});
class Renderer{domElement=element('canvas');count=0;ratio=1;setSize(){}setPixelRatio(n){this.ratio=n;}render(){this.count++;}}
globalThis.gameThree={...T,WebGLRenderer:Renderer};
const transformed=src.replace("import * as T from 'three';","const T=globalThis.gameThree;")
 .replace("boot().catch(e=>{console.error(e);uiText(hint,'Não foi possível abrir o FABRIK Agro. '+e.message);});","await boot();");

const entry=file('.sandbox-entry-'+process.pid+'.mjs');
writeFileSync(entry,transformed+'\nexport {canTractor,handSwing,jumpWalk,looseGrain,startDrive,drive,electrics,moveDrive,moveWalk,marketView,fireRing,fireView,tickFire,mecaVertsResetPose,tickVortex,vortexFlight,vortexView,vehicleCovers,moveAux,mode,walk,fleetDamage,walkingVehicles,pedestrianClear,gameMode,AGRO_SAVE_KEY,world,farm,earth,verts,sandboxTrees,demolition,irrigation,riverTrial,campAux,campaign,coopState,save,startAux,startTractor,tractor,tractorDrive,largeRack,gradeTractor,renderer,camera,orbit,tractorCam,applyTractorCamera,viewAt,scene,excavatorClear,batGround,heavyGround,env,backhoeClear,backhoeSupport,backhoeTerrainPassable,mecaClear,mecaSurface,moveParkedVehicle,gripFree,releaseGripYaw,canWalk,fleetTargets,holiday,holidayVisual,holidayBadge,snowView,snowActive,startWalk,recoveryClear,perfMode,perfGate,showPerformance,showGraphics,gfx,settings,farmer,farmerModel,handTools,handActive,starterId,campArrival,campSites,finishArrival,jumpHeight,campaignWalkStatus,inspectAhead,campHome,openHouseMural};\nexport function frames(n){let t=last;for(let i=0;i<n;i++){t+=1000/60;loop(t);}}');
const key='fabrik.agro.lab.save.v1.sandbox';
export {entry,els,key,map,storage,doc,noop};
export function failWrites(on){failActiveWrite=on;}
