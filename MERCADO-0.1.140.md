# FABRIK Agro · LAB 0.1.140

Mercado Agrícola em avaliação na branch `feat/mercado-agricola`, sobre a versão 0.1.139. A aprovação para mesclar continua pendente.

## Visita

Abra `index.html?visita=mercado` para visitar a loja do Sandbox a pé. Avance pela varanda e passe entre as portas de vidro automáticas. No salão, circule em volta dos expositores e use a interação junto ao caixa. Na Carreira o acesso segue a indicação do mercado, depois da cabana. O acesso externo ao comércio e o ponto de venda do caminhão continuam disponíveis.

A área visitável é a loja. A divisória permite ver o estoque. A balança, os silos, a empilhadeira e a doca são cenográficos. Não há mudanças de preços, produtos ou regras de entrega.

## Implementação

- `market-001.js` cria fachada, varanda, interior, galpão, doca, silos e pátio. Agrupa peças repetidas por geometria e material, usa uma textura para as placas e oculta detalhes distantes. As portas deslizam por proximidade. O piso, as vitrines, os pilares e os móveis têm limites próprios para circulação.
- `agro.js` integra os dois locais, impede construção sobre a loja, libera a vegetação, ajusta o piso da câmera e reaproveita os menus comerciais. A câmera inicial da visita é opcional e exclusiva do Sandbox.
- `index.html`, `agro.webmanifest`, `README.md` e `PROXIMA-TAREFA.md` acompanham a versão.

## Compatibilidade e testes

Os endereços de atendimento e as chaves de gravação permanecem. O campo opcional `marketHall` identifica a instalação da loja. Quando o espaço está ocupado por um campo ou estrutura incompatível, o atendimento anterior permanece em vez de deslocar o conteúdo do jogador.

Os testes de entrada em `tools/test-career-entry.mjs` e `tools/test-sandbox-entry.mjs` cobrem entrada, comércio, colisões e preservação de um campo antigo. A suíte usa tela simulada. A inspeção em Chromium local usou câmeras de demonstração na cena do jogo. A fluidez e os controles precisam de avaliação em Android físico.
