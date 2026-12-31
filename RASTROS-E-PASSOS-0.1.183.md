# LAB 0.1.183 — Enxada no ombro, passos ao virar e rastros

Testar: [fazendeiro](./index.html?visita=fazendeiro) · [Q4](./index.html?visita=q4) · [BRASA X6](./index.html?visita=brasa). As visitas usam partida própria, separada do Sandbox e da Carreira. Inclui a [LAB 0.1.182](PESO-IMPLEMENTOS-0.1.182.md).

## O que mudou
- **Enxada:** entre um golpe e outro, o fazendeiro leva a enxada no ombro direito, com o corpo ereto e as pernas livres. Antes ficava curvado, com a lâmina no chão. O golpe, o tempo por célula e o instante em que a terra muda são os mesmos.
- **Virar parado:** ele dá passos curtos. Um pé fica sempre apoiado enquanto o outro se move, e um último passo acerta os dois ao parar.
- **Pegadas** do fazendeiro ao andar, correr e virar.
- **Rastros de todos os veículos**, conduzidos ou empurrados, e da carretinha. Pneu, cravo e esteira têm desenhos diferentes. O MECA marca o chão a cada pisada.
- As marcas são mais fortes na terra arada e mais fracas na estrada. Não aparecem na água, na pista de pouso, dentro da cabana, nem nos pátios do mercado e da Verts.
- Se o chão muda (escavação, arado, estrada nova), a marca daquele ponto some.

## Limites e custo
- São no máximo 1.400 marcas de veículos e 260 de pegadas. Ao passar disso, a mais antiga é reaproveitada, e o fim do rastro vai sumindo aos poucos.
- São duas malhas a mais na cena, uma para veículos e outra para pés. O cálculo com tudo parado levou 0,03 ms por quadro no computador de teste. Não foi medido em celular.
- Os rastros não vão para o save: ao recarregar, o chão volta limpo.
- Com o fazendeiro antigo (se o modelo novo não carregar), não há pegadas.
- Implementos não deixam marca própria.

## Arquivos
- Novo `tracks-001.js`: rastros, pegadas e a tabela de pontos de contato de cada veículo.
- `fazendeiro-animado-001.js` e `fazendeiro-corpo-001.js`: enxada no ombro e passos.
- `agro.js`: onde cada veículo está e que tipo de chão há embaixo.
- Saves, preços, regras de cultivo e velocidades não mudaram.

## Testes
- 527 testes de regras: passaram. O da altura do fazendeiro passou a medir o boneco depois do primeiro quadro; a altura no jogo é a mesma (0,967).
- `tools/test-tracks-entry.mjs` (novo): 14 veículos e a carretinha marcam debaixo das próprias rodas. MECA, colheitadeira e trator velho foram conferidos à parte. Caminhão e avião só tiveram a tabela conferida.
- Entradas: Sandbox, Carreira, fazendeiro (2), trator pequeno, Q4, BRASA, estrada e peso dos implementos (2): passaram.
- `tools/test-earthworks-flow.mjs` continua parando na moto estacionada, como antes. Aguarda a decisão sobre avaria por batida.
- Navegador, em tamanho de celular: fazendeiro, Q4, BRASA e moto, e o Q4 também com gráficos realistas. Sem erros. Falta celular real.

## Levantamento de escala (nada foi alterado)
Referência: fazendeiro com 0,967 de altura = 1,80 m com chapéu. As medidas reais são aproximadas, de máquinas parecidas, sem conferência em catálogo.

| Veículo | Altura no jogo | Equivale a | Real aproximado | Diferença |
|---|---:|---:|---:|---|
| SET7 MTZ Q4 | 1,35 | 2,5 m | 3,9 m | **36% menor** |
| BRASA X6 | 1,61 | 3,0 m | 3,9 m | 23% menor |
| Colheitadeira | 1,74 | 3,2 m | 3,9 m | 17% menor |
| Caminhão | 1,35 | 2,5 m | 2,6 m | certo |
| FABSE7 médio | 1,60 | 3,0 m | 3,0 m | certo |
| Trator grande SET7 | 1,66 | 3,1 m | 3,0 m | certo |
| Trator pequeno | 1,62 | 3,0 m | 2,5 m | 20% maior |
| Trator de esteira amarelo | 2,29 | 4,3 m | 3,5 m | 22% maior |
| Motoniveladora | 2,31 | 4,3 m | 3,4 m | 26% maior |
| Raptor (sem antena) | 1,52 | 2,8 m | 2,0 m | 40% maior |
| Serra 250 | 1,08 | 2,0 m | 1,25 m | 60% maior |
| UTV | 1,91 | 3,6 m | 2,0 m | 80% maior |

Mudar a escala mexe em colisão, engate, câmera, vagas e veículos já estacionados nos saves. Por isso deve ser uma etapa própria, um veículo por vez, a começar pelo Q4.
