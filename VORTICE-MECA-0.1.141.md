# FABRIK Agro · SET7 V-01 · LAB 0.1.141

Base: main LAB 0.1.140, `f2c0f0a`. Branch `experimental/meca-vortice`. Sem merge automático, sem alteração no FABRIK 2D/3D.

## Como testar
1. Abra o Sandbox e entre no MECA.
2. Menu → Equipar vórtice V-01. Posicione o MECA olhando para a área de teste.
3. Toque em **Liberar vórtice** (E no teclado). A carga dura 1,8 s; a rotação acelera e as pernas flexionam com os pés apoiados. O efeito segue em frente até a borda, com espirais e anéis luminosos. Uma ativação por vez.
4. Após o teste, reparos gratuitos de veículos ficam em Veículos → Reparar máquinas e implementos. Árvores e construções apagadas não reaparecem ao reabrir a partida. Use uma partida de teste se quiser preservar o seu mundo.

## Implementação
- `meca-vortex-001.js`: ciclo visual fictício, movimento em linha no mapa, consulta local contínua durante a animação e término na borda.
- `meca-vortex-model-001.js`: três hastes segmentadas, rotor, núcleo, espirais e anéis Three.js reaproveitados.
- `meca-grip-001.js`, `meca-model-001.js`: engate exclusivo, flexão de joelhos, bloqueio de marcha durante a carga e animação.
- `agro.js`, `index.html`: controles, integração visual/lógica, saves, menu e modos.
- `sandbox-trees-001.js`, `environment-agro.js`: supressão de árvores, troncos, pedras e vegetação, sem regeneração.
- `sandbox-demolition-001.js`: desaparecimento de estruturas registradas e seus entulhos. Usa a mesma rotina de liberação de colisões.
- `sandbox-fleet-001.js`: veículo apagado fica invisível e não pilotável, com recuperação explícita. Não elimina o cadastro da frota.
- `agro-logistics-001.js`, `agro-logistics-visual-001.js`: remoção deliberada de construções logísticas atingidas, incluindo conteúdo no Sandbox. Remoção normal continua protegida.
- Manifesto, cache e documentação atualizados. `tests/meca-vortex.mjs` e `tools/test-sandbox-entry.mjs`: testes da mecânica e da integração. `tools/test-career-entry.mjs`: versão atualizada.

## Compatibilidade e limites
- Só o Sandbox permite equipar, ativar e persistir o V-01. Saves antigos sem campos opcionais continuam aceitos. Não altera eixo de controles, economia, rega ou crescimento nem introduz sons.
- Terreno, rios e estradas não são apagados: a mecânica afeta objetos e cultivo, e mantém a superfície para continuar jogando. Estruturas registradas, construções de logística e veículos presentes no cenário são atingidos. Implementos soltos separados e aeronaves em voo não são alvos deste protótipo.
- A animação não continua depois de recarregar; o trecho já apagado permanece salvo.
- Testes em Node com a geometria Three.js e uma interface simulada. Android real e desempenho ainda precisam da validação do proprietário.

## Resultados executados
- Suíte completa na base atualizada: **409 testes passaram**, código de saída 0.
- Disparo pela interface simulada confirmou carga, remoção de árvore, veículo e construção registrados, colisões liberadas e reabertura do save.
- A abertura do Chromium local não foi possível; visual em Android e desempenho pendentes.
- A branch local está pronta. Publicação da branch experimental e PR aguardam autorização. A main não foi alterada.
