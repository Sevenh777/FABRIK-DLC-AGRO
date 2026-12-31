# LAB 0.1.192 — Raptor em tamanho perto do real

Testar: [Raptor](./index.html?visita=raptor) · [Verts](./index.html?visita=verts). A visita usa partida própria, com a Raptor já liberada só nela, e começa numa estrada livre.

## O que mudou
| SET7 Raptor | Antes | Agora |
|---|---:|---:|
| Altura, sem antena | 2,8 m | 2,0 m |
| Comprimento | 8,2 m | 5,9 m |

- **Direção quase igual:** a física foi ajustada na proporção. Reta, curva rápida, zigue-zague, ladeira, rampa e looping terminam perto de onde terminavam.
- **O que você pode sentir:** na curva fechada e lenta ela perde menos velocidade. Com o freio de mão puxado por meio segundo, gira mais (de 50° a 60°, em vez de 40°).
- Rodas, molas, colisão, rastro, terra dos pneus, câmera, saída do fazendeiro, pátio da loja e vaga na Verts acompanham o tamanho.
- **Não mudaram:** preço, regra para liberar, peso, velocidade máxima, aceleração e velocímetro. O formato do save também não.

## Defeito antigo encontrado, não corrigido
No Sandbox, um poste do próprio looping fica no meio da entrada. A Raptor para nele, e a antiga parava no mesmo ponto. Aguarda decisão do proprietário: tirar ou deslocar esse poste.

## Testes
- 535 testes de regras: passaram, incluindo salto, looping completo, queda por falta de velocidade e capotamento, já no tamanho novo.
- Comparação com a versão anterior em 12 percursos e 8 derrapagens: nenhum capotamento novo.
- Entradas Sandbox, Carreira, rastros e fazendeiro (2): passaram.
- Navegador, em tamanho de celular: dirigir, virar, câmera interna com GPS e sair. Sem erros. Falta celular real.
- `tools/test-earthworks-flow.mjs` não foi repetido: já parava na moto estacionada e aguarda a decisão sobre avaria por batida.
