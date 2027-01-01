// Venda de usados e desmonte na Carreira. Parâmetros de balanceamento juntos aqui.
export const USED=Object.freeze({
 rate:.6,                                       // parte do preço de loja que volta na venda
 clean:.05,                                     // a mais, se o veículo estiver limpo
 scrap:Object.freeze({old:150,bicycle:30})      // valor de peças do que já vinha na fazenda
});
export const usedPrice=(price,clean=false)=>Number.isFinite(price)&&price>0?Math.max(1,Math.floor(Math.round(price*(USED.rate+(clean?USED.clean:0))*100)/100)):0;
// O que já foi desmontado não volta a aparecer quando a partida reabre.
export const readScrapped=rows=>new Set((Array.isArray(rows)?rows:[]).filter(id=>Object.hasOwn(USED.scrap,id)));
// Por que esta unidade não pode sair agora; '' quando pode.
export function saleBlock({id,last=false,tractor=true,tool=false,cargo=0,busy=false}){
 if(Object.hasOwn(USED.scrap,id))return tractor?'':'Compre o trator pequeno antes de se desfazer dele.';
 if(id==='compact'&&last)return 'É o seu único trator pequeno. A fazenda precisa dele.';
 if(busy)return 'Pare o serviço dele primeiro.';
 if(tool)return 'Solte o implemento antes de vender.';
 return cargo>0?'Descarregue antes de vender.':'';
}
