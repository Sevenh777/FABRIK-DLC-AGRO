# SET7 Boreal · LAB 0.1.185

[Dirigir no Sandbox](./index.html?visita=boreal) · [Ver na Verts](./index.html?visita=verts) · [Carreira](./index.html?modo=carreira&v=01185)

Na visita, gire a câmera para inspecionar o trator. Toque em **Ligar** para voltar à câmera de condução. Com o engate levantado, dê ré em direção ao pino do arado. O Boreal também recebe semeadeira e adubadora líquida próprias.

## Modelo

A modelagem no Blender 4.3.2 segue as duas referências fornecidas. A cabine baixa, as carenagens amarelas, os dois pares de LEDs, a grade em colmeia, as molas, os olhais, a ventilação do motor e as esteiras fazem parte da malha. As placas laterais usam os glifos SET7 da frota. A traseira foi adaptada para a barra móvel do engate FABSE7.

O arquivo `modelos/boreal.js` contém a malha exportada com posições em passos de 0,5 mm, paleta de materiais e índices. A versão de jogo reduz chanfros e faces internas. O módulo `boreal-001.js` carrega as peças e movimenta as 104 sapatas, os 22 roletes e rodas e o engate. A distância percorrida por cada esteira depende do raio da curva. O conjunto soma 21.484 triângulos em 16 lotes antes de acoplar implementos. A câmera de primeira pessoa usa o visor frontal, sem painel interno detalhado.

## Integração

- `agro.js`, `agro.css`, `index.html` e o manifesto incluem controles, câmeras, visita e versão. A visita usa a chave isolada `fabrik.agro.lab.save.v1.sandbox.boreal`.
- `campaign-001.js` e os módulos da Verts incluem o novo trator no catálogo e na exposição. Nome e preço de R$ 5.400 são provisórios. A compra exige o trator pequeno. Os campos opcionais `fleet.boreal` e `fleetPos.boreal` preservam partidas anteriores.
- Os módulos de massa, terreno, frota, rastros e saída passam a reconhecer o Boreal. Massa estimada de 9.800 kg, velocidade de 4,9 células por segundo e seis pontos de apoio. O trator de esteiras anterior e o MTZ Q4 permanecem disponíveis.

## Verificação

Os testes em `tests/boreal.mjs`, `tools/test-boreal-entry.mjs` e `tests/verts.mjs` cobrem as esteiras, inclinação, freio, ré, preço, exposição, câmera inicial, engate, trabalho, soltura e restauração. Um teste adicional de Carreira confirmou a compra na concessionária, o desconto do saldo e a entrega dos três implementos em uma fazenda com FABSE7. A verificação visual foi feita no Blender e em Chromium com WebGL por software. O desempenho e o toque em Android físico ainda precisam de validação.

O roteiro geral de terraplanagem continuou falhando em `tools/test-earthworks-flow.mjs`, linha 779, ao exigir avaria da moto estacionada em uma batida do trator de esteiras anterior. A falha já constava nas versões [0.1.182](PESO-IMPLEMENTOS-0.1.182.md) e [0.1.184](DESEMPENHO-0.1.184.md). A regra de avaria e essa asserção foram preservadas.
