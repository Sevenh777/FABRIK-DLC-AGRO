# LAB 0.1.138 — O tutorial da Carreira agora termina

26/12/2026 · Mesma versão da compra de adubo · Aguardando avaliação.

Um jogador relatou que o tutorial entrava em loop e não terminava. A leitura do código confirmou três causas.

| Causa | Correção |
|---|---|
| O guia não tinha fim: repetia arar, semear, colher, moer e vender para sempre. | O tutorial de 6 etapas acaba na primeira venda, com aviso. O guia inteiro acaba na compra da colheitadeira. |
| A encomenda é opcional, mas o objetivo "Primeira venda feita!" só saía ao aceitá-la. | Depois de vista no mercado, o objetivo segue sem ela. A encomenda continua disponível no balcão. |
| A aula do trator recomeçava a cada safra se o campo fosse terminado com a enxada ou se outro campo fosse arado. | A aula acaba quando o campo dela fica arado, de qualquer jeito, ou quando o trator termina qualquer campo. |

## O que o jogador vê

1. Até a primeira venda, o cartão mostra **TUTORIAL** e a etapa, de 1/6 a 6/6.
2. Depois, mostra a meta e o dinheiro: **RUMO AO TRATOR** e **RUMO À COLHEITADEIRA**. Os serviços do campo se repetem, porque são o jogo, mas o avanço aparece.
3. Com a colheitadeira comprada, o cartão some. Ele só volta quando há um serviço no lugar em que o jogador está.
4. Em **Meu objetivo**, há **Encerrar o guia** a qualquer momento depois da cabana, e **Religar o guia**.

## Save

Campo opcional `guide` (`done`, `offerSeen`). Partida antiga com colheitadeira abre com o guia concluído. As outras seguem de onde estavam.

## Verificação

392 testes de regras e os três roteiros de jogo passaram. O roteiro da Carreira cobre as três causas, o fim, o botão de encerrar e a reabertura. Falta testar em Android.
