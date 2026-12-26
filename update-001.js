// Verificador de versão. Roda separado do agro.js: se o jogo não abrir, ainda dá para atualizar.
export function newerVersion(a,b){
 const parts=v=>/^\d+\.\d+\.\d+$/.test(v??'')?v.split('.').map(Number):null;
 const x=parts(a),y=parts(b);if(!x||!y)return false;
 for(let i=0;i<3;i++)if(x[i]!==y[i])return x[i]>y[i];
 return false;
}
export const pageVersion=html=>/id="labVersion"[^>]*>\s*LAB (\d+\.\d+\.\d+)/.exec(html)?.[1]??null;
// Mantém o modo de jogo e troca só a versão no endereço.
export function updateUrl(href,version,stamp){
 const url=new URL(href);
 url.searchParams.set('v',version.replace(/\./g,''));url.searchParams.set('reload',stamp);
 return url.href;
}
// O jogo registra como salvar quando termina de abrir. Devolve '' se deu certo, ou o motivo da falha.
let saveGame=null;
export function beforeUpdate(fn){saveGame=fn;}

export function startUpdater({doc=document,page=location,load=(...a)=>fetch(...a),every=120000}={}){
 const current=/(\d+\.\d+\.\d+)/.exec(doc.getElementById('labVersion').textContent)?.[1]??'';
 const get=id=>doc.getElementById(id),banner=get('updateNotice'),apply=get('updateApply');
 const buttons=['checkUpdate','operationUpdate'].map(get),labels=['checkUpdateLabel','operationUpdateLabel'].map(get);
 let next='',dismissed='',checking=false,updating=false;
 const label=text=>{for(const e of labels)e.textContent=text;};
 function show(version){
  next=version;get('updateVersion').textContent='LAB '+current+' → LAB '+version;
  get('updateStatus').textContent='Sua partida fica salva neste navegador.';
  banner.hidden=false;
 }
 async function check(force=false){
  if(checking||updating||!force&&doc.hidden)return;
  checking=true;if(force){label('Verificando…');for(const b of buttons)b.disabled=true;}
  try{
   const url=new URL('./index.html',page.href);url.searchParams.set('check',Date.now());
   const r=await load(url.href,{cache:'no-store'});if(!r.ok)throw Error('HTTP '+r.status);
   const version=pageVersion(await r.text());if(!version)throw Error('versão ausente');
   if(newerVersion(version,current)){label('Atualizar para a LAB '+version);if(force||version!==dismissed)show(version);}
   else if(force)label('LAB '+current+' é a mais nova');
  }catch{if(force)label('Sem resposta. Tente de novo');}
  finally{checking=false;for(const b of buttons)b.disabled=false;}
 }
 get('updateLater').onclick=()=>{dismissed=next;banner.hidden=true;};
 apply.onclick=()=>{
  if(updating||!newerVersion(next,current))return;
  updating=true;apply.disabled=true;
  let problem='';
  try{problem=saveGame?.()??'';}catch{problem='Não foi possível salvar a partida.';}
  if(problem){updating=false;apply.disabled=false;get('updateStatus').textContent='Atualização cancelada. '+problem;return;}
  get('updateStatus').textContent='Atualizando…';
  page.replace(updateUrl(page.href,next,Date.now()));
 };
 for(const b of buttons)b.onclick=()=>check(true);
 setInterval(()=>check(),every);
 doc.addEventListener('visibilitychange',()=>{if(!doc.hidden)check();});
 return check();
}
