// Visual phases use the same saved planting tick and harvest gate (0,4 s por tique).
export const WHEAT_PHASES=Object.freeze([
 Object.freeze({id:'sown',tick:0,label:'Semeado',color:'#b78760',detail:'Linhas finas e marcas de sementes'}),
 Object.freeze({id:'sprout',tick:120,label:'Broto',color:'#a8d45d',detail:'Folhas baixas e verde vivo'}),
 Object.freeze({id:'medium',tick:300,label:'Crescimento médio',color:'#74b755',detail:'Folhas mais altas e tufos verdes'}),
 Object.freeze({id:'full',tick:480,label:'Crescimento total',color:'#729642',detail:'Trigo alto, com espigas ainda verdes'}),
 Object.freeze({id:'ripening',tick:660,label:'Amadurecendo',color:'#c4a556',detail:'Espigas verdes e douradas misturadas'}),
 Object.freeze({id:'ripe',tick:900,label:'Pronto para colher',color:'#efc76c',detail:'Espigas douradas e colheita liberada'})
]);
export const SOIL_PHASES=Object.freeze({
 raw:Object.freeze({id:'raw',label:'Solo neutro',color:'#a88d6c',detail:'Terra compacta, clara e sem sulcos'}),
 prepared:Object.freeze({id:'prepared',label:'Solo arado',color:'#875937',detail:'Terra escura com sulcos largos'}),
 planting:Object.freeze({...WHEAT_PHASES[0],id:'planting',label:'Semeando'})
});
export const FIELD_LOOKUP=Object.freeze({...SOIL_PHASES,...Object.fromEntries(WHEAT_PHASES.map(p=>[p.id,p]))});
export const WHEAT_MATURE_TICKS=WHEAT_PHASES.at(-1).tick;
export function wheatStage(plot,clock){
 if(plot.plantedAt===null)return plot.cover.includes('0')?'raw':plot.cover.includes('2')?'planting':'prepared';
 const age=clock-plot.plantedAt;
 for(let i=WHEAT_PHASES.length-1;i>0;i--)if(age>=cropTick(WHEAT_PHASES[i],plot))return WHEAT_PHASES[i].id;
 return 'sown';
}
export function nextWheatChange(p,t){
 if(p.plantedAt===null)return Infinity;
 for(const stage of WHEAT_PHASES){
  const due=p.plantedAt+cropTick(stage,p);if(due>t)return due;
 }
 return Infinity;
}

export const CROPS=Object.freeze({wheat:'Trigo',canola:'Canola',corn:'Milho'});
// Trigo 6 min, canola 7 min 12 s e milho 9 min. Com adubo, o trigo ainda passa de 5 min.
const CROP_TICKS=Object.freeze({wheat:900,canola:1080,corn:1350});
export const cropTicks=p=>{
 const base=CROP_TICKS[p.crop]??WHEAT_MATURE_TICKS;
 return p.fertilized>0&&p.fertilized>=Math.ceil((p.seasonArea??p.area)*.5)?Math.ceil(base*.85):base;
};
export const cropName=p=>CROPS[p.crop]??CROPS.wheat;
const cropTick=(stage,p)=>Math.ceil(stage.tick*cropTicks(p)/WHEAT_MATURE_TICKS);
export const stockText=counts=>Object.entries(CROPS).filter(([id])=>counts?.[id]).map(([id,name])=>name+': '+counts[id]).join(' · ');

export const growTime=s=>s<60?s+' s':Math.floor(s/60)+' min'+(s%60?' '+s%60+' s':'');
// Ciclo 6 vezes mais longo desde a LAB 0.1.140: a planta de um save antigo mantém a fase em que estava.
export const GROWTH_PACE=6;
export function keepGrowth(save){
 if(save?.growth===GROWTH_PACE||!Number.isSafeInteger(save?.clock)||!Array.isArray(save.farm?.plots))return save;
 for(const p of save.farm.plots){
  if(!Number.isSafeInteger(p?.plantedAt)||p.plantedAt<0||p.plantedAt>save.clock)continue;
  const planted=save.clock-(save.clock-p.plantedAt)*GROWTH_PACE;
  // A umidade já acumulada no Sandbox acompanha o novo início.
  for(const row of Array.isArray(save.irrigation)?save.irrigation:[])if(Array.isArray(row)&&row[0]===p.id&&row[1]===p.plantedAt)row[1]=planted;
  p.plantedAt=planted;
 }
 return save;
}
