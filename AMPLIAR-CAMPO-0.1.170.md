# LAB 0.1.170 — Ampliar um campo em uso

Em **Demarcar campo**, selecione apenas terreno livre. Uma célula compartilhando uma lateral já basta para o jogo oferecer **Ampliar**. Confira o número e a mudança de área antes de confirmar. Um toque apenas pelo canto ou uma faixa separada continua criando um campo independente. Sobreposições e terrenos sem autorização continuam bloqueados.

Se a faixa ligar dois campos, o selecionado tem preferência. Caso ele não toque a faixa, vence o campo com mais lados em contato e depois o menor número. Os demais ficam intactos. Campos já separados em saves anteriores continuam separados.

## Cultivo e saves

A faixa começa em solo cru. Se o plantio estiver incompleto, are a faixa e termine de semear. Se a safra já estiver crescendo ou madura, colha primeiro. A extensão mantém a posição das plantas, o tempo da safra, o estoque, o tanque, a rega e a adubação. As propriedades opcionais `expanded` e `seasonArea` identificam o contorno ampliado e o tamanho da safra em curso. O ponto na cobertura representa uma célula externa. A leitura dos campos antigos continua disponível.

## Implementação

- `agriculture-001.js`, `crop-stages-001.js` e `campaign-001.js` tratam da demarcação, crescimento e insumos.
- `agro.js`, `agriculture-visual-001.js`, `campaign-lands-001.js`, `farm-helpers-001.js` e `irrigation-map-001.js` atualizam a prévia, a posição dos elementos, os lotes, os percursos e a umidade.
- `index.html`, `agro.webmanifest`, `agro-logistics-001.js`, `agro-logistics-visual-001.js`, `compact-tractor-001.js`, `combine-drive-001.js` e `combine-unload-001.js` atualizam versão e referências.
- Documentação em `README.md` e `PROXIMA-TAREFA.md`. Testes em `tests/field-extension.mjs`, `tools/test-career-entry.mjs` e `tools/test-sandbox-entry.mjs`.

## Validação

Os testes incluem demarcação pelos dois cantos na Carreira, expansão para os quatro lados, recarga, safra parcial, estoque, umidade no Sandbox e coordenadas da malha em L. A interface foi simulada. Aparência e desempenho no celular ainda precisam de avaliação no aparelho.
