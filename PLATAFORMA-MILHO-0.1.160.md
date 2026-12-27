# LAB 0.1.160 — SET7 M8

## Como colher

O [teste do milharal](./index.html?visita=milho) começa com a plataforma de oito linhas levantada e a lavoura pronta. Ligue o motor, baixe a plataforma e avance. O teste grava em `.sandbox.m8`, separado da Carreira e do Sandbox normal. Ao voltar pelo mesmo link, a colheita continua do ponto salvo.

Na partida normal, a SET7 mantém a plataforma selecionada. Para trocar, pare fora de uma descarga com o motor ligado, levante a plataforma e use **Menu → Máquina → Soltar plataforma**. Recue pelo menos meia célula e pare. No mesmo menu, peça a outra plataforma. O depósito recolhe uma e entrega a outra no mesmo ponto, se houver espaço. Alinhe a boca do alimentador e avance devagar. O engate é automático.

A M8 aceita milho. Trigo e canola usam a plataforma de cereais. A colheitadeira entrega grãos e o fubá continua sendo produzido na moenda. A troca no depósito é instantânea e não simula um caminhão de entrega. O jogo mantém uma plataforma em uso ou no chão e a outra em reserva.

## Implementação e compatibilidade

- `corn-header-001.js` contém nove divisores, oito canais com garras defasadas e uma rosca com espiras opostas. O ponto de trabalho fica a 1,99 célula à frente e a faixa tem 2,76 células de largura. A colheita usa a grade de células do campo, sem simulação individual de espigas.
- `combine-model-001.js` troca apenas a geometria no chão e preserva os pivôs da SET7. O modelo com a M8, a grade e as instâncias de efeitos soma 11.072 triângulos em 20 lotes, fora o anel de indicação.
- `agro.js` controla a entrega, as colisões, o engate, a interface e a visita. `combineHeader` é opcional e `looseGrain` conserva a posição no chão. Saves antigos mantêm a plataforma de cereais. `farm-helpers-001.js` usa as medidas da M8 para milho. A seleção dos ajudantes acompanha a cultura.
- `index.html`, `agro.webmanifest` e os testes de entrada acompanham a versão.

## Verificação

`tests/grain-header.mjs` cobre maturação, culturas incompatíveis, capacidade, descarga, colisão, animação e trocas sucessivas. `tools/test-sandbox-entry.mjs` exercita a troca nos dois sentidos, o engate frontal, o corte e a reabertura sem modificar a partida normal. `tools/test-earthworks-flow.mjs` e `tools/test-career-entry.mjs` cobrem a Carreira. Os 457 testes da integração passaram com tela simulada, incluindo os quatro da plantadora velha da LAB 0.1.159. A abertura do milharal foi conferida em Chromium na prévia da M8. Sem medição em Android físico.
