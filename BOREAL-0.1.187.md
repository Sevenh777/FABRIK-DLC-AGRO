# SET7 Boreal · LAB 0.1.187

[Visão do motorista](./index.html?visita=boreal&camera=cabine) · [Câmera externa](./index.html?visita=boreal)

## Correções

Na versão 0.1.186, 32 pares de triângulos da cabine e 57 da carroceria dividiam uma área no mesmo plano e com a mesma orientação. Isso podia fazer a cor alternar conforme a câmera se movia. A contagem inclui faces ocultas.

- No Blender, foram reposicionados os acabamentos do painel, as laterais, a tela, os botões e os detalhes da frente e da traseira. Os elos agora se estreitam na face interna para fazer a curva sem cruzar o elo vizinho.
- Em `agro.js`, o plano de corte próximo da câmera externa do Boreal passou de 0,20 para 0,60 célula. Isso melhora a precisão em detalhes pequenos vistos de longe. A cabine continua em 0,05 para preservar o volante e o painel.
- As malhas em `modelos/boreal.js` e `modelos/boreal-cabine.js` mantêm a contagem de triângulos. Os módulos `boreal-001.js`, `verts-stock.js` e `verts-model.js` receberam novas versões de cache. A página, o manifesto e os testes de entrada acompanham a versão 0.1.187.

A escala, os controles, o engate e o formato dos saves permanecem iguais. As visitas usam a partida de teste separada do Boreal.

## Verificação

Os dois testes em `tests/boreal-faces.mjs` reproduzem as falhas na 0.1.186 e passam na 0.1.187. O primeiro compara triângulos dentro de cada conjunto rígido após a exportação. O segundo percorre 24 posições das duas esteiras em curva. Os seis testes específicos do Boreal passaram, incluindo as duas câmeras e o engate.

No Chromium com WebGL e profundidade de 24 bits, a câmera usou 0,05 célula de corte na cabine e 0,60 por fora. Foram conferidos os dois lados do painel, a dianteira e a traseira. Em uma vista lateral baixa, um implemento estacionado à frente da câmera cobriu parte das esteiras. A geometria delas foi conferida separadamente. Falta validar em Android físico e em telas com profundidade de 16 bits.

O roteiro geral de terraplanagem voltou a falhar no teste anterior de avaria da moto estacionada pelo outro trator, em `tools/test-earthworks-flow.mjs`. Nenhuma regra de dano foi alterada.
