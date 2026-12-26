# LAB 0.1.132 — Engate automático em marcha à ré

26/12/2026 · `feat/fabse7-arado` · Continuação do arado em `6b52d35`

## Operação

No FABSE7 com engate levantado e livre, alinhe os pinos e recue. Uma aproximação de até 0,12 célula e diferença angular de até 0,10 radiano permite o encaixe. O trator freia antes de baixar os braços. As travas fecham e o hidráulico levanta o arado. A ré fica bloqueada até soltar o comando ou avançar. Sem espaço, com cabo, em avaria ou com o engate baixo, o ciclo não começa.

Para estacionar, pare, levante e use **Soltar arado**. Avance pelo menos 0,7 célula para liberar outra aproximação. O jogo grava esse bloqueio no campo opcional `fleetPos.medium.plowReleased`. Partidas anteriores continuam válidas nas chaves independentes do Sandbox e da Carreira.

O arado e a semeadeira dos tratores pequeno e grande mantêm os modelos e os controles manuais. A frenagem automática também funciona com eles e com a carretinha do pequeno. O trator de esteiras mantém a troca interna. Esta versão não adiciona outros modelos ao FABSE7.

## Arquivos

- `auto-hitch-001.js`, `fabse7-plow-001.js` e `agro.js` cuidam da aproximação, dos controles e do save.
- `campaign-001.js`, `index.html` e `agro.webmanifest` atualizam a orientação, os botões, a versão e o cache.
- `README.md`, `PROXIMA-TAREFA.md` e `ARADO-FABSE7-0.1.131.md` registram a operação atual.

## Verificação

`tests/auto-hitch.mjs`, `tests/fabse7-plow.mjs` e `tests/farm-implements.mjs` cobrem frenagem, recusa sem travar o veículo, pinos, bloqueio após soltura e aproximação em ré contínua com os tratores pequeno e grande. Os roteiros em `tools/test-career-entry.mjs`, `tools/test-earthworks-flow.mjs` e `tools/test-sandbox-entry.mjs` verificam versão, compra, engate, aração, recarga e nova aproximação.

```sh
node --no-warnings --experimental-vm-modules --test --test-concurrency=4 --test-reporter=spec tests/*.mjs tools/test-*.mjs
```

A suíte passou com 378 testes e nenhuma falha. Os testes de entrada usam tela simulada. A sensibilidade dos comandos e o desempenho em Android físico continuam pendentes de avaliação.
