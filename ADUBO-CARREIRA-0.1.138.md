# LAB 0.1.138 — Compra e gasto de adubo na Carreira

26/12/2026 · Base `main` em `0777a8d` (LAB 0.1.137) · Aguardando avaliação.

## Como funciona

1. Com o trator médio FABSE7 ou o avião comprado, o Mercado Agrícola mostra **Comprar adubo**.
2. Um tambor custa R$ 10 e aduba 24 células. Também há a compra de cinco tambores. O preço é provisório.
3. Cada célula adubada gasta uma dose. Terra vazia, planta madura e célula já adubada não gastam nada.
4. O aviso mostra quanto resta. Sem adubo, a névoa para e o jogo manda comprar no mercado.
5. O avião da Carreira usa o mesmo estoque.

O efeito na lavoura não mudou: com metade do campo adubado, a planta cresce em 85% do tempo. Adubar o resto não acelera mais. A tela de compra mostra quantas células faltam em cada campo.

No Sandbox, adubar continua livre.

## Save

Campo opcional `campaign.fertilizer`. Partida antiga que já tem o médio ou o avião recebe 48 doses uma única vez. Máquina comprada a partir de agora começa sem adubo.

## Arquivos

`campaign-001.js` (estoque e compra), `agriculture-001.js` (gasto por célula), `fabse7-hitch-001.js` (adubadora vazia) e `agro.js` (mercado, estoque, avisos e avião). Testes em `tests/campaign-fertilizer.mjs`, `tests/fabse7-fertilizer.mjs` e `tools/test-career-entry.mjs`.

## Verificação

392 testes de regras e os três roteiros de jogo passaram. O roteiro da Carreira aduba com o trator, esvazia o estoque, reabre o save e compra no balcão. O gasto pelo avião usa a mesma função, mas não foi testado em voo. Falta testar em Android.
