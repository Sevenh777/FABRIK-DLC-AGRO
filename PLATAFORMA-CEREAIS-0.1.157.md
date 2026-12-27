# LAB 0.1.157 — Plataforma de cereais SET7

## Como testar

1. Abra o [Sandbox](./index.html?visita=colheitadeira) ou assuma a SET7 na Carreira. A plataforma começa engatada e levantada.
2. Ligue o motor, escolha **Baixar plataforma** e avance sobre trigo ou canola maduros. Observe a rotação do molinete e da rosca, o movimento da faca, o nível no graneleiro e a saída de palha. Ao encher, descarregue pelo lado da escada.
3. Levante a plataforma e pare fora da descarga, com o motor ligado. Use **Menu → Máquina → Soltar plataforma** e espere o implemento assentar. Recue para se afastar.
4. Aproxime o alimentador pelo centro, de frente e em linha reta. O engate é automático. Experimente salvar e reabrir com a plataforma no chão.

## Integração

- `grain-header-001.js` define a malha, os movimentos, a compatibilidade das culturas e as medidas de trabalho. A faixa tem 3,53 células de largura e a faca fica a 1,97 célula à frente da origem da máquina.
- `combine-model-001.js` articula o alimentador, aciona o implemento e emite palha após o corte. A contagem da máquina com plataforma, grade e efeitos foi de 11.090 triângulos em 22 lotes, sem o indicador separado.
- `agro.js` mantém o corte manual em `farm.work`, controla engate e colisões e grava a posição opcional da plataforma solta em `looseGrain`. Saves sem o campo iniciam com ela engatada.
- `farm-helpers-001.js` adota a faixa da plataforma em trigo e canola. O milho mantém a simulação anterior dos ajudantes e requer outro implemento para corte manual.
- `index.html` e `agro.webmanifest` atualizam versão e cache.

## Verificação

`tests/grain-header.mjs` verifica culturas, maturação, geometria e animação. Os testes de entrada de Carreira e Sandbox e o fluxo em `tools/test-earthworks-flow.mjs` cobrem condução, corte, descarga, reabertura e reengate. Na prévia, os 446 testes passaram e a visita à colheitadeira foi aberta em Chromium. Na integração com o MAMMOTH H-797, os 449 testes passaram com tela simulada. Os controles e os dados salvos dos dois veículos coexistem. Sem medição em Android físico.
