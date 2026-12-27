# LAB 0.1.161 — Graneleiro da colheitadeira SET7

A capacidade é o maior valor entre 96 e o dobro da terça parte da área arredondada para cima. A fórmula vale para a M8 e a plataforma de cereais na Carreira, no Sandbox e com ajudantes. O campo de 8 × 8 passa de 24 para 96 unidades. Um campo de 16 × 16 passa de 86 para 172.

A capacidade é calculada em `agriculture-001.js`. A carga salva continua em unidades e o nível visual usa a proporção com o novo limite. Uma carga antiga de 24 fica em 24, agora ocupando um quarto do graneleiro no milharal de teste. A doca aceita a carga completa. A carretinha conserva seu limite de 24 e o excedente fica na SET7.

As referências de cache foram atualizadas em `agro.js`, `agro-logistics-visual-001.js`, `combine-unload-001.js`, `combine-drive-001.js` e `farm-helpers-001.js`. A versão foi atualizada na página, no manifesto e nos testes de entrada.

Os testes em `tests/combine.mjs`, `tests/grain-header.mjs` e `tests/compact-haul.mjs` verificam a colheita de cada cultura, o limite, a retomada após descarga, a transferência parcial e a persistência do saldo. Os 459 testes passaram com tela simulada. Sem teste em Android físico.
