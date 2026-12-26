# FABRIK Agro — estado e próxima tarefa

Atualizado em 26/12/2026. Manter este arquivo curto: substituir, não acumular histórico (o histórico fica no `README.md`).

## Estado
- **LAB 0.1.132** reúne o arado do FABSE7 e o [engate automático em marcha à ré](ENGATE-FABSE7-0.1.132.md). Integração autorizada pelo proprietário.
- **LAB 0.1.133** troca as ruínas herdadas do FABRIK 3D pelo [povoado antigo](POVOADO-ANTIGO-0.1.133.md) (`old-village-001.js` e `old-village-model-001.js`). É só cenário e leitura; as demais partes da história dependem de pedido do proprietário.
- **LAB 0.1.134** retira a placa e a entrada do laboratório do Éter ([relatório](REMOCAO-ETER-0.1.134.md)).
- O FABSE7 usa `fabse7-plow-001.js` e o controle compartilhado em `auto-hitch-001.js`. Reutilizar a lógica de aproximação, frenagem, travamento e soltura nos próximos implementos.
- **Ordem de trabalho definida pelo proprietário:** primeiro completar o jogo com as mecânicas básicas; balanceamento e bugs pequenos ficam para depois. Corrigir na hora só o que impede o desenvolvimento.

## Próxima tarefa
O kit do FABSE7 vem antes de 05.2. Fazer um implemento por vez, conforme autorização. A candidata seguinte é a semeadeira, usando o estoque de sementes da Carreira. Preservar o kit dos outros tratores e o tutorial do pequeno. Adubo, pulverização e rega ficam pendentes.

## Ideia futura (não implementar sem pedido)
- Começar a Carreira com um trator velho e lento, para o jogador querer evoluir até tratores melhores. A relação de tempo entre enxada e trator pequeno deve ser revista junto; por enquanto fica como está.

## Problemas em aberto
- **Depende de Android real:** precisão dos analógicos e do engate automático (tolerância de 0,12 célula), fluidez perto da cabana e durante a escavação.

## Roadmap proposto pelo proprietário
01 estabilização · 02 logística integrada · 03 economia e contratos · 04 propriedade rural · 05 profundidade agrícola · 06 agroindústria · 07 imersão e interface · 08 tecnologia SET7 · 09 Carreira definitiva. Não autoriza executar fases posteriores; aprimorar o que existe, sem duplicar.
