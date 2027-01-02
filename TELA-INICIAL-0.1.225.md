# Tela inicial pela referência — LAB 0.1.225

## O que mudou
- A tela inicial foi refeita pela imagem de referência: placa de madeira no centro com o trator e as folhas, e as tábuas Jogar, Opções e Sair penduradas por cordas.
- Ao fundo, a fazenda com celeiro, trigo, milho, canola, lavagem, mural de encomendas, moinho, tratores, sacas, caixa de milho, barril, regador e flores.
- Trigo, milho, canola, lavagem, mural, trator e regador são os modelos do próprio jogo. Celeiro, moinho, árvores e objetos pequenos foram modelados para esta tela.
- As pás do moinho giram, as nuvens passam devagar e as plantas da frente balançam.
- Há uma cena para o celular deitado e outra para o celular em pé.
- As janelas de Opções abertas por essa tela ganharam cores de madeira. Dentro do jogo elas continuam como eram.

## Desempenho
- O fundo é uma imagem em camadas, não uma cena 3D. A tela aparece antes de o jogo terminar de carregar, e a placa de vídeo descansa enquanto o menu está aberto.
- As imagens somam cerca de 300 KB por posição do celular.

## Diferenças da referência
- O nome é FABRIK, como no jogo; a imagem trazia “FABRIC”.
- O fundo é sempre de dia. Na 0.1.224 ele mostrava a cabana na hora da partida.
- O trator do fundo é amarelo como na referência; no jogo esse modelo é verde.

## Testes
- 683 testes de regras e as 10 entradas do jogo, sem falhas.
- No navegador, em tamanho de celular, deitado e em pé: Jogar, modos, Opções, Gráficos, Sair, Voltar, troca de modo e recarregar.

## Limites
- Não testado em celular real.
- Saves, preços, regras e controles não mudaram.
