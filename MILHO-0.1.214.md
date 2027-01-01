# LAB 0.1.214 — Milho novo

Versão anterior: LAB 0.1.213. O pé de milho foi refeito no Blender pela imagem de referência: colmo facetado, folhas largas que sobem e quebram, três espigas com palha e cabelo (uma delas com os grãos à mostra), pendão no topo e raízes de escora.

## Como ver
- [Milharal pronto no Sandbox](./index.html?modo=sandbox&visita=milho).
- Na Carreira, escolha milho, semeie e acompanhe o crescimento.

## Etapas
| Etapa | Como aparece |
|---|---|
| Broto | Poucas folhas baixas, já em linha |
| Crescimento médio | Pé na altura da cintura, folhas abertas |
| Crescimento total | Pendão e espigas verdes, campo fechado |
| Amadurecendo | Pendão e folhas de baixo secam, em manchas pelo campo |
| Maduro | Grão amarelo à mostra, cabelo marrom, folhas de cima ainda verdes |

A planta cresce e muda de cor aos poucos dentro de cada etapa. O pé adulto tem perto de 2,4 m na escala do jogo.

## Densidade
São 8 pés por célula em campo de qualquer tamanho. Antes eram 6 no campo pequeno e só 1 ou 2 nos grandes.

## Vento
As rajadas são as mesmas do trigo. No milho, o colmo verga e as folhas batem soltas. Com "reduzir movimento" ligado no aparelho, o campo fica parado.

## Passagem dentro do milharal
O milho é mais alto que o fazendeiro e tapava a câmera. Agora os pés entre a câmera e o personagem se deitam para os lados e levantam quando ele sai. Vale a pé, de bicicleta, de moto e de UTV. É só visual: a lavoura não é danificada.

## Desempenho
Triângulos e comandos de desenho da cena inteira no Sandbox, com a mesma câmera e um campo 8×8:

| Cena | Antes | Agora |
|---|---|---|
| Campo inteiro | 468 mil / 852 | 512 mil / 853 |
| Câmera colada no milho | 272 mil / 401 | 432 mil / 405 |

Cada bloco do campo usa um de quatro modelos conforme a distância, como no trigo. O alcance segue a opção **Plantas** e diminui no modo economia.

## O que não muda
Tempo de crescimento, rendimento, preços, rega, colheita e saves. A canola continua com o modelo antigo.

## Arquivos
- `crop-visual-001.js`: antes `wheat-visual-001.js`; agora atende trigo e milho.
- `modelos/milho.js`: os modelos exportados do Blender.
- Testes: `tests/crop-visual.mjs`, antes `tests/wheat-visual.mjs`.

## Testes
- Todos os testes de regras e as 10 entradas passaram.
- No navegador, na Carreira: arar, semear milho, crescer por todas as etapas, colher parte, salvar e reabrir. Sem erros.
- Falta conferir o FPS num celular real.
