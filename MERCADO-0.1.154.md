# LAB 0.1.154 — Integração do mercado

A branch feat/mercado-agricola (975e9ac) foi integrada sobre a main 0ac8b2d. A numeração 0.1.140 a 0.1.143 dos relatórios do mercado corresponde às versões de teste da branch.

- market-001.js, agro.js, environment-agro.js e base-3d/village-scenery-001.js incluem o salão e a estrada, preservando o poço, a rega e a remoção de vegetação.
- index.html, agro.webmanifest, README.md e PROXIMA-TAREFA.md acompanham a nova versão.
- O save mantém growth e inclui o indicador opcional marketHall. A implantação verifica se o terreno já está ocupado. Rotas gravadas no traçado anterior podem precisar de nova gravação.
- Os testes em tools/test-career-entry.mjs, tools/test-sandbox-entry.mjs e tools/test-earthworks-flow.mjs cobrem a integração com o mapa e os modos. A tela simulada não mede desempenho nem confirma a aparência em Android físico.
- Suíte completa com 440 testes aprovados, sem falhas nem testes ignorados.
