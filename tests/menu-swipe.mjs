import assert from 'node:assert/strict';
import test from 'node:test';
import {readFileSync} from 'node:fs';

test('os botões dentro do menu da operação deixam arrastar a lista; os controles continuam travados',()=>{
 const css=readFileSync(new URL('../agro.css',import.meta.url),'utf8');
 assert.match(css,/#operate button\{[^}]*touch-action:none/);
 assert.match(css,/#operate #operationMenu button\{touch-action:pan-y\}/);
 for(const [rule] of css.matchAll(/[^{}]*#operationMenu[^{}]*button[^{}]*\{[^}]*\}/g))assert.doesNotMatch(rule,/touch-action:(none|manipulation)/);
});
