# LAB 0.1.196 — Colheitadeira 15% maior

Testar: abra a Carreira e entre na sua colheitadeira. Sem comprar: [colheitadeira de milho](./index.html?visita=milho), em partida própria.

## O que mudou
| Colheitadeira SET7 | Antes | Agora |
|---|---:|---:|
| Altura | 3,2 m | 3,7 m |
| Largura entre as rodas duplas | 3,3 m | 3,8 m |

- O corpo, as rodas, a cabine e o tubo cresceram 15%. A plataforma ficou do mesmo tamanho e no mesmo ponto: a largura do corte não muda, e a plataforma solta numa partida salva continua encaixando.
- Colisão, apoio no chão, rastro, saída do fazendeiro, câmera e vaga na Verts acompanham o tamanho.
- O tubo encolhe mais. Todo lugar em que a carretinha ou a doca recebiam grão continua valendo.
- **Não mudaram:** preço, velocidade, giro, tanque e largura de colheita. O formato do save também não.

## Correção do relatório 0.1.195
Lá está escrito que o aumento faria as rodas passarem da faixa de corte. Estava errado: a conta usava uma medida que as plataformas não usam. A plataforma de cereais corta 1,77 célula para cada lado e a de milho, 1,38. As rodas maiores chegam a 1,02.

## Testes
- 540 testes de regras: todos passaram. Dois são novos: plataforma no mesmo lugar e alcance do tubo.
- Carreira, partida salva na versão anterior: abre no mesmo lugar, com a mesma doca. Colhe as mesmas 24 células, descarrega 24, solta e reengata a plataforma.
- Partida salva com a colheitadeira encostada em algo: 24 lugares apertados testados, todos abrem no mesmo ponto. Em 22 ela sai andando; nos outros dois a versão anterior também não saía.
- Entradas Carreira, Sandbox, trator pequeno, fazendeiro (2), rastros e batidas: passaram.
- Navegador, em tamanho de celular, sem erros. Falta celular real.
