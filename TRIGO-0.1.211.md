# LAB 0.1.211 — Trigo novo

O trigo plantado foi refeito no Blender pelas imagens de referência: touceiras com espigas de grãos facetados, pontas finas e folhas dobradas, em linhas fechadas sobre os canteiros.

## Como ver
- [Campo de trigo pronto no Sandbox](./index.html?visita=fazendeiro).
- Na Carreira, plante o campo inicial e acompanhe o crescimento.

## Etapas
| Etapa | Como aparece |
|---|---|
| Broto | Touceiras baixas de folhas, que já desenham as linhas |
| Crescimento | Folhas altas e primeiros talos, verde-escuro |
| Espigado | Espigas verdes formadas, campo fechado |
| Amadurecendo | O dourado chega em manchas, parte do campo antes da outra |
| Maduro | Campo todo dourado |

Antes a planta trocava de tamanho de uma vez a cada etapa. Agora ela cresce e muda de cor aos poucos **dentro** de cada etapa. Os tempos são os mesmos.

## Densidade
São 8 touceiras por célula em campo de qualquer tamanho, cada uma com 3 ou 4 espigas. Antes eram 6 plantas por célula no campo pequeno e só 1 ou 2 nos grandes, por isso ficavam ralos.

## Vento
Rajadas atravessam o campo e clareiam as espigas na passagem. Só a parte de cima dobra; a raiz fica parada. Funciona em todas as predefinições gráficas, inclusive a Clássica, que é a padrão do celular. Com "reduzir movimento" ligado no aparelho, o campo fica parado. Milho e canola mantêm o modelo antigo, mas também balançam.

## Desempenho
O campo é dividido em blocos, e cada bloco usa um de quatro modelos conforme a distância. Semear ou colher refaz só o bloco tocado. Triângulos e comandos de desenho da cena inteira, medidos com a mesma câmera:

| Cena | Antes | Agora |
|---|---|---|
| Campo 8×10, visão geral | 109 mil / 97 | 144 mil / 101 |
| Campo 8×10, câmera dentro do trigo | 101 mil / 87 | 204 mil / 91 |

O alcance dos detalhes segue a opção **Plantas** e diminui no modo economia.

## O que não muda
Tempo de crescimento, rendimento, preços, rega, colheita e saves.

## Arquivos
- `wheat-visual-001.js`: blocos, distância, crescimento, cor e vento.
- `modelos/trigo.js`: os modelos exportados do Blender.
- `agriculture-visual-001.js`: chama o trigo novo; milho e canola continuam aqui.
- `agro.js`: atualiza o campo a cada quadro e a cada tique.
- Testes: `tests/wheat-visual.mjs` (novo) e `tests/stages.mjs`. Este contava as plantas da malha antiga e agora conta as touceiras dos blocos.

## Testes
- 610 testes de regras e as 10 entradas passaram.
- No navegador, na Carreira: arar, semear, crescer por todas as etapas, colher parte, salvar e reabrir. Sem erros.
- Falta conferir o FPS num celular real.
