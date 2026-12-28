// Fullscreen needs a trusted user gesture in a browser tab. The installed
// game's manifest can request the fullscreen display mode at launch.
export function bindAgroFullscreen(doc,button){
 const win=doc.defaultView,root=doc.documentElement;
 const request=root.requestFullscreen??root.webkitRequestFullscreen;
 const enabled=typeof request==='function'&&(doc.fullscreenEnabled??doc.webkitFullscreenEnabled??true);
 const installed=()=>win.matchMedia?.('(display-mode: fullscreen)')?.matches===true;
 const active=()=>!!(doc.fullscreenElement??doc.webkitFullscreenElement)||installed();
 // Alguns navegadores só aceitam a orientação após entrar em tela cheia.
 function landscape(){
  try{Promise.resolve(win.screen?.orientation?.lock?.('landscape')).catch(()=>{});}
  catch{} // Sem suporte ou sem permissão, mantém os controles disponíveis.
 }
 landscape();
 if(!enabled||installed()){button.hidden=true;return;}
 let attempted=false,pending=false;
 let wasActive=active();
 const draw=()=>{
  const full=active();
  if(full&&!wasActive)landscape();
  wasActive=full;
  button.hidden=full||pending||!attempted;
 };
 function start(){
  if(pending||active())return;
  attempted=true;pending=true;draw();
  try{Promise.resolve(request.call(root)).catch(()=>{}).finally(()=>{pending=false;draw();});}
  catch{pending=false;draw();}
 }
 function first(e){
  if(attempted||active()||!e.isTrusted||doc.visibilityState==='hidden')return;
  if(e.type==='keydown'&&(e.repeat||/^(Escape|Tab|Alt|Shift|Control|Meta)$/.test(e.key)))return;
  if(win.navigator.userActivation?.isActive===false)return;
  start();
 }
 for(const type of ['pointerup','click','keydown'])doc.addEventListener(type,first,{capture:true,passive:true});
 doc.addEventListener('fullscreenchange',draw);doc.addEventListener('webkitfullscreenchange',draw);
 button.addEventListener('click',start);draw();
}
