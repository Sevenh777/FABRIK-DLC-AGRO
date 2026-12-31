# LAB 0.1.191 — Serra 250 em tamanho perto do real

Testar: [Serra 250](./index.html?visita=moto) · [Verts](./index.html?visita=verts). As visitas usam partida própria, separada do Sandbox e da Carreira.

## O que mudou
| SET7 Serra 250 | Antes | Agora |
|---|---:|---:|
| Altura | 2,0 m | 1,4 m |
| Comprimento | 3,4 m | 2,4 m |
| Fazendeiro montado, em relação a ele a pé | 44% maior | mesmo tamanho |

- Antes o fazendeiro crescia ao subir na moto e encolhia ao descer. Agora ele tem o mesmo tamanho nos dois casos.
- **Pilotagem quase igual:** com os mesmos comandos, reta, curva, zigue-zague, freada, ré e ladeira terminam a menos de meia célula de onde terminavam. Em terreno muito ondulado ela sai do chão um pouco mais, porque as rodas são menores.
- Rodas, molas, colisão, rastro, câmera, saída do fazendeiro, garra do MECA e vaga na Verts acompanham o tamanho.
- **Não mudaram:** preço, peso, velocidade e aceleração. O formato do save também não.

## Testes
- 535 testes de regras: passaram. Os da moto agora conferem a altura e o tamanho do piloto.
- Comparação com a versão anterior em 12 percursos (reta, curvas, ondas, rampa, degraus, ladeira): nenhuma queda.
- Entradas Sandbox, Carreira, rastros e fazendeiro (2): passaram.
- Navegador, em tamanho de celular deitado e em pé: pilotar, câmera interna e descer. Sem erros. Falta celular real.
- `tools/test-earthworks-flow.mjs` não foi repetido: já parava na moto estacionada e aguarda a decisão sobre avaria por batida.
