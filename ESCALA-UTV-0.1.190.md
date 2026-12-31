# LAB 0.1.190 — UTV em tamanho perto do real

Testar: [UTV](./index.html?visita=utv) · [Verts](./index.html?visita=verts). As visitas usam partida própria, separada do Sandbox e da Carreira.

## O que mudou
| UTV SET7 Trail 4×4 | Antes | Agora |
|---|---:|---:|
| Tamanho em relação ao antigo | 100% | 70% |
| Altura | 3,6 m | 2,5 m |

- O UTV era mais alto que o trator pequeno. Agora fica pouco acima do fazendeiro de 1,80 m.
- Um UTV real tem perto de 2 m. **Não reduzi até lá de propósito:** menor que isto ele deixa de subir os troncos caídos mais grossos.
- Rodas, molas, colisão, rastro, câmera, saída do fazendeiro, garra do MECA e vaga na Verts acompanham o tamanho.
- As rodas da frente viram um pouco menos (de 38° para 32°), para não ficar arisco. O raio da curva continua parecido, porque o carro ficou mais curto.
- **Não mudaram:** preço, peso, velocidade máxima e aceleração. O formato do save também não.
- Nova visita `?visita=utv`, que já começa dentro dele.

## Testes
- 535 testes de regras: passaram. Os do UTV conferem altura, suspensão, vão livre, troncos e árvore em pé no tamanho novo.
- Troncos: os do mapa têm raio de 0,03 a 0,18. O UTV passou por 0,05, 0,10, 0,14 e 0,18, de frente e na diagonal, sem capotar. Única exceção: o mais grosso, na diagonal e com pouco acelerador, segura o carro; com meio acelerador ele passa.
- Entradas Sandbox, Carreira, rastros e fazendeiro: passaram.
- Navegador, em tamanho de celular deitado e em pé: dirigir, virar, câmera interna, sair e vaga na Verts. Sem erros. Falta celular real.
- `tools/test-earthworks-flow.mjs`, que compra o UTV na Carreira, não foi repetido: já parava na moto estacionada e aguarda a decisão sobre avaria por batida.
