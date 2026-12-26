# LAB 0.1.140 — Rega na Carreira

26/12/2026 · Base `main` em `5e9eeca` (LAB 0.1.139) · Aguardando avaliação.

## Como funciona

1. Depois de semear, o objetivo passa a ser **Regue o trigo**, com o tempo que falta para colher.
2. Toque em **Regar com o regador** e ande pela lavoura. A água alcança a célula do jogador e as oito em volta. A terra regada fica escura.
3. O regador cheio molha 24 células, o campo inicial inteiro. Vazio, o guia leva até o **poço**, onde o botão **Encher regador** o completa de graça.
4. **Chuva** rega sozinha todas as lavouras em crescimento.
5. Cada célula precisa de água uma vez por safra. Célula regada rende 25% a mais: o campo inicial passa de 24 para 30 grãos.

Regar é opcional. Quem não rega colhe o mesmo de antes, sem perda, e o guia segue quando a planta amadurece. Adubo encurta o tempo e água aumenta a colheita. Os dois somam.

## Poço e save

O poço é colocado perto do campo inicial, em terreno livre, longe da cabana, dos balcões e das máquinas. Partidas existentes também ganham um. A posição fica em `campSites.well`. Se não houver espaço, o regador se enche sozinho.

Campos novos e opcionais: `campaign.water` (só quando o regador não está cheio) e `watered` em cada campo.

## Arquivos

`agriculture-001.js` (rega, chuva e rendimento), `campaign-001.js` (regador e guia), `campaign-visual-001.js` (poço e regador), `agriculture-visual-001.js` (terra molhada) e `agro.js` (ligação, posição do poço e avisos). O Sandbox mantém a irrigação por rios e canais.

## Limites desta versão

- Só há rega à mão e por chuva. Campo grande exige muitas idas ao poço. O passo seguinte seria um pulverizador de água ou aspersor.
- Números provisórios: 24 células por regador e 25% de ganho.

## Verificação

400 testes de regras e os três roteiros de jogo passaram. O roteiro da Carreira cobre poço em save antigo, regar, esvaziar, encher, reabrir e colher 25% a mais. A chuva foi conferida no navegador simulado. Falta testar em Android.
