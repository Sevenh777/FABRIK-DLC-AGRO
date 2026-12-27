# FABRIK Agro — Refinamento do SET7 MAMMOTH H-797
Versão LAB 0.1.158 · branch `experimental/mammoth-refinement` · base `f417324` (0.1.157), preservando a colheitadeira SET7 e plataforma de cereais integradas em paralelo.

## Alterações
- Capacidade de 3.600 para 10.000 parcelas de terra, HUD sincronizado. Cargas antigas são preservadas sem conversão ou multiplicação.
- Caçamba fechada atrás por uma chapa estrutural trapezoidal com reforços, dobradiças superiores e dois pistões articulados. Ao bascular, a tampa abre progressivamente e permite a descarga somente depois da abertura; ao baixar, fecha automaticamente. Com o motor desligado, retém a posição e a carga.
- O monte de terra se concentra na direção do escoamento; as partículas partem da borda traseira transformada pela basculagem. O mecanismo existente de deposição efetiva no terreno permanece.
- Chanfros reais nas arestas, coberturas com cantos cortados, chapa espessa na caçamba, reforços inclinados, tanques laterais, coletor angular e pneus com ombros arredondados. Geometria estática agrupada por material, aproximadamente 13.196 triângulos no modelo exportado sem etiquetas. Sem mudança de escala, direção, velocidade base, área do mapa ou Carreira.
- Arquivos: `mine-hauler-001.js`, `mine-hauler-model-001.js`, `agro.js`, `index.html`, `agro.webmanifest`, `tests/mine-hauler.mjs`, `tools/test-career-entry.mjs`, `tools/test-sandbox-entry.mjs`, README, PROXIMA-TAREFA e este relatório.

## Validação
- Suíte final sobre a main 0.1.157: **451/451 testes aprovados** (183,76 s; concorrência 2), incluindo Carreira, Sandbox, terraplanagem e plataforma de cereais SET7. A execução foi em cópia isolada, com DOM/WebGL simulados.
- Novos testes: capacidade total de 10.000, restauração de carga anterior e cheia, descarga total sem perda, tampa articulada fechada/aberta e retorno à posição inicial, bloqueio de descarga até a abertura. Os testes de terra real, conservação e bloqueio de saída continuam aprovados.
- Inspeção de três vistas do modelo Three.js exportado ao Blender: frente, traseira fechada e caçamba levantada com tampa aberta. Não é captura ao vivo do jogo; não houve medição de FPS/temperatura ou validação física em Android.
- Exclusivo do Sandbox, sem mudança de formato ou chave de save. Não é necessário começar nova partida.
