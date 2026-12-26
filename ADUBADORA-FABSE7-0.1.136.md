# LAB 0.1.136 — Adubadora líquida FABSE7

Branch `feat/fabse7-adubadora` sobre `9edcb54`. Em avaliação.

## Operação

O engate automático usa a mesma aproximação de ré do arado. A lança articula nas curvas e as duas rodas giram conforme o deslocamento do eixo. O tanque acompanha a altura do terreno. A barra desce para aplicar e sobe para transporte. As pontas continuam abertas nos dois estados. Ao recuperar o veículo no Sandbox, o tanque volta alinhado.

Os 16 leques ocupam uma faixa de aproximadamente 3,46 células. O jogo transforma as saídas em pontos no mapa e arredonda para células inteiras. A orientação e a posição da barra determinam quantas células a faixa cobre. A função `farm.fertilize` valida as plantas e evita repetição. Sem economia de adubo, rega ou sons novos.

## Arquivos e persistência

- `fabse7-fertilizer-001.js` constrói o tanque, o chassi, as mangueiras, a bomba, as rodas, a barra e a névoa.
- `fabse7-hitch-001.js` coordena a articulação, a vaga, as colisões e o engate. Em `fleetPos.medium`, o valor `tool` aceita `fertilizer`. Os campos opcionais `fertilizer`, `fertilizerReleased` e `bend` guardam a vaga, o bloqueio de reengate e o ângulo. Saves anteriores recebem uma vaga livre.
- `fabse7-parts-001.js` compartilha a geometria facetada com a semeadeira. O arado e a semeadeira receberam os novos imports.
- `agro.js`, `campaign-001.js`, `index.html` e `agro.webmanifest` integram operação, câmera, dica e versão. Estado e instruções em `README.md` e `PROXIMA-TAREFA.md`.

## Validação

A suíte cobre a aplicação, a sobreposição, a articulação, as colisões e a soltura em `tests/fabse7-fertilizer.mjs`. Os testes de entrada dos dois modos usam tela simulada. Em `tools/test-sandbox-entry.mjs`, o médio dá ré até a vaga, conecta, baixa, avança e reabre com a adubadora.

Em Chromium local, o Sandbox confirmou a conexão por ré. Na cena de demonstração com o modelo do jogo, 25 células de cultivo receberam adubo. Faltam avaliação de desempenho e controle em Android físico e teste manual da adubadora na Carreira.
