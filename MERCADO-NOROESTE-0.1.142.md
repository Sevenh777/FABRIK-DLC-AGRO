# LAB 0.1.142 — Mercado no extremo noroeste

O centro da fachada em (4, 9) fica a 147,1 células em linha reta da cabana em (109, 112). É o limite em coordenadas inteiras para o modelo atual, que se estende quase quatro células para oeste e nove para norte. O pátio de entrega fica em (4, 12). O mapa continua com 192 × 192 células.

Em `market-001.js`, o ramal passa pela faixa seca acima do rio e encontra a estrada em (38, 33). A geometria do ramal usa uma malha instanciada. Em `agro.js`, a loja e o guia de transporte recebem o novo endereço somente depois da verificação do espaço. Se um campo ou estrutura ocupar o novo lote ou o acesso, o jogo tenta o endereço anterior. O save conserva suas chaves. Se o destino mudou, refaça a viagem manual para gravar a nova rota do caminhão.

A versão e o cache mudaram em `agro.js`, `agro.webmanifest` e `index.html`. Os testes de entrada em `tools/test-career-entry.mjs` e `tools/test-sandbox-entry.mjs` verificam a visita, a ligação à malha pública, a passagem do caminhão e os saves anteriores. Os testes usam tela simulada. As capturas em Chromium local não medem desempenho em celular físico.

O teste de deslocamento de troncos em `tools/test-earthworks-flow.mjs` seleciona terreno livre fora da cooperativa e do ramal. Os critérios de deslocamento e de cultivo continuam iguais.
