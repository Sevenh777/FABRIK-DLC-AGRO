# LAB 0.1.189 — BRASA X6 em tamanho perto do real

Testar: [BRASA X6](./index.html?visita=brasa) · [Verts](./index.html?visita=verts). As visitas usam partida própria, separada do Sandbox e da Carreira.

## O que mudou
| SET7 BRASA X6 | Antes | Agora |
|---|---:|---:|
| Altura | 1,61 (3,0 m) | 2,10 (3,9 m) |
| Comprimento, com engate | 3,6 (6,7 m) | 4,65 (8,6 m) |
| Raio mínimo da curva | cerca de 3,8 células | cerca de 4,1 células |

- O trator cresceu 1,30 vez e ficou da altura do [MTZ Q4](ESCALA-Q4-0.1.188.md).
- As rodas da frente esterçam um pouco mais (de 26° para 31°). Sem isso, o raio da curva iria para 5 células.
- **Engate e implementos:** mesmo tamanho e mesma altura. Os pinos ficaram 0,25 célula mais para trás.
- Colisão, apoio, rastro, saída do fazendeiro, cabo de reboque, câmeras e o estande na Verts acompanham o tamanho novo.
- **Não mudaram:** preço, velocidade, peso e regras de cultivo.

## Partidas antigas
O formato do save não mudou. Se o BRASA cabe onde foi salvo, continua lá. Se não cabe, vai para uma vaga livre perto dali. Implemento que ficaria debaixo dele ganha outra vaga.

## Testes
- 535 testes de regras: passaram. Os do BRASA conferem altura, contorno, pinos, vaga na Verts e saída no tamanho novo.
- Entradas: Sandbox, Carreira (com a compra do BRASA e a reabertura), BRASA, Q4, Boreal, trator pequeno, estrada, rastros, peso dos implementos e fazendeiro (2): passaram.
- Saves: cinco partidas alteradas para imitar as antigas (arado colado no trator, implemento engatado e lugar apertado) abriram com o BRASA e os três implementos. Uma delas agora faz parte de `tools/test-brasa-entry.mjs`.
- Navegador, em tamanho de celular deitado: engatar, arar, virar, câmera interna, sair do trator e estande na Verts. Sem erros. Falta celular real.
- `tools/test-earthworks-flow.mjs` não foi repetido: já parava na moto estacionada e aguarda a decisão sobre avaria por batida.
