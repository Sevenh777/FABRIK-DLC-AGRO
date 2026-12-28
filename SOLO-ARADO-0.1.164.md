# LAB 0.1.164 — Terra arada

[Visitar o campo](./index.html?visita=arado). A primeira entrada prepara o solo com a operação de arar e posiciona a câmera a pé. A visita tem chave própria no Sandbox. Carreira e Sandbox mantêm o formato dos saves.

## Implementação

- `agriculture-visual-001.js` mantém 24 × 8 segmentos por célula trabalhada e agrupa o desenho por estado do solo. Um perfil assimétrico com variações por posição, textura procedural e normais planas forma os torrões. O relevo diminui nos limites, inclusive nos cantos com cobertura incompleta. O estoque vazio fica oculto.
- Nos campos livres, a malha interpolada usa 5 × 5 alturas por célula. `agro.js` atualiza campos que intersectam as regiões editadas e inclui a visita de teste. A aração deforma a superfície visual, sem movimentar material da terraplanagem ou mudar suspensão, colisões, plantio e rendimento.
- `index.html`, `agro.webmanifest` e testes de entrada da Carreira e do Sandbox acompanham a versão. `README.md` e `PROXIMA-TAREFA.md` incluem a prévia.

## Validação

- `tests/soil-relief.mjs` cobre normais, continuidade do molde, mudança de cobertura, visibilidade do estoque e atualização localizada em terreno inclinado.
- Chromium com WebGL via SwiftShader. Comparação na mesma câmera do Sandbox com os dois módulos de solo, mais uma cena de campo livre inclinado e cobertura mista. Os testes de entrada usam tela simulada. Falta medir FPS e verificar a aparência em aparelho Android real.
- Suíte completa com 470 testes aprovados, sem falhas nem casos ignorados.
