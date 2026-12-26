# LAB 0.1.135 — Semeadeira FABSE7 de três linhas

26/12/2026 · Feita em `feat/fabse7-semeadeira` como 0.1.133 e integrada à `main` 0.1.134 (`3b2238c`) com o número 0.1.135.

## Modelo e operação

- `fabse7-seeder-001.js` reproduz em low poly a estrutura vermelha, o reservatório metálico com tampa e alça, três caixas brancas e amarelas, dosadores, discos de abertura e fechamento, garfos, molas e rodas compactadoras. São 22 malhas agrupadas por peça móvel e 11.148 triângulos.
- As três linhas acompanham o relevo individualmente. As hastes variam de comprimento com o curso das rodas. Cada roda gira pela distância percorrida na curva. Os dosadores avançam quando a lavoura aceita sementes.
- `fabse7-parts-001.js` e `fabse7-plow-001.js` separam os componentes geométricos comuns do modelo do arado. `fabse7-hitch-001.js` controla posicionamento, encaixe automático em ré, elevação, liberação e colisão. Há uma vaga por implemento e apenas um pode ocupar o engate por vez.
- `agro.js` usa as posições das três saídas, a cerca de 1,86 célula atrás do centro do trator, com espaçamento de 0,721 célula. A grade arredonda cada passagem para células inteiras. A Carreira usa `farm.work` e o Sandbox usa `farm.manualWork`. O reservatório superior é visual. Esta etapa não aplica adubo nem altera os equipamentos dos demais tratores.
- `campaign-001.js`, `index.html` e `agro.webmanifest` atualizam a descrição e a versão. `README.md` e `PROXIMA-TAREFA.md` registram o uso e o estado da entrega.

## Saves

As chaves de partida seguem separadas. Em `fleetPos.medium`, `tool` pode ser `plow`, `seed` ou nulo. Quando a semeadeira está estacionada, `seed` guarda posição e orientação. O campo opcional `seedReleased` evita reconexão imediata. O arado conserva os campos anteriores. Ao carregar uma partida antiga, o jogo procura uma vaga para o equipamento ausente.

## Verificação

`tests/fabse7-seeder.mjs` e `tests/fabse7-plow.mjs` cobrem alinhamento, relevo, curvas, distribuição, soltura e restauração. Os roteiros em `tools/test-sandbox-entry.mjs`, `tools/test-career-entry.mjs` e `tools/test-earthworks-flow.mjs` verificam a entrada, a troca de implemento, a persistência e o esgotamento de sementes no meio de uma passada.

```sh
node --no-warnings --experimental-vm-modules --test --test-concurrency=4 --test-reporter=spec tests/*.mjs tools/test-*.mjs
```

Na integração, os 385 testes de regras e os três roteiros de entrada passaram, junto com o povoado antigo e a remoção do Éter. Os testes de entrada usam tela simulada. O teste adicional em Chromium local verificou o engate no Sandbox e a gravação do arado estacionado. A prévia animada usa os modelos do jogo em uma cena de apresentação. A fluidez e os comandos em Android físico ainda precisam de avaliação.
