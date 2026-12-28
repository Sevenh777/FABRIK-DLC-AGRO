# LAB 0.1.163 — Trator pequeno SET7 e carretinha

[Entrar no Sandbox de avaliação](./index.html?visita=pequeno). Ligue o trator, confira os dois ângulos da câmera e use o comando de soltar a carretinha. Para testar o basculamento, receba grãos da colheitadeira e descarregue na moenda ou no silo.

## Escopo

- `compact-tractor-model-001.js` e `farm-finish-001.js` mantêm o trator laranja aberto, com capô chanfrado, grelhas, escape, rodas com garras e parafusos, instrumentos e arco de proteção. A carretinha tem reforços, dobradiças e para-lamas fixos. A caixa ficou mais estreita para liberar as rodas, sem mudar a capacidade. O cilindro acompanha a inclinação e a tampa abre para fora. Faróis e lanternas são detalhes visuais.
- O conjunto completo tem 10.084 triângulos em 17 malhas com carga. A animação usa os pivôs existentes e uma haste de comprimento variável. Os grãos são representados por um volume que diminui na descarga.
- `agro.js` verifica o espaço do trator, da carretinha e da saída na primeira entrega, evitando sobreposição com a moto. Não reposiciona veículos salvos. A visita tem chave própria `fabrik.agro.lab.save.v1.sandbox.pequeno`. Não há migração de save nem mudança na economia, na física de condução ou nos outros modelos.
- Versão e cache atualizados em `index.html`, `agro.webmanifest`, `agro.js` e nos testes de entrada da Carreira e do Sandbox.

## Validação

Os 468 testes da suíte passaram.

`tests/compact-visual.mjs` verifica rodas, direção, limite de malhas, abertura da tampa e contato da haste com a caçamba. `tools/test-compact-entry.mjs` verifica entrada direta, proteção da partida normal e separação da moto. Os testes de entrada usam tela simulada. As vistas externas e a descarga foram renderizadas com Three.js em Chromium. Desempenho em Android físico ainda não medido.
