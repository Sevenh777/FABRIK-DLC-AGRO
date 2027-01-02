# Noites na mata — LAB 0.1.231

Base: LAB 0.1.230 (`9f0a319`). Vale só na Carreira; o Sandbox e a sala de dois jogadores não mudam. O que acontece não está descrito aqui de propósito.

## O que mudou
- Mais um passo da história, raro, à noite, a pé e longe de casa, das lojas e das lanternas acesas.
- Os postes com lanterna, quando acesos, passam a fazer diferença.
- Nada avisa, nada aparece no mapa e ninguém perde plantação, dinheiro, vida ou máquina. Quem não se interessar não precisa fazer nada.
- Num momento curto, a câmera vai até os olhos do fazendeiro. Arrastar a tela ou andar devolve o controle.

## Correção
As copas das árvores próximas eram ignoradas pelo teste de "está à vista": o contorno do grupo de árvores não era refeito quando o jogador andava. Agora é. Isso também deixa mais certo o que foi feito na LAB 0.1.228.

## Arquivos
- `night-caller-001.js`: regras, datas e distâncias, sem Three.js.
- `night-caller-model-001.js`: esqueleto, postura e material. Não há luz nova na cena.
- `modelos/palido.js` (Blender, 68 KB, 3.743 triângulos, 2,00 m), com cabeça, braços, mãos e pernas em pivôs próprios.
- `night-figure-001.js`: novo papel no mesmo momento; sem ele, o comportamento anterior continua igual.
- `environment-agro.js`: a correção acima.

## Saves
Campo novo e opcional `caller`. Save antigo abre normalmente; campo estragado é ignorado.

## Testes
- Regras: 719 testes, nenhuma falha (10 novos em `tests/chamado.mjs`).
- As 10 entradas do jogo passaram.
- 60 percursos simulados no mapa real: 55 chegaram ao fim previsto; os outros terminaram antes, sem erro e sem prender o jogador.
- Partida antiga, campo estragado, recarga, três lanternas acesas e Sandbox conferidos no navegador.
- Conferido por fotos à noite, em tamanho de celular, deitado e em pé.

## Limites
- Não testado em celular real.
- Ainda sem som.
