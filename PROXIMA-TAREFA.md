# FABRIK Agro — estado e próxima tarefa

Atualizado em 01/01/2027. Manter este arquivo curto: substituir, não acumular histórico (o histórico fica no `README.md`).

## Estado
- **LAB 0.1.233**: cena única ao amanhecer na Carreira, última etapa das noites. Falta conferir num celular real.
- **LAB 0.1.232**: animação refeita nas noites na mata da Carreira. Falta conferir num celular real.
- **LAB 0.1.231**: mais um passo da história da Carreira, à noite, e correção do teste de visão entre as árvores. Falta conferir num celular real.
- **LAB 0.1.230**: três postes antigos com lanterna na mata da Carreira, com conserto opcional. Falta conferir num celular real.
- **LAB 0.1.229**: um objeto na cabana da Carreira, sem descrição de propósito. Falta conferir num celular real.
- **LAB 0.1.228**: um detalhe de história nas noites da Carreira, sem descrição de propósito. Falta conferir num celular real.
- **LAB 0.1.227**: menus de dentro do jogo em madeira. Falta conferir num celular real.
- **LAB 0.1.226**: faces coladas dos veículos corrigidas, com teste (`tools/coplanar-faces.mjs`). A Raptor espera o modelo novo.
- **LAB 0.1.225**: tela inicial refeita pela referência, com a fazenda em camadas. Falta levar a madeira às janelas de dentro do jogo e conferir em celular real.
- **LAB 0.1.224**: menu inicial (Jogar, Opções, Sair) e braços da pescaria fora do corpo. Falta levar o visual de madeira às janelas de Opções e conferir em celular real.
- **LAB 0.1.223** — [Dia e noite](DIA-E-NOITE-0.1.223.md). No celular: conferir se a noite está clara o bastante para jogar e o FPS com a lanterna acesa. Ritmo do dia: `DAY` em `day-cycle-001.js`.
- **LAB 0.1.222** — [Sujar e lavar os veículos](LAVAGEM-0.1.222.md). No celular: `?modo=carreira&visita=oficina`.
- **LAB 0.1.221** — [Revisão com mini puzzle na oficina](REVISAO-0.1.221.md). No celular: `?modo=carreira&visita=oficina`.
- **LAB 0.1.220** — [Oficina agrícola e venda de usados](OFICINA-0.1.220.md). No celular: `?modo=carreira&visita=oficina`.
- **LAB 0.1.219** — [Contas da fazenda](CONTAS-0.1.219.md). No celular: Menu → Estoque → Contas da fazenda na Carreira. Balanceamento futuro: valores em `UPKEEP`.
- **LAB 0.1.218** — [Mural de encomendas e preço que varia](MURAL-0.1.218.md). No celular: [abrir na frente do mural](./index.html?modo=carreira&visita=mural). Balanceamento futuro: tamanho, bônus e prazo em `BOARD`; queda e recuperação em `PRICES`.
- **LAB 0.1.217** — [Canola contínua e passagem na lavoura](CANOLA-PASSAGEM-0.1.217.md). No celular: andar pela [canola em flor](./index.html?modo=sandbox&visita=canola).
- **LAB 0.1.216** — [Canola nova](CANOLA-0.1.216.md). No celular: [ver a florada](./index.html?modo=sandbox&visita=canola) e conferir o FPS.
- **LAB 0.1.215** — [Passagem no milharal corrigida](PASSAGEM-MILHO-0.1.215.md). No celular: andar por dentro [do milharal](./index.html?modo=sandbox&visita=milho).
- **LAB 0.1.214** — [Milho novo](MILHO-0.1.214.md). No celular: [ver um milharal](./index.html?modo=sandbox&visita=milho), andar por dentro e conferir o FPS.
- **LAB 0.1.213** — [Veículos não desfazem mais a lavoura no Sandbox](LAVOURA-SANDBOX-0.1.213.md). No celular: passar com um trator em [um campo arado](./index.html?modo=sandbox&visita=arado).
- **LAB 0.1.212** — [Mais de um veículo igual e implementos avulsos](FROTA-0.1.212.md). No celular: comprar dois tratores iguais e um arado avulso, e conferir os preços provisórios.
- **LAB 0.1.211** — [Trigo novo](TRIGO-0.1.211.md). No celular: [ver um campo de trigo](./index.html?visita=fazendeiro), andar por dentro e conferir o FPS.
- **LAB 0.1.210** — [Aspersor dentro do campo](ASPERSOR-0.1.210.md). No celular: colocar um no meio da lavoura e passar com o trator por cima.
- **LAB 0.1.209** — [Cabana refeita por dentro e por fora](CABANA-0.1.209.md). No celular: [ver a cabana](./index.html?modo=carreira&visita=chegada) e conferir o FPS dentro da casa.
- **LAB 0.1.208** — [Caminhão velho da chegada](CAMINHAO-0.1.208.md). No celular: [ver a chegada](./index.html?modo=carreira&visita=chegada) e conferir o FPS.
- **LAB 0.1.207** — [Piso do BRASA e chapéu na Leve](CORRECOES-0.1.207.md). No celular: andar com Gráficos em Leve e olhar a vaga do BRASA.
- **LAB 0.1.206** — [Pesca](PESCA-0.1.206.md). No celular: [pescar no lago](./index.html?visita=pesca) e conferir se dá tempo de puxar e soltar. Balanceamento futuro: preço por quilo.
- **LAB 0.1.205** — [Onça-pintada](ONCA-0.1.205.md). No celular: [abrir perto da onça](./index.html?visita=onca) e conferir as distâncias da ameaça e o FPS.
- **LAB 0.1.204** — [Cervos e coelhos](ANIMAIS-0.1.204.md). No celular: [abrir perto de um bando](./index.html?visita=animais) e conferir distância de fuga e FPS.
- **LAB 0.1.203** — [Comprar o veículo no próprio pátio](PATIO-0.1.203.md). Mexeu nas vagas (`verts-site.js`)? `tests/verts.mjs` confere se todos ainda saem pelo portão.
- **LAB 0.1.202** — [Rastro, bicicleta, nado e Carreira sem moenda](AJUSTES-0.1.202.md). Balanceamento futuro: a moenda e a prensa de construir não aumentam mais o valor do grão.
- **LAB 0.1.201** — [Bicicleta velha](BICICLETA-0.1.201.md). No celular: [andar de bicicleta](./index.html?visita=bicicleta) e procurar a bicicleta ao lado da cabana na Carreira.
- **LAB 0.1.200** — [Fazendeiro nadando](NADAR-0.1.200.md). No celular: [nadar no lago](./index.html?visita=nado) e atravessar um rio na Carreira.
- **LAB 0.1.199** — [Trator grande SET7 refeito no Blender](TRATOR-GRANDE-0.1.199.md). Aguarda opinião do proprietário sobre o visual.
- **LAB 0.1.198** — [Corrida do fazendeiro](CORRIDA-0.1.198.md): trote e corrida novos, mesma velocidade. Conferir no celular.
- **LAB 0.1.197** — [Mapa da fazenda](MAPA-0.1.197.md): aba com minimapa, mapa grande e seta até o destino. Conferir o gesto de puxar no celular.
- **LAB 0.1.196** — [Colheitadeira 15% maior](ESCALA-COLHEITADEIRA-0.1.196.md). No celular: [dirigir a colheitadeira](./index.html?visita=milho). Escala da frota da Carreira concluída.
- **LAB 0.1.195** — [Trator velho e trator pequeno em tamanho perto do real](ESCALA-TRATORES-CARREIRA-0.1.195.md).
- **LAB 0.1.194** — [Trator de esteiras em tamanho perto do real](ESCALA-ESTEIRA-0.1.194.md). No celular: [dirigir o esteira](./index.html?visita=esteira).
- **LAB 0.1.193** — [Looping livre](LOOPING-LIVRE-0.1.193.md). No celular: [passar no looping](./index.html?visita=raptor), só acelerando.
- **LAB 0.1.192** — [Raptor em tamanho perto do real](ESCALA-RAPTOR-0.1.192.md). No celular: [dirigir a Raptor](./index.html?visita=raptor).
- **LAB 0.1.191** — [Serra 250 em tamanho perto do real](ESCALA-MOTO-0.1.191.md). No celular: [pilotar a moto](./index.html?visita=moto).
- **LAB 0.1.190** — [UTV em tamanho perto do real](ESCALA-UTV-0.1.190.md). No celular: [dirigir o UTV](./index.html?visita=utv).
- **LAB 0.1.189** — [BRASA X6 em tamanho perto do real](ESCALA-BRASA-0.1.189.md). No celular: [dirigir o BRASA](./index.html?visita=brasa), engatar e arar.
- **LAB 0.1.188** — [MTZ Q4 em tamanho perto do real](ESCALA-Q4-0.1.188.md), aprovado pelo proprietário e mesclado na `main`. No celular: [dirigir o Q4](./index.html?visita=q4), engatar, arar e conferir se a curva mais aberta agrada.
- **LAB 0.1.187** — [Superfícies do SET7 Boreal](BOREAL-0.1.187.md). Conferir no Android os acabamentos do [painel](./index.html?visita=boreal&camera=cabine) e as [chapas e esteiras](./index.html?visita=boreal) ao girar a câmera.
- **LAB 0.1.185** — [SET7 Boreal](BOREAL-0.1.185.md). [Abrir no Sandbox](./index.html?visita=boreal). Conferir a silhueta, as curvas e o engate no Android.
- **LAB 0.1.184** — [Otimização de renderização](DESEMPENHO-0.1.184.md). Conferir FPS e aquecimento no Android real, com o mesmo preset gráfico, na Carreira, Verts e em rede extensa de esteiras.
- **LAB 0.1.183** — [Enxada no ombro, passos ao virar e rastros](RASTROS-E-PASSOS-0.1.183.md), aprovado pelo proprietário e mesclado na `main`. O relatório traz o levantamento de escala dos veículos; nenhuma escala foi alterada.
- **LAB 0.1.182** — [Implemento solto não trava mais o trator](PESO-IMPLEMENTOS-0.1.182.md), aprovado pelo proprietário e mesclado na `main`. O proprietário ainda decide se mantém a avaria por batida; o teste do trator contra a moto estacionada fica como está até lá.
- **LAB 0.1.181** — [Fazendeiro novo na moto e na abertura](FAZENDEIRO-MOTO-ABERTURA-0.1.181.md) (Etapa 2), aprovado pelo proprietário e mesclado na `main`. No celular: [pilotar a moto](./index.html?visita=moto) nas duas câmeras e [rever a chegada](./index.html?modo=carreira&visita=chegada).
- **LAB 0.1.180** — [Colheita à mão mais rápida](FAZENDEIRO-COLHEITA-0.1.180.md) e [um golpe por célula](FAZENDEIRO-GOLPES-0.1.179.md), sobre o [fazendeiro novo da 0.1.178](FAZENDEIRO-FERRAMENTAS-0.1.178.md) (Etapa 1), aprovado pelo proprietário e mesclado na `main`. [Testar as quatro ferramentas](./index.html?visita=fazendeiro) no celular e avaliar o tempo do trabalho à mão no começo da Carreira.
- **LAB 0.1.177** — [Arrastar o menu](MENU-ARRASTAR-0.1.177.md). No celular, em 1ª pessoa: abrir o Menu e rolar com o dedo sobre os botões.
- **LAB 0.1.176** — [SET7 BRASA X6](BRASA-X6-0.1.176.md), trator 6×6 com neon vermelho à venda na Verts. [Dirigir no Sandbox](./index.html?visita=brasa) e conferir fluidez e legibilidade do neon no celular.
- **LAB 0.1.175** — [Sombra de contato e superfícies piscando](CORRECAO-VISUAL-0.1.175.md). No celular: ligar a sombra de contato, conferir o fazendeiro de cima e passar pela [Verts](./index.html?visita=verts).
- **LAB 0.1.174** — [Menu de gráficos](GRAFICOS-0.1.174.md). No celular: Configurações → Gráficos, ligar "Mostrar FPS" e testar Leve e Média quanto a fluidez e aquecimento.
- **LAB 0.1.173** — [Estradas de chão](ESTRADAS-0.1.173.md). [Abrir a curva](./index.html?visita=estrada) e conferir a fluidez no celular ao caminhar e dirigir. Asfalto e desgaste ficam para outra etapa.
- **LAB 0.1.172** — [Concessionária Verts](VERTS-0.1.172.md). [Abrir o pátio](./index.html?visita=verts) e verificar a fluidez no celular. Conferir caminhada, compra e retirada na Carreira.
- **LAB 0.1.171** — [Colheitadeira velha](COLHEITADEIRA-VELHA-0.1.171.md) do trator velho. Falta testar no celular.
- **LAB 0.1.170** — [Ampliar campo adjacente](AMPLIAR-CAMPO-0.1.170.md). Conferir no celular a prévia de uma extensão em L e a retomada da safra.
- **LAB 0.1.169** — [Início na Carreira em paisagem](INICIO-0.1.169.md). Verificar em celular na aba e pelo ícone instalado.
- **LAB 0.1.168** — [Fazendeiro na moto e na abertura](FAZENDEIRO-MOTO-0.1.168.md). [Testar as câmeras da moto](./index.html?visita=moto) e [rever a chegada](./index.html?modo=carreira&visita=chegada).
- **LAB 0.1.167** — [Textura e relevo do solo em toda a safra](CICLO-DO-SOLO-0.1.167.md). [Avaliar a semeadura e a rega](./index.html?visita=umido) no celular.
- **LAB 0.1.166** — [Solo úmido](SOLO-UMIDO-0.1.166.md). [Testar a transição seco/molhado](./index.html?visita=umido) e avaliar o brilho em celular.
- **LAB 0.1.165** — [Borda do campo arado](SOLO-ARADO-0.1.165.md). [Conferir em primeira pessoa](./index.html?visita=arado) e avaliar o desempenho no celular.
- **LAB 0.1.164** — [Fazendeiro animado](FAZENDEIRO-0.1.164.md) na Carreira e no Sandbox.
- **LAB 0.1.163** — [Trator pequeno SET7 e carretinha](SET7-PEQUENO-0.1.163.md). [Avaliar o conjunto](./index.html?visita=pequeno).
- **LAB 0.1.162** — [SET7 MTZ Q4](MTZ-Q4-0.1.162.md) na Carreira e no Sandbox. [Testar as quatro esteiras e o engate](./index.html?visita=q4).
- **LAB 0.1.161** — [Graneleiro da SET7](GRANELEIRO-0.1.161.md) com mínimo de 96 unidades na Carreira e no Sandbox.
- **LAB 0.1.160** — [Plataforma de milho M8](PLATAFORMA-MILHO-0.1.160.md) da SET7 na Carreira e no Sandbox. [Testar com milho maduro](./index.html?visita=milho).
- **LAB 0.1.159** traz a [plantadora velha de duas linhas](PLANTADORA-VELHA-0.1.159.md) do trator velho: o dosador emperra e deixa falhas.
- **LAB 0.1.158** refina o MAMMOTH no Sandbox: caçamba de 10.000 parcelas, tampa articulada e acabamento com chanfros.
- **LAB 0.1.157** — [Plataforma removível da SET7](PLATAFORMA-CEREAIS-0.1.157.md) para trigo e canola na Carreira e no Sandbox.
- **LAB 0.1.155** acrescenta o MAMMOTH H-797 ao Sandbox, com coleta de solo deslocado e caçamba basculante.
- **LAB 0.1.154** integra o [mercado e a estrada](MERCADO-0.1.154.md) na Carreira e no Sandbox.
- **LAB 0.1.153** traz o [arado velho de três discos](ARADO-VELHO-0.1.153.md) do trator velho: faixa estreita e falhas quando o quadro pula.
- **LAB 0.1.152** corrige faixas de terra residuais em escavações, com reavaliação de solo que ficou protegido por obstáculos temporários.
- **LAB 0.1.151** acrescenta o [GOLIATH R-01](GOLIATH-0.1.151.md), roda de caçambas com transporte e descarte reais, exclusivamente no Sandbox.
- **LAB 0.1.150** cria o [botão de partida em todos os veículos](TRATOR-VELHO-MOTOR-0.1.150.md) e dá ao trator velho motor que falha, morre sozinho e perde força na subida. Testado com sucesso num celular.
- **LAB 0.1.149** retira a prototipagem TITAN X-9000 da LAB 0.1.148, conforme avaliação do jogador; mantém todas as demais funcionalidades.
- **LAB 0.1.147** põe o [trator velho ao lado da cabana](TRATOR-VELHO-CABANA-0.1.147.md) na Carreira: anda, treme, solta fumaça, acende faróis. Testado com sucesso num celular. Ainda sem implementos.
- **LAB 0.1.146** acrescenta o Núcleo do Éter fictício no Sandbox e corrige o braço direito do JFB após o pouso.
- **LAB 0.1.145** acrescenta o núcleo JFB-01 fictício, onda e cratera no Sandbox, em branch experimental.
- **LAB 0.1.144** integra as melhorias do MECA exclusivamente no Sandbox à main com aspersor na Carreira.
- **LAB 0.1.143** inclui reset do MECA, transferido para o acesso da Verts na 0.1.172, com caminho de marcha livre e armazenamento do novo local.
- **LAB 0.1.142** corrige a imobilidade do MECA e o avanço do superpulo ao sair de sobreposição, no protótipo do V-01.
- **LAB 0.1.141** acrescenta o Vórtice V-01 fictício, exclusivo do Sandbox, no protótipo aprovado.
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
Aguardar o teste da plantadora e da colheitadeira velhas no celular. Depois, conforme pedido: o lugar do trator velho no tutorial.

