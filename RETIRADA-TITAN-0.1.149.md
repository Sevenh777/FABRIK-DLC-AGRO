# FABRIK Agro — LAB 0.1.149: retirada da TITAN

Decisão do proprietário após a avaliação do jogador. Reversão exclusivamente da PR #6, sem reverter a main nem modificar as funcionalidades da versão anterior. O histórico da LAB 0.1.148 permanece no Git.

- Retirados modelo, máquina, entrada no menu, controles específicos, colisões, lógica de mineração e testes exclusivos do protótipo.
- Preservados a escavadeira convencional, demais veículos, MECA e seus implementos, Carreira e saves.
- Migração em `retire-titan-001.js`: elimina somente posição/dano lógico da TITAN; recoloca as parcelas de terra contidas na concha no sistema de solo solto junto ao último local da máquina. Não desfaz alterações existentes no terreno, nem duplica carga ao reabrir. Importada apenas no carregamento do Sandbox.
- Versão e referências de cache atualizadas.

**Validação:** 428/428 testes aprovados, incluindo as três entradas simuladas do jogo. Teste adicional reabriu save simulado da LAB 0.1.148 com cinco parcelas ainda na TITAN e confirmou que as parcelas passaram ao solo solto, a máquina desapareceu e terreno/lavoura foram preservados. Não foi necessário reiniciar partidas. Android físico não testado.
