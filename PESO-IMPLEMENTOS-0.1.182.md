# LAB 0.1.182 — Implemento solto não trava mais o trator

[Testar com o Q4](./index.html?visita=q4). A visita usa partida própria, separada do Sandbox e da Carreira.

## O problema
O peso já existia (30/12/2026), mas uma segunda regra de colisão ainda tratava o implemento solto como parede. O arado, a semeadeira e a adubadora da FABSE7 seguravam até o trator grande, conforme o lado da batida. Exemplo medido: trator de 5.300 kg de frente para um arado de 520 kg andava só de 28% a 41% do caminho livre.

## O que mudou
- O veículo em movimento empurra o implemento ou a carretinha soltos. A segunda regra não o segura mais.
- Batida fora do centro faz o implemento escorregar para o lado e abrir caminho.
- O peso tira velocidade, mas não para o trator. O pequeno (1.450 kg) empurra uma semeadeira de 1.100 kg devagar.
- O que está no engate também empurra: trator com arado preso não trava em outro implemento.
- Implementos encostados andam juntos. O arrasto passa por valas e montes rasos.
- Preso contra parede, árvore ou veículo parado, o implemento ainda segura o trator. Basta dar ré.
- Dar ré alinhado ao próprio implemento continua sendo engate, não empurrão.
- Vale para os tratores (inclusive o velho da Carreira), a motoniveladora, a retroescavadeira e o caminhão mineiro.

## Arquivos
- Novos: `tools/test-ram-entry.mjs` e este relatório.
- Alterados: `agro.js`, `farm-implements-001.js`, `fabse7-hitch-001.js`, `tests/agro-mass.mjs`, `index.html`, `agro.webmanifest`, `README.md`, `PROXIMA-TAREFA.md`. Em `implement-helper-001.js` e nos testes de entrada mudou só o número de versão.

## Saves
Formato sem mudança. A posição do implemento empurrado já era salva. Preços e velocidade sem carga são os mesmos.

## Testes
- **Novo roteiro:** 280 contatos no Sandbox (8 máquinas, 5 implementos, frente e ré, vários ângulos) e 21 na Carreira. Ninguém parou nem atravessou o implemento. O menor avanço foi 55% da pista livre, com o trator pequeno.
- **Passaram:** os 517 testes de regras e as entradas da Carreira, do Sandbox, compacto, Q4, BRASA, estrada e as duas do fazendeiro.
- **Falha que já existia:** `tools/test-earthworks-flow.mjs`, linha 779, que exige avaria na moto estacionada. Não mexi: a mecânica de avaria aguarda decisão do proprietário.

## Limitações
- Escavadeira, GOLIATH, MECA, colheitadeira, UTV, picape e moto usam outras colisões e não mudaram.
- Não testado em celular real.
