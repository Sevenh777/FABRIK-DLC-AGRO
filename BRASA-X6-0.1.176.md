# SET7 BRASA X6 · LAB 0.1.176

[Dirigir no Sandbox](./index.html?visita=brasa) · [Ver na Verts](./index.html?visita=verts) · [Carreira](./index.html?modo=carreira&v=01176)

Trator 6×6 topo de linha, feito a partir da prancha técnica e da imagem enviadas pelo proprietário. O nome "BRASA X6" é provisório: aparece em `campaign-001.js` (loja e menus), no painel da cabine e no nome do objeto 3D. O identificador de save é `brasa`.

## Como avaliar

1. Abra a visita e toque em **Ligar**. O arado está alinhado atrás: dê ré para engatar.
2. No menu do veículo, alterne os faróis, as luzes de trabalho e o giroflex. Gire a câmera para ver o neon, a ré e o freio.
3. Na Carreira, vá à Verts. O trator está no canto da estrada, sobre uma base escura com borda vermelha. Aproxime-se, inspecione e use **Ver opções de compra**, ou abra o catálogo no balcão.

## O que veio da referência

| Referência | No jogo |
|---|---|
| Rodas dianteiras maiores e largas, com carenagem externa | Pneus com garras em V. A concha facetada esterça com a roda, sem girar |
| Dois eixos traseiros com aros acesos | Quatro rodas com dois anéis de neon e clarão no aro |
| Capô em gota com lâminas e face frontal avançada | Seis lâminas por lado, tampa central clara e grade preta com bumerangue de LED branco |
| Vincos vermelhos no capô, porta, paralamas e teto | Filetes de neon com halo nos mesmos lugares |
| Cabine larga, giroflex duplo, escapamento e retrovisores | Vidros facetados, teto em lâmina e interior com painel |
| Tubos laterais, lanternas angulares e engate de três pontos | Módulo lateral com três tubos, lanternas, ré e hidráulica articulada |

A marca é SET7, em neon no topo da grade. O texto ilegível da imagem original foi substituído.

## Regras

- **Preço:** R$ 12.400, o dobro do MTZ Q4 (R$ 6.200), que era o veículo mais caro. Um teste mantém essa proporção. Exige o trator pequeno, como os demais.
- **Desempenho:** avanço 6,0 contra 5,2 do Q4, ré 2,6 e menos perda de força no barro. Implementos, faixa de trabalho e consumo são os mesmos do FABSE7 e do Q4.
- **Implementos:** acompanha arado, semeadeira e adubadora líquida próprios. O adubo passa a ser gasto também com ele.
- **Direção:** as seis rodas apontam para um só centro de giro. É mais comprido (3,6 células) e faz curva mais aberta que o Q4.
- **Neon:** aceso em repouso quando estacionado e pleno com motorista. Não cria luz dinâmica por filete. Com brilho ligado em Gráficos, ganha o efeito extra.

## Implementação

- `brasa-x6-001.js` modela o trator: cerca de 15,7 mil triângulos em 37 lotes. O Q4 tem 19 mil em 31. Cada roda tem pivô de direção e cubo próprios; volante, braços, travas e cilindros também são peças separadas.
- `agro.js` integra compra, entrega, condução, câmeras, engate, reboque, dano e a visita. A entrega procura vaga fora do pátio para o corpo inteiro, de preferência com pista livre à frente.
- `tractor-collision-001.js`, `vehicle-exit-001.js`, `heavy-ground-001.js` e `sandbox-machine-ground-001.js` recebem o contorno longo, a saída ao lado da cabine e os seis apoios no solo. Na Carreira, o contato entre este trator e os demais usa o contorno dos dois corpos.
- `verts-site.js`, `verts-model.js` e `verts-stock.js` criam a 13ª vaga e preservam o neon na exposição. `sandbox-damage-view-001.js` preserva a transparência do halo nos fragmentos.

## Saves

As chaves da Carreira e do Sandbox não mudam. A posse e a posição usam os campos opcionais `fleet.brasa` e `fleetPos.brasa`; partidas antigas abrem sem eles. A visita grava em `fabrik.agro.lab.save.v1.sandbox.brasa`.

## Testes

A suíte completa passou (505 testes e 7 roteiros de jogo), já integrada à 0.1.175. Entraram `tests/brasa-x6.mjs` (preço, contorno, rodas, suspensão, engate, luzes, colisão e vitrine) e `tools/test-brasa-entry.mjs` (ré, engate, trabalho, recarga e soltura no Sandbox). O roteiro da Carreira agora recusa a compra com R$ 12.399, compra com saldo, confere a entrega, dirige e reabre. Três testes antigos foram ajustados ao novo topo de preço, à 13ª vaga e ao saldo para comprar a frota inteira.

A inspeção visual foi feita em Chromium com WebGL por software, na visita e no pátio da Verts, com condução pelo teclado.

## Limitações

- Fluidez, toque e legibilidade do neon em celular Android físico ainda não foram testados.
- Em primeira pessoa, o capô longo cobre o chão logo à frente.
- Sem som próprio.
