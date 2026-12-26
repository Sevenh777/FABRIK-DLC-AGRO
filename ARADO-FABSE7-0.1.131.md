# LAB 0.1.131 — Arado do trator médio FABSE7

26/12/2026 · Branch `feat/fabse7-arado` · Base `main` em `5698bfe` · Aprovado com a revisão de engate da LAB 0.1.132.

## Entrega

O médio recebe um arado solto, sem custo adicional, inclusive em partidas que já tinham esse veículo. A entrega prioriza o espaço alinhado atrás dele e procura uma vaga próxima quando necessário. Sem vaga, o botão permite tentar novamente em local livre. Os outros implementos e seus modelos foram preservados. Nenhum som foi adicionado.

- `fabse7-plow-001.js` concentra geometria, posicionamento, colisão e animação. A torre fixa usa os dois olhais em ±10 e o pino superior 16 unidades acima. A barra articulada reúne sete hastes com molas, sete discos e duas rodas de profundidade. As peças foram agrupadas em cinco malhas.
- `medium-fabse7-001.js` mantém o terceiro ponto alinhado e restaura as travas na primeira atualização.
- `agro.js`, `index.html`, `campaign-001.js` e `agro.webmanifest` integram comandos, câmera externa, circulação, desembarque, persistência, catálogo e versão. A faixa de 2,19 células fica cerca de 1,61 célula atrás da origem do trator. O avanço com o arado embaixo usa `farm.work` na Carreira e `farm.manualWork` no Sandbox. A grade do campo arredonda a faixa para células inteiras.
- `README.md` e `PROXIMA-TAREFA.md` registram operação, escopo e próximos passos.

## Como avaliar

No Sandbox, abra Menu → Veículos → Lavoura → Trator médio FABSE7. Na Carreira, adquira o médio e embarque nele. Na LAB 0.1.132, alinhe a traseira com o engate levantado e dê ré. Espere a elevação terminar. Baixe o arado e avance. Confira a faixa nas curvas, levante, pare em piso livre, solte e avance para deixar o arado no local. Volte de ré, pare e engate outra vez.

## Saves e testes

As chaves dos dois modos continuam separadas. Em `fleetPos.medium`, `tool` admite apenas `plow` ou nulo. `plow` guarda posição e orientação quando estacionado. `down` preserva a posição de trabalho quando montado. Todos são opcionais. Uma gravação no meio do ciclo retoma a última configuração de acoplamento e não reproduz a transição parcial.

`tests/fabse7-plow.mjs` verifica os três pinos, o contato, o giro, as restrições, a colisão rotacionada e a restauração. `tools/test-earthworks-flow.mjs` cobre compra, engate, trabalho e retomada na Carreira. `tools/test-sandbox-entry.mjs` cobre os botões, faróis, faixa arada, desembarque seguro, recarga e soltura. `tools/test-career-entry.mjs` acompanha a nova versão.

```sh
node --no-warnings --experimental-vm-modules --test --test-concurrency=4 --test-reporter=spec tests/*.mjs tools/test-*.mjs
```

Os 373 testes passaram com tela simulada. A inspeção adicional em Chromium local conferiu o modelo no Sandbox e a animação em uma cena de apresentação. Faltam a avaliação visual do proprietário e o teste de fluidez em Android físico.
