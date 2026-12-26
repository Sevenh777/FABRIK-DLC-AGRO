# LAB 0.1.140 — Rega na Carreira e ciclo das culturas

26/12/2026 · Base `main` em `5e9eeca` (LAB 0.1.139) · Aguardando avaliação.

## Como funciona

1. Depois de semear, o objetivo passa a ser **Regue o trigo**, com o tempo que falta para colher.
2. Toque em **Regar com o regador** e ande pela lavoura. A água alcança a célula do jogador e as oito em volta. A terra regada fica escura.
3. O regador cheio molha 24 células, o campo inicial inteiro. Vazio, o guia leva até o **poço**, onde o botão **Encher regador** o completa de graça.
4. Uma **chuva** rega metade de cada lavoura em crescimento, em células alternadas. O regador completa o resto. Com o ciclo longo quase sempre chove durante a safra, e uma chuva que regasse tudo tornaria o regador inútil.
5. Cada célula precisa de água uma vez por safra. Célula regada rende 25% a mais: o campo inicial passa de 24 para 30 grãos.

Regar é opcional. Quem não rega colhe o mesmo de antes, sem perda, e o guia segue quando a planta amadurece. Adubo encurta o tempo e água aumenta a colheita. Os dois somam.

## Ciclo das culturas (Carreira e Sandbox)

| Cultura | Antes | Agora | Com adubo |
|---|---|---|---|
| Trigo | 1 min | **6 min** | 5 min 6 s |
| Canola | 1 min 12 s | **7 min 12 s** | 6 min 8 s |
| Milho | 1 min 30 s | **9 min** | 7 min 40 s |

O pedido era de no mínimo 5 minutos para o trigo. Como o adubo encurta o ciclo em 15%, o tempo sem adubo é de 6 minutos: mesmo adubado, o trigo passa de 5. Todas as culturas e fases visuais cresceram na mesma proporção, 6 vezes.

O tempo conta com o jogo aberto, como antes. Os avisos agora mostram minutos e segundos. Plantação em andamento num save antigo mantém a fase em que estava, e a madura continua madura. O save ganha a marca `growth`, para a conversão ocorrer uma única vez.

Ponto a observar: o jogador novo espera 6 minutos por safra e precisa de duas para comprar o trator.

## Poço e save

O poço é colocado perto do campo inicial, em terreno livre, longe da cabana, dos balcões e das máquinas. Partidas existentes também ganham um. A posição fica em `campSites.well`. Se não houver espaço, o regador se enche sozinho.

Campos novos e opcionais: `campaign.water` (só quando o regador não está cheio) e `watered` em cada campo.

## Arquivos

`agriculture-001.js` (rega, chuva e rendimento), `campaign-001.js` (regador e guia), `crop-stages-001.js` (duração e conversão do save), `irrigation-map-001.js` (medição de umidade do Sandbox no novo ritmo), `campaign-visual-001.js` (poço e regador), `agriculture-visual-001.js` (terra molhada) e `agro.js` (ligação, posição do poço e avisos). O Sandbox mantém a irrigação por rios e canais.

## Limites desta versão

- Só há rega à mão e por chuva. Campo grande exige muitas idas ao poço. O passo seguinte seria um pulverizador de água ou aspersor.
- Números provisórios: 24 células por regador e 25% de ganho.

## Verificação

402 testes de regras e os três roteiros de jogo passaram. O roteiro da Carreira cobre poço em save antigo, regar, esvaziar, encher, reabrir e colher 25% a mais. A chuva foi conferida no navegador simulado. Falta testar em Android.
