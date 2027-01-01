# LAB 0.1.216 — Canola nova

Versão anterior: LAB 0.1.215. A canola foi refeita no Blender pela imagem de referência: haste central com o cacho maior, ramos laterais, flores de quatro pétalas, botões na ponta, vagens verdes abaixo das flores, folhas grandes recortadas com nervura clara e raízes.

## Como ver
- [Campo de canola no Sandbox](./index.html?modo=sandbox&visita=canola). Abre com as flores abrindo; em cerca de 3 minutos está pronta para colher.
- Na Carreira, escolha canola, semeie e acompanhe o crescimento.

## Etapas
| Etapa | Como aparece |
|---|---|
| Broto | Poucas folhas recortadas, em linha |
| Crescimento médio | Folhas grandes e a haste subindo com os botões |
| Crescimento total | Florada: começa em botão verde e abre em amarelo, em manchas pelo campo |
| Amadurecendo | As flores viram vagens verdes, que secam aos poucos |
| Maduro | Planta e vagens cor de palha |

A planta cresce e muda de cor aos poucos dentro de cada etapa. Adulta, passa de 1,2 m na escala do jogo.

## Densidade e vento
São 8 plantas por célula em campo de qualquer tamanho. As rajadas são as mesmas do trigo e do milho. Com "reduzir movimento" ligado no aparelho, o campo fica parado.

## O que não muda
Tempo de crescimento, rendimento, preços, colheita e saves. O campo de visita usa um save separado.

## Arquivos
- `modelos/canola.js`: os modelos exportados do Blender, em quatro níveis de detalhe.
- `crop-visual-001.js`: agora atende as três culturas.
- `agriculture-visual-001.js`: as plantas antigas saíram, porque nenhuma cultura as usava mais.
- Testes: `tests/crop-visual.mjs`.

## Testes
- Testes de regras e as 10 entradas passaram.
- No navegador, na Carreira: arar, semear canola, crescer por todas as etapas, colher parte, salvar e reabrir. Sem erros.
- Falta conferir o FPS num celular real.
