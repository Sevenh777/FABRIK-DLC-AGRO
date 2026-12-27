# LAB 0.1.148 — Megaescavadeira SET7 TITAN X-9000

**Escopo:** FABRIK-DLC-AGRO, exclusivamente Sandbox. A Carreira e as outras máquinas permanecem com as suas regras.

## Máquina e operação
- Equipamento adicional (ID permanente `megaExcavator`), não substitui a SET7 convencional. Modelo procedural laranja queimado, grafite e aço; cabine alta envidraçada, escadaria com guarda-corpos, plataformas, grelhas, placas SET7/X9000, cilindros hidráulicos, mangueiras, reforços e esteiras com sapatas instanciadas.
- Escala de 3,6× em relação à escavadeira usual; aproximadamente 8,3 × 16,9 células no chão com a lança em posição de trabalho, cabine a mais de 7,9 células e altura de cerca de 9,7 células. A concha é 28% mais larga e 35% mais alta/profunda além da escala da máquina.
- Menu → Veículos → Obras e máquinas pesadas → Megaescavadeira SET7 TITAN X-9000. Também em Terraplanagem. Dois analógicos controlam giro/braço e lança/concha; duas alavancas controlam as esteiras. Câmera de primeira e terceira pessoa e botão de faróis de trabalho.
- Movimento mais lento e gradual que a escavadeira comum. Cinemática e pistões vinculados a articulações físicas existentes; a escala também afeta pivôs, pegada das esteiras e sensores. A concha usa cinemática de ataque frontal específica da TITAN: dentes e boca para fora, cilindros duplos articulados e limite de colisão calculado para a geometria ampliada. As escadas têm acesso inferior fixo entre as esteiras e seção superior giratória acima do envelope das sapatas.
- Área ampliada verificada para trânsito, saída a pé, colisões, bloqueios, apoio em troncos e recuperação. O nascimento busca uma área desobstruída, sem apagar estruturas, jazidas ou culturas. Não cabe nas vagas atuais da garagem.

## Terraplanagem
- 864 parcelas independentes (12× a capacidade da escavadeira convencional), varredura larga da borda real da concha, orçamento de corte por contato até ~650 parcelas/s em carga máxima, sem cavar sob as esteiras. O motor não inventa terra: a superfície sofre alterações finas, a concha guarda uma carga própria e devolve o material por gravidade.
- A carga, a posição, a articulação e a opção de luz são persistentes no save Sandbox. Saves anteriores mantêm suas máquinas/cargas e recebem a nova se houver uma vaga segura. Não há inclusão na Carreira.
- Reaproveita o terreno granular existente, com lote de corte e atualização limitada por quadro. A carga colossal não executa colisão quadrática entre parcelas; é uma aproximação do comportamento granular, não física individual de cada grão real, e a luz dinâmica é uma única fonte sem sombra quando pilotada.

## Arquivos
`mega-excavator-001.js`, `excavator-001.js`, `excavator-model-001.js`, `granular-earth-001.js`, `heavy-ground-001.js`, `sandbox-machine-ground-001.js`, `vehicle-exit-001.js`, `sandbox-fleet-001.js`, `set7-identity-001.js`, integração e interface em `agro.js`, `agro.css`, `index.html`, manifesto, documentação e testes.

## Validação
Testes de geometria (escala, transformação dos dentes e articulações), esteiras diferenciais, pegada, entrada/saída, corte e depósito, conservação de volume, save, iluminação e isolamento da Carreira. A prévia visual foi renderizada a partir da geometria Three.js em Blender, não uma captura do jogo. A suíte utiliza câmera e DOM simulados; desempenho, controles e temperatura ainda precisam de validação em aparelho Android real.

Métricas estáticas do modelo (não FPS): 59 malhas renderizáveis, aproximadamente 13.656 triângulos incluindo instâncias; escavadeira comum: 42 e 8.808. A prévia do modelo mostrou o corpo de porte muito maior em relação à máquina antiga. Corte inicial em solo de teste, com a concha frontal em contato efetivo, retirou 100 parcelas numa ação; o teste também encheu e descarregou as 864 parcelas, comprovando conservação total.

**Correção antes de publicar:** criada concha de ataque frontal e escadaria em duas partes, sem cruzar esteiras mesmo durante o giro integral da cabine. O teste geométrico verifica 73 ângulos de giro e o alinhamento dos dentes com o ponto real de escavação; o teste de carga valida corte, 864 parcelas, despejo e conservação. Android físico ainda não testado.

**Resultado final após correção:** 431/431 testes aprovados (incluindo giro completo da escada), sem falhas. Em uma partida Sandbox nova, o botão Posicionar concha levou os dentes da TITAN ao solo; Recolher retirou 100 parcelas reais e alterou o terreno, sem usar a carga da escavadeira convencional. Teste em DOM/WebGL simulado; não mede FPS nem temperatura em Android.
