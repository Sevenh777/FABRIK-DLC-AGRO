# LAB 0.1.181 — Fazendeiro novo na moto e na abertura (Etapa 2)

[Testar a moto](./index.html?visita=moto) · [Rever a chegada](./index.html?modo=carreira&visita=chegada). As duas visitas usam partidas próprias, separadas do Sandbox e da Carreira. Completa a [Etapa 1](FAZENDEIRO-FERRAMENTAS-0.1.178.md).

## O que mudou
- **Moto:** o piloto da SET7 Serra 250 é o fazendeiro novo. As mãos acompanham as manoplas em todo o curso do guidão; tronco, ombros e cabeça viram junto. Os pés ficam nas pedaleiras.
- **Câmera interna da moto:** aparecem só as luvas e os braços, que agora saem de baixo da vista. Antes, no guidão virado, a manga cobria parte da tela.
- **Abertura:** ele dirige com as mãos no aro, solta o volante, põe as pernas para fora, desce e vai até a frente da cabana. Os 19 segundos, a quebra do caminhão, a câmera e o botão de pular são os mesmos.
- **Segurança:** o modelo carrega em paralelo, sem segurar a abertura. Se falhar, moto e abertura seguem com o fazendeiro anterior. Se chegar depois que ele começou a sair do caminhão, a abertura termina com o anterior e o novo entra ao começar a andar. Nunca há dois na tela.

## Decisões técnicas
- `fazendeiro-corpo-001.js` guarda o que os três usos têm em comum: cópia do esqueleto (a malha é compartilhada) e o ajuste dos braços até um ponto, por cima da animação.
- Com o guidão no fim do curso, a mão de fora fica alguns centímetros além do alcance do braço. O braço estica essa diferença em vez de soltar a manopla.
- O trajeto da abertura não mudou. Como ele cobre a distância em cerca de 2 segundos, a passada sai mais para trote do que para caminhada. Andar devagar exigiria mudar os tempos da cena.

## Arquivos
- Novos: `fazendeiro-corpo-001.js`, `fazendeiro-moto-001.js` e este relatório.
- Alterados: `fazendeiro-animado-001.js`, `trail-bike-model-001.js`, `campaign-home-model-001.js`, `agro-truck-model-001.js` (só o nome do volante), `agro.js`, `index.html`, `agro.webmanifest`, `README.md`, `PROXIMA-TAREFA.md`. Em `verts-stock.js` e `verts-model.js` mudou só o número de cache.
- Testes: `tests/farmer-vehicles.mjs`, `tools/test-farmer-entry.mjs`, `tools/test-farmer-career.mjs` e a versão em `tools/test-career-entry.mjs` e `tools/test-sandbox-entry.mjs`.

## Saves
Nenhuma mudança. Preços, física da moto e regras também são os mesmos.

## Testes
- **Passaram:** os 517 testes de regras e as entradas da Carreira, do Sandbox, compacto, Q4, BRASA, estrada e as duas do fazendeiro.
- **Novos:** palmas a menos de 1 mm das manoplas em cinco posições de guidão, com suspensão e inclinação, nas duas câmeras; sola a menos de 4 mm da pedaleira; mãos no aro durante toda a direção; saída sem salto; um só fazendeiro; modelo que chega tarde; moto sem rede e nova tentativa ao montar. As medidas do modelo antigo continuam testadas, sem afrouxar.
- **Falha que já existia:** `tools/test-earthworks-flow.mjs`, linha 779 (o trator não avaria a moto estacionada). Continua igual, e o restante do roteiro não roda.
- **Navegador (Chromium, 844×390):** moto ligada, em curva e na câmera interna; abertura completa, pulada e sem os GLB. Sem erros de página além dos GLB bloqueados de propósito.
- **Custo na mesma cena da moto:** 350 chamadas de desenho com o piloto novo e 364 com o antigo; triângulos praticamente iguais (247,5 mil e 248,5 mil).

## Limitações
- Não testado em celular real: fluidez, toque e, na abertura, o tempo de carga do modelo em rede móvel.
