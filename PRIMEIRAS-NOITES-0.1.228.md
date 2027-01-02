# Noites na fazenda — LAB 0.1.228

Base: LAB 0.1.227 (`6927988`). Vale só na Carreira; o Sandbox e a sala de dois jogadores não mudam.

## O que mudou
- Mais um passo da história, depois de algumas noites de jogo. O que acontece **não está descrito aqui de propósito**.
- Ninguém avisa: não há marcador, missão, lista nem notificação.
- Não tira dinheiro, não mexe em plantação nem em máquina, não fere e não impede nada.

## Arquivos
- `night-figure-001.js`: regras e valores (`FIGURE`), sem Three.js.
- `night-figure-model-001.js` e `modelos/vulto.js`: modelo do Blender com esqueleto e animação.
- `day-cycle-001.js`: `stir(h)`, que muda a hora sem contar outra noite.

## Saves
Campo novo e opcional `figure`. Save antigo abre normalmente; quem já passou da noite em questão ainda vê.

## Testes
- Regras: 698 testes, nenhuma falha (8 novos em `tests/vulto.mjs`).
- As 10 entradas do jogo passaram.
- Conferido por fotos no navegador, em tamanho de celular deitado.

## Limites
- Não testado em celular real.
- Ainda sem som.
