# LAB 0.1.165 — Contato da lavoura com a grama

A placa contínua dos campos demarcados deixava a borda trabalhada a 0,028 célula do solo. Em `agriculture-visual-001.js`, a terra crua ocupa apenas as células ainda sem trabalho. A borda arada desce a 0,003 célula e recebe uma transição irregular com sombra de contato simulada no material. A vizinhança diferencia grama, continuidade e mudança de cultivo. A textura arada foi preservada.

[Inspeção em primeira pessoa](./index.html?visita=arado). A câmera da visita em `agro.js` olha para um canto. A chave de avaliação continua separada. A versão foi atualizada em `index.html`, `agro.webmanifest`, nos testes de entrada da Carreira e Sandbox, no README e em PROXIMA-TAREFA. Sem mudanças em saves, física, economia ou rendimento.

Os testes `tests/soil-relief.mjs` e `tests/stages.mjs` verificam a cobertura parcial, o desaparecimento da camada crua e a separação entre borda externa e semeadura. A sombra é local, sem luz adicional. O custo da transparência ainda precisa ser medido em celular real.

A suíte integrada ao fazendeiro de 41dc12b passou nos 471 testes. A entrada da visita em primeira pessoa foi conferida no Chromium com WebGL via SwiftShader após o ajuste de câmera. A comparação visual usa os dois materiais na mesma cena antes da inclusão dos botões do fazendeiro.
