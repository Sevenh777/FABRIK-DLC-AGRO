# LAB 0.1.169 — Carreira e tela em paisagem

A abertura comum e o ícone instalado iniciam ou retomam a Carreira. **Menu → Trocar modo de jogo → Sandbox** permite entrar no Sandbox. As chaves de save e os backups continuam separados. Links explícitos de teste e modos antigos mantêm o destino anterior.

## Alterações

- `agro.js`, `index.html` e `agro.webmanifest` definem o modo inicial, o título, os links de troca e a orientação do app.
- `fullscreen-001.js` solicita paisagem ao iniciar e ao entrar em tela cheia. Em celular ainda na vertical, `agro.css` exibe uma dica temporária sem interceptar o toque.
- `tests/fullscreen.mjs`, `tools/test-career-entry.mjs`, `tools/test-sandbox-entry.mjs` e `tools/test-earthworks-flow.mjs` cobrem a abertura, as permissões de tela, o manifesto, os saves e o acesso a modos antigos.
- Atualizados `README.md`, `CLAUDE.md` e `PROXIMA-TAREFA.md`.

## Validação

No Chromium com toque simulado, a URL sem parâmetros abriu a cena de chegada na Carreira. O primeiro toque ativou a tela cheia. A emulação vertical manteve a orientação mesmo com os dois pedidos de paisagem. A rotação física depende do aparelho e do navegador. Falta conferir em celular real, inclusive pelo ícone instalado.

Os 480 testes passaram. A execução em paralelo completou 478 casos. Os dois fluxos interrompidos, terraplenagem e Sandbox, passaram em execuções individuais.
