# LAB 0.1.142 · Correção de mobilidade do MECA

Base publicada para teste: LAB 0.1.141 (`f64d4c94`), branch `experimental/meca-vortice`, PR #3.

## Diagnóstico reproduzido
No jogo simulado, a posição inicial livre de uma partida nova (99, 99) funcionava. Adicionando uma célula ocupada sob o centro do MECA, a versão anterior rejeitou todos os passos de marcha, ré, giro e deslocamento horizontal do superpulo: posição e orientação permaneciam exatamente iguais. O teste reproduz o sintoma relatado, ainda que o save do jogador não tenha sido acessado. Não depende da V-01.

## Correção
- `agro.js`: a colisão considera a quantidade de contatos no estado anterior e no próximo; permite a saída de uma sobreposição sem agravá-la. Posições novas de estacionamento continuam exigindo espaço livre. O centro não sai dos limites do mapa. A demolição existente continua funcionando.
- `meca-001.js`: o salto tenta novamente o deslocamento em vez de apagar permanentemente sua velocidade desejada devido a um único passo rejeitado.
- `meca-model-001.js`, `index.html`, `agro.webmanifest`: versão/cache.
- `tests/meca.mjs`, `tools/test-sandbox-entry.mjs`, `tools/test-career-entry.mjs`: regressão e versão.

## Validação
- Reproduzido no código anterior: marcha, ré, giro e pulo bloqueados.
- Na correção, teste pelo jogo simulado confirma os quatro movimentos a partir da mesma sobreposição, sem implemento, com serra e com V-01.
- Teste unitário verifica que um salto inicialmente impedido retoma o movimento quando a obstrução deixa de bloquear.
- Preserva formato do save, Carreira e outros veículos. Nenhum save do jogador foi lido ou alterado. Android físico ainda pendente.
