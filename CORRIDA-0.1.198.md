# LAB 0.1.198 — Corrida do fazendeiro

Testar: abra a [Carreira](./index.html), empurre o analógico até o fim e solte aos poucos.

## Por que parecia dança
A animação antiga dava 5,4 passos por segundo, quase o dobro de uma corrida normal. Os passos eram curtos, um pé estava quase sempre no chão, o tronco ia reto e os joelhos mal subiam.

## O que mudou
| | Antes | Agora |
|---|---:|---:|
| Passos por segundo a 3,1 células/s | 5,2 | 3,4 |
| Passada (um passo) | 1,1 m | 1,7 m |

- **Corrida nova:** o pé toca, empurra o chão e sai com o calcanhar alto. Há um instante com os dois pés no ar, o joelho sobe, o tronco inclina e os braços vão dobrados, ao contrário das pernas.
- **Trote:** em velocidade média ele trota, com passada menor e corpo mais reto. Antes era a mesma corrida em câmera lenta.
- **Ferramenta na mão:** a enxada no ombro, a foice, o regador e o saco continuam no lugar enquanto ele corre.

A velocidade continua 3,1 células por segundo. Saves, preços e regras não mudam. A animação é calculada ao abrir o jogo, sem arquivo novo para baixar.

## Testes
- 545 testes de regras: todos passaram. Um é novo e confere passos por segundo, fase no ar, joelho, tronco e pé sem atravessar o chão.
- Entradas Carreira, Sandbox, trator pequeno e fazendeiro (2): passaram.
- Navegador: corrida na Carreira sem erros, velocidade medida em 3,100. Falta celular real.
