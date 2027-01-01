# LAB 0.1.218 — Mural de encomendas e preço que varia

Versão anterior: LAB 0.1.217. Branch: `feat/mural-pedidos`. Vale só na Carreira; o Sandbox continua como estava.

Teste rápido: [abrir na frente do mural](https://sevenh777.github.io/FABRIK-DLC-AGRO/index.html?modo=carreira&visita=mural). Essa visita usa uma partida separada.

## O mural
- Fica na grama, ao lado da entrada do Mercado Agrícola, feito no Blender pela referência: telhado de tábuas, placa ENCOMENDAS, ferradura, caixote com milho, sacos e seta de madeira.
- Os papéis são de verdade: mostram a cultura, a quantidade e o bônus, e mudam quando o pedido muda. Balançam de leve, cada um preso no próprio alfinete.
- De perto, o botão **Ler** enquadra o mural. Toque num papel para ver cliente, pagamento e prazo, e para aceitar, entregar ou desistir.
- As árvores na frente dele foram abertas em uma clareira. Ele aparece no mapa, no menu Comércio e no objetivo.

## Os pedidos
| Regra | Valor |
|---|---|
| Quando começam | Depois do primeiro trator |
| No mural ao mesmo tempo | 4 |
| Aceitos ao mesmo tempo | 3 |
| Cada papel fica | 15 a 24 min de jogo |
| Outro chega no lugar | 2 min depois |
| Prazo comum | 16 min + 3 s por unidade |
| Prazo urgente | 5 min + 1 s por unidade, com 20% a mais de bônus |

- A carga é paga pelo preço de tabela a cada entrega. O bônus vem quando o pedido se completa.
- Pode entregar aos poucos, no mural, no balcão ou de caminhão. A carga do caminhão atende primeiro o pedido que vence antes, e a sobra é vendida.
- Alguns pedidos são de peixe, com peso mínimo.
- Perder o prazo ou desistir tira 1 ponto de confiança. Não há multa em dinheiro.

| Confiança | Pontos | Tamanho do pedido | Bônus |
|---|---|---|---|
| Novo na região | 0 | 16 a 32 | 25% |
| Conhecido | 3 | 24 a 64 | 30% |
| De confiança | 8 | 48 a 128 | 35% |
| Parceiro | 16 | 80 a 224 | 40% |
| Braço direito | 28 | 144 a 400 | 45% |

Cada pedido completo vale 1 ponto; os urgentes valem 2 e aparecem a partir de Conhecido.

## O preço
- Vender 400 unidades do mesmo grão de uma vez derruba o preço dele em 35%. Metade da queda volta em 12 min de jogo.
- Vender um grão faz os outros subirem um pouco, então compensa variar a cultura.
- Há também uma oscilação lenta de 10% para cima ou para baixo.
- O preço nunca passa de 125% nem cai abaixo de 60% do valor de tabela.
- Vender tudo junto ou dividir em partes dá o mesmo dinheiro.
- O balcão e a tela O que plantar? mostram o preço de hoje com seta de alta ou baixa.
- Antes do primeiro trator o preço é fixo. No pior preço, um saco de sementes ainda rende mais de cinco vezes o que custa.

## O que saiu do balcão
- As três missões únicas e os pedidos novos do caminhão: o mural faz o papel dos dois. Quem já tinha aceitado algum ainda pode entregar.

## Saves
- Campos novos e opcionais: `board`, `prices`, `campSites.board` e o peso de cada peixe no cesto.
- Saves antigos abrem normalmente. Peixe pescado antes desta versão não tem peso gravado: serve para vender, não para pedido.
- Se o lugar do mural já tiver um campo ou construção, ele escolhe o ponto livre mais próximo.

## Arquivos
Novos: `order-board-001.js`, `order-board-view-001.js`, `market-prices-001.js`, `modelos/mural.js`, `tests/mural.mjs`. Alterados: `agro.js`, `campaign-001.js`, `pesca-001.js`, `farm-map-001.js`, `index.html`, `agro.css`, `tools/test-career-entry.mjs`.

## Testes
- Regras: todos os testes passaram, com 13 novos do mural, do preço e do cesto.
- Entradas: as 10 passaram. A da Carreira agora aceita e entrega um pedido no mural.
- Navegador, em tela de celular deitada e em pé: tocar no papel, aceitar, entregar, descarregar o caminhão, vencer o prazo, vender 400 de milho, salvar, reabrir e abrir um save sem os campos novos.
- Não testado: FPS e toque em celular real.

## A ajustar com uso
Tamanhos, bônus, prazos e queda de preço são uma primeira regulagem. Ficam juntos em `BOARD` e `PRICES`.
