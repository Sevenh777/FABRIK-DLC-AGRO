# LAB 0.1.153 — Arado velho do trator velho

Primeiro implemento próprio do trator velho, pedido pelo proprietário: velho, enferrujado e pior que um arado novo.

## Como testar
1. Na Carreira, vá ao trator velho ao lado da cabana. O arado velho está estacionado atrás dele.
2. Entre e toque em **Ligar**.
3. Com o engate levantado, dê ré devagar, em linha reta, até os pinos se encontrarem. O arado engata sozinho.
4. Vá até o campo, toque em **Baixar arado velho** e avance. A terra fica arada atrás do trator.
5. Repare nas falhas: de tempos em tempos o arado pula e deixa um trecho sem arar. É preciso passar de novo.
6. Para soltar: pare, levante o arado e toque em **Soltar arado velho**. Ele fica estacionado onde você parou e a posição é salva.

## O modelo
- Arado de três discos côncavos, montados numa viga diagonal, com torre em A, raspadores, roda-guia traseira com mola e um bloco de concreto amarrado como peso.
- Vermelho desbotado, com a mesma textura de ferrugem do trator. O fio dos discos é de metal gasto.
- Os discos e a roda-guia giram quando o arado trabalha. O quadro acompanha o terreno e sobe quando pula.
- 9 malhas e menos de 3.000 triângulos.
- A página `trator-velho.html` agora mostra o arado velho no lugar do arado do FABSE7.

## Como ele trabalha
| | Arado velho | Arado FABSE7 |
|---|---|---|
| Largura arada | cerca de 2 células | cerca de 3 células |
| Falhas | pula por 0,5 a 0,9 s a cada 1,2 a 2,8 s, cerca de 25% do caminho sem arar | nenhuma |
| Trator | só o trator velho | só o trator médio FABSE7 |

O engate e a mecânica de estacionar, engatar e soltar são os mesmos do FABSE7.

## Correção junto
O botão de soltar implemento (por exemplo, "Soltar carretinha" no trator pequeno) ficava em cima do botão Ligar desde a 0.1.150. Agora ele fica à esquerda da partida.

## Arquivos
- `old-plow-001.js` (novo): modelo do arado velho e suas medidas.
- `fabse7-hitch-001.js` (v=004): o engate aceita uma lista de implementos por trator e faz o arado velho pular.
- `old-tractor-model-001.js` (v=002): compartilha a textura de ferrugem.
- `agro.js` (v=155): o trator velho recebe o engate com o arado velho; colisões e vagas valem para os implementos dos dois tratores.
- `agro.css` (v=065): posição dos botões de soltar.
- `trator-velho.html`: mostra o arado velho.
- `tests/old-plow.mjs` (novo, 4 testes) e `tools/test-career-entry.mjs`: o arado começa estacionado atrás do trator e engata dando ré.

## Testes
- Os testes de regras e os três roteiros completos (Carreira, Sandbox e terraplanagem) passaram.
- Num navegador simulado com tela de celular, na Carreira: o trator velho ligou, baixou o arado e arou uma faixa de 2 células de ponta a ponta do campo. Numa das corridas, uma linha ficou sem arar porque o arado pulou. Sem erros.
- Falta testar no celular.

## Ainda não feito
- Semeadeira e colheita velhas.
- O arado velho ainda não tem som nem poeira.
