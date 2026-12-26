# LAB 0.1.143 · Reset de posição do MECA no Sandbox

Base experimental: LAB 0.1.142, branch `experimental/meca-vortice`, PR #3.

- Enquanto pilotar o MECA: **Menu → Resetar MECA na garagem**. Reutiliza o botão de recuperação sem poluir a tela.
- O MECA não cabe sob o teto das vagas: a primeira opção é o corredor aberto entre os galpões. A posição é testada com o corpo completo, afastamento do teto, terreno, obstáculos, marcha à frente, ré e giro.
- Se necessário, procura espaço livre próximo à garagem e depois próximo à origem do jogador. Não demole árvores/construções nem move outros veículos. Se não houver local, informa que nada foi movido.
- Cancela a carga em curso, para a serra, zera movimentos e reposiciona o controlador e a câmera. O implemento instalado continua instalado. É necessário soltar uma carga agarrada antes de resetar, para não teleportar outro veículo ou tronco.
- A posição nova é gravada no save atual do Sandbox. Não modifica o save da Carreira nem a recuperação dos demais veículos.
- Arquivos: `agro.js`, `index.html`, `agro.webmanifest`, testes de entrada Sandbox/Carreira e documentação.
- No teste de entrada simulado, após deslocar o MECA para (30,30), com uma célula ocupada, o botão levou o veículo ao corredor aberto (71,114,5), possibilitou marcha para frente, manteve a serra e gravou a posição. Android físico pendente.
