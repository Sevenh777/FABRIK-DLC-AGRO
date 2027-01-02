# Postes antigos na mata — LAB 0.1.230

Base: LAB 0.1.229 (`3ae9a1a`). Vale só na Carreira; o Sandbox e a sala de dois jogadores não mudam.

## O que mudou
- Há três postes de madeira quebrados na beira da mata, cada um com uma lanterna caída. Não aparecem no mapa e nada avisa.
- De perto surge um botão. São quatro toques: **Endireitar**, **Amarrar**, **Pendurar** e **Acender**. Dá para parar no meio e voltar depois.
- Não custa nem paga nada, e ninguém é obrigado a mexer neles.
- Aceso, fica aceso. À noite a luz aparece de longe.
- Durante o conserto, o fazendeiro olha para o poste e a câmera abre para o lado. Arrastar a tela devolve o controle na hora.

## Lugares
Perto de (119,128), (77,90) e (98,47). Se o ponto estiver ocupado, o jogo usa o lugar livre mais próximo e grava a escolha. As árvores a menos de 1,9 célula do poste saem; o mato fica.

## Arquivos
- `lantern-post-001.js`: regras, lugares e tempos, sem Three.js.
- `lantern-post-view-001.js`: montagem, peças móveis e luz. A luz é desenhada (brilho, claridade no chão e no próprio poste); não há luz nova na cena, que pesaria em todos os materiais.
- `modelos/marco-lanterna.js` (Blender, 483 KB, 1,60 m). Os três postes usam a mesma geometria.
- `environment-agro.js`: a limpeza de terreno agora sabe se o objeto é árvore.

## Saves
Campo novo e opcional `posts`. Save antigo abre normalmente e ganha os postes quebrados.

## Testes
- Regras: 709 testes, nenhuma falha (5 novos em `tests/marco-lanterna.mjs`).
- As 10 entradas do jogo passaram.
- Partida antiga sem o campo novo abre, o conserto pela metade volta igual ao recarregar, e o Sandbox não tem os postes.
- Conferido por fotos no navegador, em tamanho de celular, de dia e à noite.

## Limites
- Não testado em celular real.
- Ainda sem som.
