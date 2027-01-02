# Um objeto na cabana — LAB 0.1.229

Base: LAB 0.1.228 (`9a24302`). Vale só na Carreira; o Sandbox e a sala de dois jogadores não mudam.

## O que mudou
- Continuação do detalhe de história da versão anterior. O que é e quando aparece **não estão descritos aqui de propósito**.
- Não há aviso, marcador nem missão. Não dá nem tira dinheiro, e ninguém é obrigado a mexer nele.
- De perto surge o botão **Abrir**. Dá para abrir quantas vezes quiser, por toque ou teclado (E avança, Esc volta).

## Arquivos
- `keepsake-001.js`: regras e valores (`KEEP`), sem Three.js.
- `keepsake-view-001.js`: montagem, peças móveis, textos desenhados e tela de perto.
- `modelos/caixa-antiga.js` (Blender, 411 KB) e `modelos/foto-antiga.webp` (65 KB). A imagem só é baixada quando o objeto existe na partida.
- `campaign-home-model-001.js`: entrega o interior e o veio da madeira para outras peças.

## Saves
Campo novo e opcional `keepsake`. Save antigo abre normalmente.

## Testes
- Regras: 704 testes, nenhuma falha (6 novos em `tests/caixa-antiga.mjs`).
- As 10 entradas do jogo passaram.
- Conferido por fotos no navegador, em tamanho de celular deitado e em pé, com toque, botões e teclado.

## Limites
- Não testado em celular real.
- Ainda sem som.
