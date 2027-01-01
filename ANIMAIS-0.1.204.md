# LAB 0.1.204 — Cervos e coelhos

Testar: [abrir perto de um bando](./index.html?visita=animais) ou andar pelo mato na Carreira e no Sandbox.

## Como se comportam
| | Coelho | Cervo |
|---|---|---|
| Vive | sozinho ou em dupla | em bando de três: um macho com galhada e duas fêmeas |
| Rotina | come, levanta o peito para olhar em volta, passeia aos pulinhos | pasta, ergue a cabeça, caminha perto do bando |
| Percebe você a pé | a cerca de 9 m: para, com as orelhas em pé | a cerca de 17 m: para e encara |
| Foge | a cerca de 4 m, em zigue-zague | a cerca de 9 m, a galope e com a cauda erguida; o bando inteiro vai junto |
| Veículo andando | foge a cerca de 12 m | foge a cerca de 18 m |

- Chegando devagar, dá para se aproximar mais antes de ele fugir.
- Veículo parado não assusta.
- Parado por um tempo, você deixa de ser ameaça e o bicho volta a comer.
- Os dois correm mais que o fazendeiro a pé.

## Onde aparecem
- No mato em volta do jogador, longe da concessionária, do mercado e das casas.
- Um bando muito distante some, e outro nasce longe ou fora da tela.
- Eles desviam de árvore, água, prédio, veículo e uns dos outros.

## O que não muda
- Não comem a plantação, não atacam e não podem ser caçados ou atropelados.
- Nada entra no save. Preços, cultivo e velocidades continuam iguais.
- Sem sons.

## Modelos
Feitos no Blender pelas imagens de referência, em escala real:

| | Altura | Comprimento | Largura | Triângulos |
|---|---:|---:|---:|---:|
| Cervo macho | 1,82 m com a galhada; 1,03 m no dorso | 1,56 m | 0,83 m na galhada | 1.544 |
| Coelho | 0,50 m até a ponta da orelha | 0,52 m | 0,27 m | 1.270 |

Cabeça, pescoço, orelhas, cauda e cada parte das pernas têm pivô próprio. As fêmeas usam o mesmo corpo, menores e sem galhada.

## Desempenho
- Até dois bandos de cervos e quatro de coelhos ao mesmo tempo. No modo Economia, um e três.
- Cada animal é um único desenho na tela. A rotina de todos levou menos de 0,1 ms por quadro no computador de teste.

## Testes
- 572 testes de regras: todos passaram. Onze são novos: nascimento, rotina, alerta, fuga do bando, zigue-zague, veículo, aproximação devagar, obstáculos, distância entre eles, limite do modo Economia e medidas dos modelos.
- Entradas Carreira, Sandbox, trator pequeno, fazendeiro (2), rastros, estradas, Q4, Boreal e BRASA: passaram.
- Navegador: 4 minutos de vida simulados em cada modo, com o jogador andando. Nenhum bicho em árvore, água, prédio ou parado na lavoura; nenhum salto de posição; nenhum erro.
- Falta celular real.
