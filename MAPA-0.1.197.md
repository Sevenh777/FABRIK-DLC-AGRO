# LAB 0.1.197 — Mapa da fazenda

Testar: abra a [Carreira](./index.html) e puxe a aba **Mapa**, na borda esquerda.

## O que faz
- **Aba na borda esquerda.** Puxe para a direita, ou toque, e abre o minimapa. Empurre ou toque de novo para fechar.
- **Minimapa.** Segue você a pé e em qualquer veículo. Mostra estradas, rios, campos, lugares e os seus veículos. O que está longe aparece na borda, na direção certa.
- **Mapa grande.** Toque no minimapa. Mostra a região inteira e uma lista com a distância de cada lugar: concessionária, casa, campo, mercado, moenda, poço e cada veículo seu.
- **Destino.** Toque num lugar e a aba vira uma seta com a distância, mesmo com o minimapa fechado. Ela some quando você chega.

A seta aponta em linha reta; não desenha o caminho pelas estradas. Na Carreira só entram veículos já comprados.

## Decisões
- O norte fica sempre para cima, para o mapa não girar enquanto você dirige.
- Com o minimapa aberto, ele cobre o mapa de entrega do caminhão e o GPS da Raptor, que ficam no mesmo canto. Ao fechar, eles voltam.
- O destino não é gravado na partida. Saves, preços e velocidades não mudam.
- Não aparece no mapa aéreo nem no modo Cooperativo.

## Testes
- 544 testes de regras: todos passaram. Quatro são novos: janela do mapa, seta e distância, ícones sem sobreposição e gesto da aba.
- Entradas Carreira, Sandbox, trator pequeno, fazendeiro (2), rastros e estradas: passaram.
- Navegador, em tamanho de celular deitado e em pé: puxar a aba, abrir o mapa grande, escolher destino e fechar, sem erros. Também no caminhão e no trator de esteiras. Falta celular real.
