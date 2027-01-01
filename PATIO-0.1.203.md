# LAB 0.1.203 — Comprar o veículo no próprio pátio

Testar: [Carreira](./index.html), na Concessionária Verts.

## Como funciona
1. Chegue a pé perto de um veículo do pátio. Aparece um cartão com nome, preço e saldo.
2. Toque em **Comprar** ou em **Agora não**. Se ainda não der para comprar, o cartão diz o que falta.
3. Comprado, **é aquele mesmo veículo**: ele fica na vaga, com a mesma posição.
4. Toque em **Entrar**, saia pelo portão e leve para a fazenda. A vaga fica vazia.

Vale para os 12 veículos do pátio, incluindo a colheitadeira, que antes aparecia na beira do campo. Comprar pelo balcão ou pelo catálogo dá no mesmo: o veículo fica na própria vaga. O avião não fica no pátio e continua sendo entregue na pista.

## O que precisei mudar no pátio
- **Arrumação das vagas:** na antiga, alguns veículos não tinham espaço para sair. O UTV e o BRASA X6 ficavam presos. Agora todos saem de frente, mesmo com os outros expostos.
- **Trator pequeno:** fica na vaga amarela ao lado do portão, com a carretinha engatada. É o primeiro que se vê ao entrar.
- **Implementos à venda:** foram para a frente da oficina, fora do caminho.
- **Piso:** foi rebaixado até a altura das rodas. Antes os pneus afundavam no piso do pátio, como a bicicleta na estrada.
- **Implementos comprados com o trator:** esperam do lado de fora do portão, para não fechar a saída.
- **Raptor:** não ganha mais uma área própria ao lado da concessionária.

## O que não muda
- Preços, e a regra de comprar o trator pequeno primeiro.
- Saves: veículos já comprados ficam onde estavam, e a vaga deles aparece vazia. Se o trator pequeno ou o caminhão estiver parado onde hoje há outra máquina exposta, ele vai para a própria vaga.
- Sandbox: a exposição tem a arrumação nova, sem venda.

## Testes
- 561 testes de regras: todos passaram. Dois são novos: a vaga vendida deixa de ser obstáculo, e todo veículo sai pelo portão de frente com os outros expostos.
- Entradas Carreira, Sandbox, trator pequeno, fazendeiro (2), rastros, estradas, Q4, Boreal e BRASA: passaram.
- Navegador: os 12 veículos comprados pelo cartão, na posição exata da exposição, e reabertos no mesmo lugar. Os 12 dirigidos da vaga até fora do portão. Sem erros.
- Cartão conferido em tamanho de celular, deitado e em pé.
- Falta celular real.
