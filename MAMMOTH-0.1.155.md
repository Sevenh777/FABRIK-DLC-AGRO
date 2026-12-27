# FABRIK Agro — SET7 MAMMOTH H-797

Versão: LAB 0.1.155. Base: e51d65e (LAB 0.1.154). Branch: `experimental/mining-hauler`.

## Uso
Sandbox → Menu → Veículos → Obras e máquinas pesadas → SET7 MAMMOTH H-797.
1. Ligar o motor. Coletar terra habilita o coletor; aproxime o bocal de um monte de solo deslocado por uma máquina (por exemplo a GOLIATH).
2. A caçamba recebe as porções removidas (capacidade 3.600). O caminhão pode se deslocar normalmente, inclusive após reabrir o save.
3. Pare em local livre. Despejar levanta a caçamba pelo eixo traseiro e deposita o material verdadeiro atrás; a caçamba volta automaticamente ao ficar vazia. Saída bloqueada retém o material. A marcha fica bloqueada durante a basculagem.
4. E / T no teclado alternam coleta e basculamento. No celular, use os dois botões centrais e os controles de direção já existentes.

## Modelo e física
- Inspirado no caminhão minerador 797B da referência, com marca SET7: seis pneus (duplos atrás), rodas e direção animadas, chassi robusto, escadaria, cabine deslocada, plataforma, guarda-corpos, radiador, proteções, caçamba aberta com reforços e pistões articulados. Dimensões aproximadas: 12 × 6,9 × 6,4 células. O coletor frontal e o duto são fictícios.
- Monte interno cresce junto da carga. Coletor, fluxo de partículas no bocal/saída e descarga visual animados. A estrutura basculante gira no pivô traseiro.
- Aproximadamente 9,3 mil triângulos no modelo verificado; geometrias estáticas agrupadas por material, tread instanciado. Som não adicionado.
- A coleta remove apenas parcelas soltas ou elevações de solo fino acima da camada original, com retirada inteira de cada parcela; não perfura terreno intacto. A descarga usa o mesmo sistema granular/hidrológico da GOLIATH. Não cria ou apaga terra. Pequenos resíduos de uma fração de parcela podem permanecer no chão. Colisão de corpo e apoio sobre terreno/obstáculos usam as aproximações já existentes no Agro.
- Somente Sandbox; save guarda carga e pose. Sem garagens convencionais para esse porte.

## Validação
- Suíte completa: 443/443 testes aprovados (88,19 s). As três entradas e a prova de campo do trator passaram após rever a posição inicial do novo caminhão.
- Testes novos: coleta de solo já deslocado, ausência de corte em solo intacto, conservação, bloqueio de saída, recarga, volume, dimensões, pivô da caçamba, rodas e colisão.
- Entrada real do código do Sandbox, com DOM e WebGL simulados: spawn distante da cabana, partida, depósito de 477 parcelas no chão, coleta de 283, ré de 3,94 células, save/reabertura e descarga de toda a carga. Não houve teste em Android físico.
- A imagem de apresentação é renderização do modelo procedural Three.js exportado ao Blender, não captura ao vivo de uma partida.
