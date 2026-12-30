# LAB 0.1.173 — Estradas de chão

[Ver a curva no Sandbox](./index.html?visita=estrada)

A visita começa no caminho do mercado. Arraste a câmera, aproxime com dois dedos e use **Menu → Caminhar** para olhar o piso de perto. Na Carreira e no Sandbox comuns, o visual já aparece nas estradas iniciais.

## O que mudou

- A faixa de terra seca acompanha o eixo de circulação com curvas suaves e variação de largura. Duas trilhas de pneus seguem as curvas. O centro é levemente elevado e as bordas são mais escuras.
- Capim, arbustos, pedras e galhos são detalhes visuais sem colisão. São agrupados por setor e ficam ocultos a distância. O acesso à Verts alarga junto ao portão. O mercado conserva o próprio pátio.
- A mudança é visual. Rotas, terrenos, tração, travessias e os cinco trechos de lama que já existiam seguem as regras anteriores. As vias feitas pelo jogador com a motoniveladora mantêm o material próprio. Não há asfalto, buracos novos ou desgaste pelo trânsito.

## Implementação e saves

- `base-3d/road-surface-001.js` percorre a rede e gera a malha, a textura e as margens. O desenho dos pneus usa a distância percorrida ao longo da estrada.
- `base-3d/village-scenery-001.js` agrupa a geometria e usa a máscara de células para recortar a faixa. No Sandbox, acompanha alterações de altura sem acumular deslocamento.
- `agro.js`, `environment-agro.js` e `verts-model.js` integram os acessos e a edição do solo. A malha é criada depois de conectar o mercado e a Verts. O pátio da Verts deixou de usar as três peças retas sobre o acesso.
- `index.html`, `agro.webmanifest`, `tools/test-career-entry.mjs` e `tools/test-sandbox-entry.mjs` acompanham a versão. `README.md` e `PROXIMA-TAREFA.md` apontam para a visita.
- Os saves da Carreira e do Sandbox mantêm formato e chaves. A visita usa `fabrik.agro.lab.save.v1.sandbox.estrada`. As remoções já salvas no Sandbox continuam em `roadsRemoved`.

## Verificação

- `tests/dirt-roads.mjs` verifica trilhas, variação do eixo, altura, repetibilidade, continuidade entre setores e em T, limite da lavoura, escavação e recarga.
- `tools/test-road-entry.mjs` testa a caminhada na visita e a preservação dos saves principais. No mapa com os acessos do mercado e da Verts, a verificação por raio cobriu 4.785 pontos sobre o eixo das rotas, com amostras a cada oitavo de célula. Nenhum ponto ficou fora da faixa após limitar o deslocamento nas curvas fechadas.
- Conferência visual em Chromium com WebGL por software. O teste de tela pequena simula o tamanho da tela. Falta medir o desempenho em um celular físico.
