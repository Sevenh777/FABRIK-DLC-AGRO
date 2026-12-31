# LAB 0.1.180 — Colheita à mão mais rápida

Ajuste pedido pelo proprietário sobre a [0.1.179](FAZENDEIRO-GOLPES-0.1.179.md): o golpe da foice era o mais demorado dos quatro.

## O que mudou
| Colher | 0.1.179 | 0.1.180 |
|---|---|---|
| Tempo por célula | 2,4 s | **1,4 s** |
| A célula é cortada em | 1,1 s | **0,64 s** |
| Campo 4×6 da Carreira | 65 s | **41 s** |

A animação inteira foi acelerada em cerca de 1,7 vez, sem cortar partes do movimento. Vale na Carreira e no Sandbox, em primeira e terceira pessoa. Arar, semear e regar não mudaram.

Para ajustar de novo, basta trocar `time` e `hit` de `harvest` em `TOOLS` (`fazendeiro-animado-001.js`): a animação se adapta sozinha ao tempo.

## Arquivos
- `fazendeiro-animado-001.js`; versão e cache em `agro.js`, `index.html`, `agro.webmanifest`; `README.md` e `PROXIMA-TAREFA.md`.
- Testes: `tests/farmer-animated.mjs`, `tools/test-farmer-entry.mjs` e a versão em `tools/test-career-entry.mjs` e `tools/test-sandbox-entry.mjs`.

## Saves
Nenhuma mudança. Preços, regras de cultivo e velocidade de andar também são os mesmos.

## Testes
- **Passaram:** os 515 testes de regras e as entradas da Carreira, do Sandbox, compacto, Q4, BRASA, estrada e as duas do fazendeiro.
- **Falha que já existia na `main`:** `tools/test-earthworks-flow.mjs`, linha 779 (moto estacionada). As duas safras à mão que vêm antes passam; o restante do roteiro não roda.
- **Navegador (Chromium, 844×390):** fileira colhida pela câmera do jogo, sem erros de página.
- **Não testado:** celular real.
