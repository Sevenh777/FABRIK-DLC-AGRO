# LAB 0.1.217 — Canola contínua e passagem na lavoura

Versão anterior: LAB 0.1.216.

## Flor à meia distância
Perto do fazendeiro a flor tinha pétalas. Alguns passos à frente ela virava um triângulo amarelo grande, e o campo mostrava uma divisa.

O que mudou:
- Os modelos de meia distância usam as mesmas flores e vagens, nas mesmas posições, com menos triângulos em cada uma.
- O modelo de longe tem flores miúdas espalhadas, sem triângulos grandes.
- As vagens maduras ficaram mais cheias à meia distância.

## Passagem do fazendeiro
A canola e o trigo agora abrem para o fazendeiro, como o milho: as plantas ficam em pé, se afastam na largura do corpo, recolhem as folhas ao lado dele e voltam quando ele sai. Vale a pé, de bicicleta, de moto e de UTV. É só visual: a lavoura não é danificada.

O modelo de perto, o crescimento, o vento, as regras e os saves não mudam.

## Desempenho
Triângulos da cena inteira com a câmera atrás do fazendeiro, dentro do campo 8×8 em flor: 415 mil antes, 435 mil agora.

## Testes
- Testes de regras e as 10 entradas passaram.
- Teste novo em `tests/crop-visual.mjs`: reprova o modelo anterior e aprova este.
- No navegador: mesma cena em quatro alcances de detalhe, em flor e madura. Trigo e milho também foram conferidos e não tinham o problema.
- Fazendeiro andando ao longo das linhas e atravessando, na canola em flor e no trigo maduro.
- Falta conferir num celular real: [ver a canola](./index.html?modo=sandbox&visita=canola).
