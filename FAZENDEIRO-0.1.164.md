# LAB 0.1.164 — Fazendeiro

Na Carreira e no Sandbox, ande com o analógico ou teclado. Use C para trocar a câmera e J para pular. Há botões equivalentes na tela. As ferramentas de mão mantêm o atalho Espaço e usam primeira pessoa. A câmera recua para a terceira pessoa ao guardar a ferramenta, se essa vista estiver selecionada.

- `fazendeiro.js` gera o modelo articulado com cores por vértice. A respiração e o olhar variam em repouso. A passada acompanha o deslocamento. O salto abre os braços e dobra os joelhos na aterrissagem.
- `agro.js` integra o modelo, a câmera e o salto. As colisões horizontais continuam valendo durante o salto. Dentro da casa a visão é em primeira pessoa e o salto fica bloqueado. O modelo some ao sair do modo a pé.
- `index.html`, `agro.css` e `agro.webmanifest` atualizam controles e versão. README e PROXIMA-TAREFA registram a entrega.
- A posição a pé mantém o formato anterior. A câmera, a animação e a altura do pulo não são gravadas.
- Testes de entrada em `tools/test-career-entry.mjs` e `tools/test-sandbox-entry.mjs`. O Sandbox exercita troca de câmera, salto sem impulso duplo, pouso e embarque. A suíte usa tela simulada. A prévia renderiza o modelo em Three.js isoladamente. Falta validar em celular físico, inclusive a câmera entre máquinas e em terreno acidentado.
