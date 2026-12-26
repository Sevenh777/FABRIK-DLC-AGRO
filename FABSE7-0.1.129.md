# Trator médio FABSE7 · LAB 0.1.129

Branch `feat/fabse7-medio`, base `6945f3f`. Mesclagem aprovada pelo proprietário em 26/12/2026.

## Como avaliar

1. Em **Veículos → Lavoura**, entre no **Trator médio FABSE7**. Veja os dois lados do capô, a traseira livre e o interior. Alterne a câmera.
2. Passe com um dos lados sobre um desnível. Observe a oscilação do eixo dianteiro, a inclinação do chassi apoiado no eixo traseiro e o amortecimento da cabine.
3. No menu, alterne os faróis até acender as luzes de trabalho. Alterne o giroflex. Observe a traseira ao desacelerar e dar ré.
4. Baixe e levante o engate. Os braços, os cilindros e o terceiro ponto acompanham o curso. Percorra um campo com o engate baixo e confira que o solo continua intacto.

## Integração

- `medium-fabse7-001.js` cria o modelo procedural, as rodas duplas, a direção com limite de 25°, a iluminação e o engate. `socket` expõe a origem do futuro implemento. `setAttached(true)` fecha as travas e ajusta a altura de transporte. Use `false` para liberar.
- `agro.js`, `index.html`, `campaign-001.js` e `set7-identity-001.js` integram comandos, câmera, nome e concessionária. Versão e cache atualizados, inclusive no manifesto.
- `heavy-ground-001.js`, `tractor-collision-001.js`, `sandbox-fleet-001.js` e `vehicle-exit-001.js` ajustam o apoio, dimensões, contatos e desembarque.
- O ID `medium`, a propriedade, o preço de R$ 620 e a posição foram mantidos. Ao abrir um save antigo, a seleção automática de arado ou semeadeira do médio é ignorada. A partida seguinte grava `tool: null` nesse veículo. Os saves da Carreira e do Sandbox permanecem separados.

## Limites

O movimento é uma simulação visual com amostragem do terreno e dos obstáculos. Cada par de pneus acompanha o próprio cubo. Implementos do médio e detecção de acoplamento físico serão desenvolvidos separadamente. O cabo de reboque do Sandbox continua disponível. A validação no Chromium usou WebGL por software. Desempenho e toque em Android real ainda precisam de avaliação.

Os 363 testes passaram. A suíte inclui o modelo em `tests/fabse7.mjs`, deformação e reparo, controles do Sandbox, entrada na Carreira e o fluxo integrado de terraplanagem.
