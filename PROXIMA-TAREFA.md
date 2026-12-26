# FABRIK Agro — estado e próxima tarefa

Atualizado em 26/12/2026. Manter este arquivo curto: substituir, não acumular histórico (o histórico fica no `README.md`).

## Estado
- **Trator velho da cabana**: modelo pronto em `old-tractor-model-001.js`, com [vitrine própria](TRATOR-VELHO-MODELO.md) (`trator-velho.html`). Ainda não está no jogo.
- **LAB 0.1.141** traz o [aspersor na Carreira](ASPERSOR-CARREIRA-0.1.141.md), uma peça da Construção que rega sozinha.
- **LAB 0.1.140** traz a [rega na Carreira](REGA-CARREIRA-0.1.140.md): regador, poço e chuva. O ciclo das culturas ficou 6 vezes mais longo (trigo 6 min).
- **LAB 0.1.139** corrige a abertura de saves com implemento engatado e cria o [aviso de atualização](ATUALIZACAO-0.1.139.md).
- **LAB 0.1.138** liga a [compra e o gasto de adubo na Carreira](ADUBO-CARREIRA-0.1.138.md) (05.2). Também dá [fim ao tutorial](TUTORIAL-FIM-0.1.138.md), relatado em loop por um jogador.
- **LAB 0.1.137** refaz o [povoado antigo com mais detalhe](POVOADO-DETALHADO-0.1.137.md). Falta conferir a fluidez em Android.
- **LAB 0.1.136** traz a [adubadora de arrasto FABSE7](ADUBADORA-FABSE7-0.1.136.md), já na `main`.
- **LAB 0.1.135** integra a [semeadeira de três linhas do FABSE7](SEMEADEIRA-FABSE7-0.1.135.md) ao [povoado antigo](POVOADO-ANTIGO-0.1.133.md) (0.1.133) e à [remoção do Éter](REMOCAO-ETER-0.1.134.md) (0.1.134).
- As demais partes da história do povoado dependem de pedido do proprietário.
- `fabse7-hitch-001.js` compartilha o engate, as vagas e os saves entre arado, semeadeira e adubadora. O plantio usa o estoque da Carreira. Modelos em `fabse7-seeder-001.js` e `fabse7-plow-001.js`.
- **Ordem de trabalho definida pelo proprietário:** primeiro completar o jogo com as mecânicas básicas; balanceamento e bugs pequenos ficam para depois. Corrigir na hora só o que impede o desenvolvimento.

## Próxima tarefa
Colocar o trator velho como primeiro veículo da Carreira, parado na cabana desde a chegada, quando o proprietário definir: o que acontece com o trator pequeno da loja, quais implementos vêm com ele e quanto ele deve ser mais lento. O modelo tem a mesma interface do FABSE7 (`render`, `socket`, `lift`, `setAttached`) e o engate no mesmo lugar.

Fazer um implemento por vez, conforme autorização. O próximo implemento depende de pedido do proprietário. Preservar o kit dos outros tratores e o tutorial do pequeno. Outros implementos dependem de autorização.

## Ideia futura (não implementar sem pedido)
- Começar a Carreira com um trator velho e lento, para o jogador querer evoluir até tratores melhores. A relação de tempo entre enxada e trator pequeno deve ser revista junto; por enquanto fica como está.

## Problemas em aberto
- **Depende de Android real:** precisão dos analógicos e do engate automático (tolerância de 0,12 célula), fluidez perto da cabana e durante a escavação.

## Roadmap proposto pelo proprietário
01 estabilização · 02 logística integrada · 03 economia e contratos · 04 propriedade rural · 05 profundidade agrícola · 06 agroindústria · 07 imersão e interface · 08 tecnologia SET7 · 09 Carreira definitiva. Não autoriza executar fases posteriores; aprimorar o que existe, sem duplicar.
