# LAB 0.1.209 — Cabana refeita por dentro e por fora

A cabana da Carreira foi remodelada no Blender: interior, ferramentas na parede, exterior e porta.

**Ver agora:** `?modo=carreira&visita=chegada`

## Por dentro
- **Ferramentas:** painel emoldurado com ganchos, corda e prateleira. Penduradas estão a enxada, a foice e o regador que o fazendeiro usa na mão. Antes eram três peças diferentes das que ele pegava.
- **Móveis:** cama torneada com colcha de retalhos, mesa, cadeira de palha, prateleira com livros e potes, tapete e cortinas.
- **Lareira:** pedras separadas, viga de madeira, panela e lenha.
- **Baú de sementes:** tampa curva, ferragens e sacos dentro.
- **Paredes e piso:** tábuas individuais, rodapés e pregos.

## Por fora
- **Porta:** tábuas com tinta verde-azulada gasta, dobradiças de ferro compridas, fechadura, argola e coroa de folhas.
- **Paredes:** tábuas sobrepostas com remendos pregados, alicerce de pedra e chaminé de pedra.
- **Telhado:** zinco ondulado com ferrugem contínua. Os buracos do telhado, das paredes e a tábua solta saíram: a casa agora é velha, mas inteira. Uma vidraça da frente continua quebrada.
- **Detalhes:** venezianas, floreira, lampião, ferradura, barril, toco com machado e hera.

## A porta
- Gira no próprio batente, para fora, como antes.
- A folha tinha 2,9 m de altura e, ao abrir, atravessava a viga da varanda. Agora tem 2,6 m, com uma faixa de vidro em cima, e não encosta em nada no caminho.
- Por causa do giro, não há corrimão na frente nem à direita da varanda. Esses lados continuam sem passagem, como já eram: a entrada é pelos degraus.

## O que não muda
Saves, preços, cultivo, velocidades, tutorial, planta da casa e áreas em que o jogador anda ou é bloqueado.

## Arquivos
- Novos: `cabin-model-001.js` (montagem), `modelos/cabana-interior.js` e `modelos/cabana-casca.js` (peças exportadas do Blender, 1,3 MB; cerca de 0,7 MB compactadas), `tests/cabin-interior.mjs`.
- Alterados: `campaign-home-model-001.js`, `agro.js`, `tests/campaign-arrival.mjs`.
- Removido: `campaign-cabin-shell-001.js`, substituído pelos novos.

## Testes
- 604 testes de regras: todos passaram. Cinco são novos: móveis fora do caminho, ferramentas e baú no lugar, controle do tutorial, giro da porta livre e casca fechada.
- As 10 entradas no navegador passaram.
- Interior, exterior, porta aberta e abertura conferidos por fotos, sem erro.

## Custo
- A cabana foi de 9,5 mil para 47,5 mil triângulos. Os móveis (25 mil) só são desenhados com a câmera a menos de 9 células da casa.
- No quadro final da abertura, o total foi de 100 mil para 112 mil triângulos, e os comandos de desenho caíram de 91 para 80.
- O limite de triângulos da cabana no teste automático subiu de 11 mil para 50 mil.
- Falta conferir o FPS em celular real, principalmente dentro da casa.
