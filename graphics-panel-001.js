import {GRAPHICS_GROUPS,GRAPHICS_PRESETS,presetOf,applyPreset} from './graphics-settings-001.js?v=001';
// Cada linha é um grupo de botões; tocar aplica na hora e o jogo continua visível ao lado.
export function buildGraphicsPanel(body,{get,change,note}){
 const marks=[],node=(tag,cls,text)=>{const n=document.createElement(tag);if(cls)n.className=cls;if(text)n.textContent=text;return n;};
 const refresh=()=>{for(const m of marks)m();};
 function choices(name,values,current,pick){
  const row=node('div','gfx-choices');row.setAttribute('role','group');row.setAttribute('aria-label',name);
  for(const [id,label] of values){
   const b=node('button','',label);b.type='button';
   b.onclick=()=>{pick(id);refresh();};
   marks.push(()=>b.setAttribute('aria-pressed',String(current()===id)));row.append(b);
  }
  return row;
 }
 const presets=(...a)=>{const row=choices(...a);row.className+=' gfx-presets';return row;};
 if(note)body.append(node('p','gfx-note',note));
 body.append(node('h3','panel-group','Qualidade geral'),
  presets('Qualidade geral',Object.entries(GRAPHICS_PRESETS).map(([id,p])=>[id,p.name]),()=>presetOf(get()),id=>change(applyPreset(get(),id))));
 const status=node('p','gfx-note');status.setAttribute('role','status');body.append(status);
 marks.push(()=>{const id=presetOf(get());status.textContent=id==='custom'?'Personalizada: você mudou opções abaixo.':id==='classic'?'O visual original, o mais leve para o aparelho.':id==='ultra'||id==='high'?'Indicada para computador. No celular pode aquecer e perder fluidez.':'Se o jogo perder fluidez, escolha uma opção mais leve.';});
 for(const g of GRAPHICS_GROUPS){
  body.append(node('h3','panel-group',g.name));
  for(const o of g.options){
   const line=node('div','gfx-line');line.append(node('strong','',o.name));if(o.note)line.append(node('small','',o.note));
   line.append(choices(o.name,o.values,()=>get()[o.id],id=>change({...get(),[o.id]:id})));body.append(line);
  }
 }
 refresh();
}
