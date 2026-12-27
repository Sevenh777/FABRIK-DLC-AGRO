# LAB 0.1.159 — Plantadora velha do trator velho

Segundo implemento próprio do trator velho: velho, enferrujado e pior que a semeadeira nova do FABSE7.

## Como testar
1. Na Carreira, compre sementes no Mercado Agrícola e deixe um campo arado.
2. Vá ao trator velho ao lado da cabana. A plantadora velha fica estacionada perto dele, ao lado do arado velho.
3. Entre e toque em **Ligar**. Se estiver com o arado, solte-o antes: pare, levante e toque em **Soltar arado velho**.
4. Com o engate levantado, dê ré devagar até os pinos da plantadora. Ela engata sozinha.
5. No campo arado, toque em **Baixar plantadora velha** e avance. Ficam duas fileiras semeadas atrás do trator.
6. Repare nas falhas: de tempos em tempos o dosador de uma linha emperra e ela passa sem soltar semente. É preciso passar de novo.
7. Sem sementes, ela avisa: "Sem sementes de trigo. Compre no Mercado Agrícola."
8. Para soltar: pare, levante e toque em **Soltar plantadora velha**. A posição é salva.

## O modelo
- Duas linhas presas numa barra empenada, com uma tala de remendo, e a mesma torre em A do arado velho.
- Cada linha tem:
  - facão sulcador e tubo de semente;
  - caixa de chapa galvanizada carcomida, com a tampa torta presa por arame;
  - dosador na lateral, tocado por corrente pela roda compactadora de ferro;
  - correntes de cobrir arrastando no chão.
- Cada linha sobe e desce com o terreno. As rodas compactadoras giram. O dosador gira quando a linha trabalha e só treme quando emperra.
- Vermelho desbotado, com a mesma textura de ferrugem do trator e do arado. Uma placa de marca apagada e um saco de semente vazio sobre a barra.
- A página `trator-velho.html` ganhou o botão **Engatar plantadora velha** (um implemento por vez).

## Como ela trabalha
| | Plantadora velha | Semeadeira FABSE7 |
|---|---|---|
| Fileiras por passada | 2, a cerca de 1 célula uma da outra | 3 |
| Falhas | o dosador de cada linha emperra por 0,8 a 2 s a cada 2 a 6 s, cerca de 25% do caminho | nenhuma |
| Sementes | gasta uma por célula semeada, do estoque comprado | igual |
| Trator | só o trator velho | só o trator médio FABSE7 |

Ela só emperra andando com a plantadora baixada. Parado, nada muda. O engate, o estacionamento e o save são os mesmos do arado velho.

## Saves antigos
Quem já tem o trator velho no save ganha a plantadora estacionada numa vaga livre perto dele na próxima vez que abrir o jogo. O arado continua onde estava.

## Arquivos
- `old-seeder-001.js` (novo): modelo e medidas da plantadora velha.
- `fabse7-hitch-001.js` (v=005): o engate aceita qualquer implemento de semear, e as linhas da plantadora velha emperram.
- `agro.js` (v=162): o trator velho recebe o arado e a plantadora; o plantio usa o trabalho do implemento engatado.
- `trator-velho.html`: mostra a plantadora velha.
- `tests/old-seeder.mjs` (novo, 4 testes) e `tools/test-career-entry.mjs`: arado e plantadora começam estacionados perto do trator.

## Testes
- Os testes de regras e os três roteiros completos (Carreira, Sandbox e terraplanagem) passaram.
- Num navegador simulado com tela de celular, na Carreira, com um campo de 4 × 6 arado:
  - Sem sementes, apareceu o aviso de compra.
  - Com 40 sementes de trigo, três passadas plantaram 7, 10 e 8 células de 12 possíveis nas duas fileiras. As falhas vieram do dosador emperrado.
  - Sem erros.
- Falta testar no celular.

## Ainda não feito
- Colheita velha.
- A plantadora velha ainda não tem som nem poeira.
