import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const css=fs.readFileSync(new URL('../agro.css',import.meta.url),'utf8');

test('toda imagem e fonte citada no CSS existe',()=>{
 const files=[...css.matchAll(/url\("\.\/([^"?]+)/g)].map(m=>m[1]);assert(files.length>20);
 for(const f of new Set(files))assert(fs.existsSync(new URL('../'+f,import.meta.url)),f);
});
test('a madeira dos menus é leve: menos de 60 KB somando tudo',()=>{
 const size=fs.readdirSync(new URL('../modelos/',import.meta.url)).filter(f=>/^menu-(tabuas|moldura|botao-)/.test(f)).reduce((n,f)=>n+fs.statSync(new URL('../modelos/'+f,import.meta.url)).size,0);
 assert(size>0&&size<60000,String(size));
});
test('botões com tábua não perdem a imagem por um "border:" escrito depois',()=>{
 // A abreviação border: apaga border-image; nestes botões ela deixaria a cor antiga com letra clara.
 const ids=['vertsBuy','serviceMain','updateApply','logisticsConfirm','confirm','arrivalSkip','handTool','handChoose'];
 for(const [,sel,body] of css.matchAll(/([^{}]+)\{([^{}]*)\}/g))if(ids.some(id=>new RegExp('#'+id+'(:|$|,)').test(sel.trim())))assert(!/(^|;)border:/.test(body),sel.trim());
});
test('o verde antigo dos menus não voltou',()=>{
 for(const c of ['#1b3027','#2a4536','#21372c','#71856e','#1c3028','#182b24'])assert(!css.includes(c),c);
});
