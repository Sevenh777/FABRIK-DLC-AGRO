# LAB 0.1.195 — Trator velho e trator pequeno em tamanho perto do real

Testar: abra a Carreira. O trator velho fica ao lado da cabana. Para dirigir o pequeno sem comprar: [trator pequeno](./index.html?visita=pequeno), em partida própria.

## O que mudou
| Trator | Antes | Agora |
|---|---:|---:|
| Trator velho | 3,2 m | 2,8 m |
| Trator pequeno SET7 | 3,0 m | 2,5 m |

- O corpo encolheu. O engate ficou no mesmo ponto e no mesmo tamanho, porque os implementos e as partidas salvas contam com ele. Uma travessa liga o corpo ao engate.
- Colisão, apoio no chão, rastro, saída do fazendeiro e vaga na Verts acompanham o tamanho.
- **Não mudaram:** preço, força, velocidade, giro, implementos, carretinha e largura de trabalho. O formato do save também não.

## Colheitadeira
Aumentada em 15% na [LAB 0.1.196](ESCALA-COLHEITADEIRA-0.1.196.md).

## Testes
- 538 testes de regras: passaram. Dois novos conferem a altura e o alcance do engate.
- Três testes tinham medidas do trator pequeno antigo (parede, beirada do mapa e raio da roda) e foram atualizados.
- Carreira, partida salva na versão anterior: o trator velho e os três implementos abrem no mesmo lugar. Ele engata o arado de ré e ara o mesmo trecho de antes.
- Carretinha engatada e carregada: continua engatada e com a carga ao abrir.
- Entradas Carreira, Sandbox, trator pequeno, fazendeiro (2), rastros e batidas: passaram.
- Navegador, em tamanho de celular, sem erros. Falta celular real.

## Limitação conhecida
Na visita do trator pequeno, há um trator grande estacionado logo à frente. Já era assim: vire ou dê ré para sair.
