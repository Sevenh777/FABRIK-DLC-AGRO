# LAB 0.1.188 — MTZ Q4 em tamanho perto do real

Testar: [Q4](./index.html?visita=q4) · [Verts](./index.html?visita=verts). As visitas usam partida própria, separada do Sandbox e da Carreira.

## O que mudou
| SET7 MTZ Q4 | Antes | Agora |
|---|---:|---:|
| Altura | 1,35 (2,5 m) | 2,09 (3,9 m) |
| Largura | 1,26 (2,3 m) | 1,96 (3,6 m) |
| Raio mínimo da curva | cerca de 1,5 célula | cerca de 2,4 células |

Conversão: o fazendeiro tem 0,967 de altura e 1,80 m com chapéu. O trator inteiro cresceu 1,55 vez.

- **Engate e implementos:** têm o mesmo tamanho de antes. Os pinos ficaram 0,46 célula mais para trás, na mesma altura, e a largura de trabalho não mudou.
- **Acompanham o tamanho novo:** colisão, apoio no terreno, rastro, entrada e saída do fazendeiro, cabo de reboque, vaga na Verts e as duas câmeras.
- **Não mudaram:** preço, velocidade, peso, regras de cultivo e os outros veículos.

## Diferenças ao jogar
- A curva é mais aberta, porque a distância entre as esteiras cresceu.
- O Q4 não passa mais em alguns vãos estreitos.
- Ao lado dele, o BRASA X6 parece menor do que deveria. Ele ainda não foi corrigido.

## Partidas antigas
- O formato do save não mudou.
- Se o Q4 cabe onde foi salvo, continua lá, com o implemento engatado e baixado ou levantado como estava.
- Se não cabe, vai para uma vaga livre perto dali.
- Implemento estacionado que ficaria debaixo do trator ganha outra vaga. Os outros não se mexem.

## Arquivos
- `mtz-q4-001.js`: escala do trator (`Q4_SCALE`) e recuo dos pinos (`Q4_HITCH_BACK`).
- `fabse7-hitch-001.js`: aceita o recuo dos pinos.
- `tractor-collision-001.js`, `vehicle-exit-001.js`, `heavy-ground-001.js`, `sandbox-machine-ground-001.js`, `tracks-001.js` e `verts-site.js`: medidas do Q4.
- `agro.js`: vagas, câmera e abertura de partidas antigas.

## Testes
- 535 testes de regras: passaram, já junto com o Boreal e a otimização da 0.1.184. Um é novo e confere se corpo, apoios, rastro e pinos batem com o modelo.
- Entradas: Sandbox, Carreira (com a compra do Q4), Q4, Boreal, BRASA, trator pequeno, estrada, rastros, peso dos implementos e fazendeiro (2): passaram.
- `tools/test-q4-entry.mjs` agora também abre partida de antes do aumento e partida com o Q4 em lugar apertado.
- Saves: três partidas gravadas na 0.1.183 (arado solto, engatado e baixado) abriram na versão nova, e o Q4 andou. Outras cinco, com o Q4 posto em lugar apertado, abriram com ele e os três implementos.
- Navegador, em tamanho de celular deitado e em pé: engatar, arar, virar, câmera interna e sair do trator. Sem erros. Falta celular real.
- `tools/test-earthworks-flow.mjs` não foi repetido: já parava na moto estacionada e aguarda a decisão sobre avaria por batida.
