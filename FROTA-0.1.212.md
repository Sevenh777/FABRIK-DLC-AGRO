# LAB 0.1.212 — Mais de um veículo igual e implementos avulsos

Versão anterior: LAB 0.1.211. Só a Carreira muda na compra; os modelos novos valem para todos os modos.

## O que mudou

**Comprar mais de um do mesmo veículo.** O veículo comprado fica na própria vaga. Quando ele sai dela e o jogador se afasta, a concessionária expõe outro igual, pelo mesmo preço. Vale para todos, menos o avião (só existe uma pista). Cada unidade guarda a própria posição, a carga e o implemento que estava no engate. Para usar outra, é só chegar perto e entrar.

**Comprar implemento sozinho.** Arado, semeadeira e adubadora ficam expostos no pátio com o engate virado para quem chega de ré. Também aparecem no catálogo do balcão. Servem em qualquer trator médio ou grande: FABSE7, Esteiras, MTZ Q4, Boreal e BRASA X6.

| Implemento | Preço (provisório) |
|---|---|
| Arado | R$ 80 |
| Semeadeira | R$ 120 |
| Adubadora líquida | R$ 150 |

**Implementos antigos removidos.** Saíram o arado e a semeadeira feitos de blocos, o tapete amarelo com as vagas pintadas e o gramado elevado do pátio. Os tratores SET7 pequeno e MK II usam um arado e uma semeadeira compactos novos, feitos no Blender. O trator de Esteiras deixou de ter a ferramenta embutida e engata os implementos grandes.

## Decisões tomadas

- O primeiro trator grande ainda traz os implementos que faltam; os seguintes usam os que já existem. Antes cada trator trazia um jogo inteiro.
- O implemento engatado fica com a unidade em que estava quando o jogador troca para outra igual.
- Com a pá montada no MK II, é preciso guardá-la antes de passar para outro MK II. Caminhão em rota automática precisa ser pausado antes da troca.
- Os preços dos veículos não mudaram.

## Partidas salvas

Partidas antigas abrem sem perder nada: cada implemento preso a um trator vira uma peça solta, na mesma posição ou no mesmo engate. Quem tinha o trator de Esteiras recebe um arado e uma semeadeira de verdade no lugar dos embutidos. Os campos novos (`implements`, `spares`) são opcionais. Uma partida salva nesta versão e aberta em uma versão anterior perde as unidades extras.

## Testes

- 619 testes de regras e as 10 entradas automáticas, sem falhas. Os testes novos estão em `tests/fleet-purchase.mjs`.
- No navegador: compra repetida e troca entre duas unidades de nove modelos, com implemento, carretinha e carga; engate do arado avulso de ré dentro do pátio; Esteiras arando e semeando; salvar e reabrir; abrir uma partida no formato antigo.
- Três conferências do teste da Carreira e a posição dos implementos no pátio foram atualizadas para as regras novas.

## Falta conferir

- FPS em celular real com várias máquinas juntas.
- Se os preços dos implementos estão bons jogando.

## Como testar no celular

1. Abra a Carreira e vá à concessionária Verts.
2. Chegue perto do arado, na frente da garagem, e compre.
3. Compre um trator médio, tire da vaga, estacione e caminhe para longe da vaga. Outro igual aparece à venda.
4. Compre o segundo e entre em um, depois no outro.
