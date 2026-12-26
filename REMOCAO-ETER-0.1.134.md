# LAB 0.1.134 — Sem placa e laboratório do Éter

26/12/2026 · Branch `claude/determined-clarke-sh91j0` · Base `main` em `e787810`

## O que mudou
- Saíram a placa do Projeto Éter, em (95, 103), e a entrada do laboratório, na borda sul. Vale para a Carreira e o Sandbox.
- Foram apagados os oito arquivos `base-3d/eter-*.js`, que só serviam a essas duas peças.
- A área de 11 × 11 células em torno de (89, 89), reservada para a placa, ficou livre para plantar e construir. A estrada e os depósitos dentro dela não mudaram.

## O que não mudou
- Partida nova: cabana, mercado, moenda, concessionária, pátios e máquinas começam nos mesmos lugares. Para isso, `releaseRetired` (`agro-world.js`) e `releaseGlade` (`environment-agro.js`) liberam o terreno só depois da montagem inicial.
- Partida existente: tudo o que está salvo fica onde estava. Se a placa tinha sido demolida no Sandbox, o entulho dela também some.
- A clareira junto à estrada continua sem árvores.
- `mapa-fabrik.json` não foi alterado.

## Como testar
1. Abra a Carreira e olhe a oeste do campo inicial, junto à estrada: não há placa nem parede invisível.
2. Demarque um campo na área liberada, em terreno do jogador.
3. Abra um save antigo e confira cabana, campos e máquinas.

## Verificação
- 381 testes de regras e os três roteiros de jogo passaram. O roteiro da Carreira confere a ausência das peças, a passagem livre e o arranjo inicial.
