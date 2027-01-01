# LAB 0.1.206 — Pesca

Testar: [abrir na beira do lago](./index.html?visita=pesca). Na Carreira, o rio passa a uns 45 m da cabana.

## Como pescar
1. Chegue a pé perto de um rio ou lago. Aparece o botão **Pescar** (tecla F).
2. O fazendeiro lança sozinho. Espere a boia **afundar**: se puxar antes, o peixe se assusta.
3. Quando o botão ficar amarelo, toque em **Puxar**.
4. **Segure** para recolher. Quando o botão ficar vermelho, o peixe está puxando: **solte**, senão a linha arrebenta.
5. Ele tira o peixe da água, e a tela mostra o nome e o peso.

Andar recolhe a linha a qualquer momento. Com o peixe já na mão, ele é guardado. Funciona em 1ª e em 3ª pessoa.

## Peixes
| Peixe | Onde | Peso | Preço por kg | Briga |
|---|---|---|---|---|
| Lambari | rio e lago | 50 a 150 g | R$ 20 | quase nenhuma |
| Traíra | rio e lago | 0,6 a 2,5 kg | R$ 4 | média |
| Tilápia | só lago | 0,5 a 2 kg | R$ 4 | leve |
| Tucunaré | só lago | 1 a 4,5 kg | R$ 5 | forte |
| Dourado | só rio | 2 a 8 kg | R$ 4 | muito forte |
| Pintado | só rio | 4 a 16 kg | R$ 3 | a mais forte |

Os grandes são mais raros, e o tamanho do modelo acompanha o peso.

## Dinheiro
- **Carreira:** o peixe vai para o cesto e é vendido no Mercado Agrícola, no botão **Vender peixes**.
- **Sandbox:** ele mostra o peixe e solta. Não rende nada.
- A vara já é do fazendeiro, sem compra.
- Simulação de 1.500 lançamentos sem erro do jogador: cerca de R$ 27 por minuto no rio e R$ 17 no lago, sem contar a viagem até o mercado. É o teto, e um ponto a balancear depois.

## O que não muda
- Preços, cultivo, velocidade de andar e sons continuam iguais.
- O save da Carreira ganha o campo opcional `campaign.fish`, só enquanto há peixe no cesto. Partidas antigas abrem normalmente.

## Modelos e animação
- Seis peixes próprios, de 886 a 1.498 triângulos, com corpo que ondula.
- A vara tem 2,1 m, enverga com o peso e leva molinete com carretel e manivela em eixos próprios.
- O fazendeiro arremessa por cima do ombro, segura a vara com a direita, gira a manivela com a esquerda e mostra o peixe.
- Com o modelo antigo de fazendeiro, a pesca acontece em 1ª pessoa.

## Testes
- 592 testes de regras: todos passaram. Treze são novos: onde a boia pode cair, rio ou lago, tempos, linha arrebentada, peixe que escapa, sorteio por água, cesto, venda e save estragado.
- Entradas Carreira, Sandbox, trator pequeno, fazendeiro (2), rastros, estradas, Q4, Boreal e BRASA: passaram.
- Navegador: pescaria completa no lago e no rio, deitado e em pé, em 1ª e 3ª pessoa, com tecla e com toque; venda de três peixes paga uma vez e some do save; ir para o mapa cancela; painel aberto pausa. Nenhum erro.
- Custo de menos de 0,1 ms por quadro no computador de teste.
- Falta celular real, principalmente para sentir se dá tempo de puxar e de soltar.
