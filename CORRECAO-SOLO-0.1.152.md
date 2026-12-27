# LAB 0.1.152 — Continuidade da escavação

Base: a68f051 (LAB 0.1.151). Branch: fix/terrain-cut-continuity.

## Diagnóstico e correção
- O acomodador de solo descartava da fila os vértices que não podiam ceder devido a um obstáculo. Depois da retirada do obstáculo, permaneciam faixas muito altas entre regiões escavadas.
- Vértices temporariamente bloqueados retornam à fila após a área ficar livre, com orçamento limitado e sem apagar nem criar terra. Fundações realmente ocupadas permanecem protegidas.
- Roda GOLIATH: amostragem da face de corte de 121 para 325 pontos, contato lateral com troncos mesmo sem translação do veículo, mantendo o limite de retirada e a transferência real pela correia.
- Troncos derrubados continuam físicos para os veículos e acompanham o relevo, sem impedir que o solo ceda sob eles.
- A marca de acomodação fina passa de 1 para 2: saves anteriores reavaliam as inclinações já modificadas; saves seguem seus formatos e chaves. A Carreira e as demais máquinas não receberam novos recursos.

## Verificação
- Suíte completa: 436/436 testes aprovados (83,49 s), incluindo entradas Sandbox e Carreira.
- Regressão de uma faixa protegida entre dois cortes profundos: a faixa fica intacta enquanto ocupada; cede após a liberação, sem outra escavação. O volume total permanece idêntico.
- Regressão de uma vala profunda cruzando dois setores de renderização: alturas dos vértices duplicados na emenda e raycasts correspondem ao solo lógico após a liberação.
- Contato com árvore lateral da roda parada: derruba somente o tronco em contato e preserva o que está fora do alcance.
- Entrada Sandbox real com DOM e renderizador simulados: partida, roda, analógico, 679 parcelas reais na correia, gravação e reabertura passaram.
- As provas de superfície verificam geometria Three.js e estado físico, não um vídeo nem desempenho em Android real. O save específico da imagem não foi fornecido, portanto a correção foi reproduzida por cenário equivalente, não pela partida do jogador.