## Pedidos do proprietário em 31/12/2026
- **Raptor:** tamanho aprovado; falta refinamento visual, está quadrada demais. O proprietário vai refazer o modelo no Blender. Não refinar por código antes disso.

## Trator velho — decisões do proprietário
- Não puxa os implementos do FABSE7. Tem implementos próprios, velhos e enferrujados, que trabalham pior que os novos. Arado velho feito na 0.1.153 e plantadora velha na 0.1.159; colheitadeira velha na 0.1.171.
- No tutorial vem depois do trabalho manual: o jogador planta e colhe à mão e depois desbloqueia o trator.
- Ideia a desenvolver: o trator fica numa garagem arruinada pelo tempo, como a cabana; uma cena mostra alguém que consegue consertá-lo. Exige um sistema de cenas. Não implementar sem pedido.
- O trator pequeno da loja continua à venda pelo mesmo preço, como evolução do trator velho.
- Progressão mais lenta: o jogador deve passar um tempo com o trator velho antes de comprar o trator pequeno. Depende dos implementos velhos e do tutorial; rever o balanceamento junto.
- Fraco: 30% mais lento, mais fraco na subida, morre sozinho e precisa de nova partida (feito na 0.1.150). A posição ao lado da cabana é provisória, para teste.

Fazer um implemento por vez, conforme autorização. O próximo implemento depende de pedido do proprietário. Preservar o kit dos outros tratores e o tutorial do pequeno. Outros implementos dependem de autorização.

## Ideia futura (não implementar sem pedido)
- Começar a Carreira com um trator velho e lento, para o jogador querer evoluir até tratores melhores. A relação de tempo entre enxada e trator pequeno deve ser revista junto; por enquanto fica como está. O trator velho já está na cabana (0.1.147); falta definir o papel dele no tutorial.

## Problemas em aberto
- **Depende de Android real:** precisão dos analógicos e do engate automático (tolerância de 0,12 célula), fluidez perto da cabana e durante a escavação.

## Roadmap proposto pelo proprietário
01 estabilização · 02 logística integrada · 03 economia e contratos · 04 propriedade rural · 05 profundidade agrícola · 06 agroindústria · 07 imersão e interface · 08 tecnologia SET7 · 09 Carreira definitiva. Não autoriza executar fases posteriores; aprimorar o que existe, sem duplicar.
