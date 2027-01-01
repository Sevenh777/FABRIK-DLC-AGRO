# LAB 0.1.200 — Fazendeiro nadando

Testar: [na beira do lago](./index.html?visita=nado), é só andar para a frente. Vale também na [Carreira](./index.html) e no [Sandbox](./index.html?modo=sandbox), em qualquer rio ou lago.

## Como funciona
- **Margem:** ele entra andando, desce o leito e fica com água até a cintura, cada vez mais devagar.
- **Fundo:** nada crawl de cabeça erguida, por causa do chapéu. Parado, boia em pé.
- **Saída:** ao chegar no raso ele se levanta e sai andando, por qualquer margem.
- **Pulo:** dá para pular da margem para dentro da água. Nadando, o botão Pular some.
- **Ferramenta:** é guardada ao entrar na água. Volta a funcionar em terra.
- **Câmera:** abaixa junto, em 1ª e 3ª pessoa, e não entra embaixo da água.
- **Efeito:** anéis e gotas nas braçadas e nos passos. Sem som. Não há pegadas na água.

| Velocidade | Células por segundo |
|---|---:|
| Em terra (não mudou) | 3,10 |
| Água na cintura | 2,10 |
| Nadando | 1,75 |

## Por que assim
- Antes, na Carreira, o rio era uma parede; no Sandbox ele parava na parte funda e andava sobre a rasa. Agora o rio é mais lento que a ponte, e a ponte continua valendo a pena.
- Não há fôlego nem afogamento. Ninguém fica preso: toda margem dá saída.
- Córrego estreito se atravessa andando, para ele não deitar em um fio de água.

## O que não muda
- Veículos, vagas, entregas e saída de veículos continuam só em terra firme.
- Saves, preços, cultivo e velocidade em terra. Quem salvar dentro do rio reabre no mesmo ponto.
- Com o modelo antigo de reserva não há braçadas: ele atravessa em pé, com água no peito.

## Arquivos
`fazendeiro-nado-001.js`: regras, animações e respingos. `environment-agro.js` passou a informar a altura do leito que já desenhava; o desenho do rio é o mesmo.

## Testes
- 552 testes de regras: todos passaram, 6 deles novos (fundo e raso, velocidades, posição do corpo no nado e boiando, respingos, veículos só em terra).
- Entradas Carreira, Sandbox, trator pequeno, fazendeiro (2), rastros e estradas: passaram.
- Navegador, tela de celular simulada: atravessar o rio na Carreira e o lago no Sandbox, pular na água, 1ª e 3ª pessoa, reabrir dentro do rio e as 22 células de ponte sem água nos pés. Sem erros.
- A altura do leito usada pelos pés é igual à da malha desenhada.
- Falta celular real.
