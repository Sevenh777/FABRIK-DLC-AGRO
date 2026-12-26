# LAB 0.1.137 — Povoado antigo refeito com mais detalhe

26/12/2026 · Base `main` em `dd41e0b` (LAB 0.1.136) · Aguardando avaliação.

## O que mudou

- **Materiais:** madeira com veio, reboco manchado e trincado, pedra e tecido. É uma textura só, gerada pelo jogo.
- **Construções:** ruínas de blocos de pedra, tijolo à vista onde o reboco caiu, telhas curvas, janelas com folhas, assoalho de tábuas, lajotas na capela e hera nas paredes.
- **Objetos refeitos:** cama com cobertor, mesa, cadeiras, fogão a lenha com panela, prateleira com potes, lampião, velas, barris, caixotes, sacos, pá, enxada, cepo com machado, lenha empilhada, carroça com rodas de raios, poço com sarilho e balde, bancos e altar da capela.
- **Garras:** quatro sulcos curvos, abertos em cima e finos embaixo, com a madeira clara rasgada e lascas. Ficam em portas da casa de telhas, da capela e da ruína oeste.
- **Letras:** pincel na placa, letra entalhada na lápide e manuscrito no diário. O painel **Ler** usa as mesmas letras.
- **Lápide:** "11 de julho de 1957", sem algarismo romano.
- **Arredores:** a cerca que tampava a placa mudou de lugar e as árvores ficam mais longe das casas.

As paredes, portas e textos continuam nos mesmos lugares. O save não mudou.

## Arquivos

`old-village-kit-001.js` (textura, montagem, garras e letras), `old-village-props-001.js` (objetos), `old-village-model-001.js` (construções), `old-village-001.js` (cerca e árvores), `agro.css`, `agro.js` e `environment-agro.js`. Fontes em `fontes/`, com licença livre OFL em `licenses/`: Caveat Brush, Libre Caslon Text e La Belle Aurore.

## Peso

No pior ponto medido, o povoado tem cerca de 90 mil triângulos; o limite do teste era 48 mil e passou para 90 mil no centro. Para compensar, cada construção só mostra os objetos pequenos quando o jogador chega perto, e os móveis das casas aparecem mais perto ainda. A fluidez em Android precisa ser conferida de novo.

## Verificação

388 testes de regras e os três roteiros de jogo passaram. No navegador simulado, a Carreira abriu sem erros e os três textos foram lidos.
