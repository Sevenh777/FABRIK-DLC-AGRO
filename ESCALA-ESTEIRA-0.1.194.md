# LAB 0.1.194 — Trator de esteiras em tamanho perto do real

Testar: [trator de esteiras](./index.html?visita=esteira). A visita usa partida própria.

## O que mudou
| Trator de esteiras SET7 | Antes | Agora |
|---|---:|---:|
| Altura | 4,2 m | 3,5 m |
| Largura | 3,3 m | 2,7 m |
| Comprimento | 4,8 m | 4,0 m |

- Colisão, apoio no chão, rastro, saída do fazendeiro e vaga na Verts acompanham o tamanho.
- **Não mudaram:** preço, força, velocidade, giro e largura de trabalho do arado e da semeadeira. O formato do save também não.

## Testes
- Regras do jogo: passaram.
- Entradas Carreira, Sandbox, rastros, estrada e batidas: passaram.
- Carreira: uma partida salva na versão anterior abre com o trator no mesmo lugar. Na mesma passada, ele ara as mesmas 10 células de antes.
- Navegador, em tamanho de celular: dirigir, virar, câmera interna e sair. Sem erros. Falta celular real.
