# Sujar e lavar os veículos — LAB 0.1.222

Base: LAB 0.1.221 (`c7dc452`). Vale só na Carreira.

## O que mudou

- **Sujeira:** todo veículo terrestre pega barro ao rodar. Lavoura suja mais, depois mato, depois estrada de terra; chuva e poça de lama aceleram. O barro aparece na lataria, mais forte embaixo.
- **Posto de lavagem:** construído ao lado da oficina, modelado no Blender pela imagem de referência. Tem telhado de chapa enferrujada, parede de concreto, chaves e mangueira penduradas, tanque de água, pallet, extintor, galão, baldes, tambor, rodo, grelhas no piso, placa LAVAGEM, caixote e cercas.
- **Lavagem em primeira pessoa:** o jogador anda em volta do veículo com a lavadora de alta pressão na mão. Só fica limpo onde a água bate.
- **Jato:** fios de água que abrem em leque, névoa, gotas com a cor do barro, lataria molhada com água escorrendo e poça no piso.
- **Preço:** 1% do preço de loja, no mínimo R$ 10. UTV: R$ 25. BRASA X6: R$ 125.
- **Vantagem de lavar:** veículo limpo é vendido por 65% do preço de loja, em vez de 60%, e a revisão dura 4 contas, em vez de 3.
- **Ficha por máquina na oficina:** mostra limpeza, revisão e as opções Lavar, Revisar e Vender ou Desmontar.

## Como jogar

1. Estacione no pátio da oficina, desça e toque em **Oficina**.
2. Escolha a máquina e toque em **Lavar**.
3. Ande com o analógico. Segure o dedo no resto da tela para soltar a água e arraste para mirar.
4. No fim, o barro que falta brilha. Ao terminar, toque em **Voltar à oficina**.

No teclado: WASD anda, setas miram, E ou Espaço solta a água, Esc sai.

Sair no meio não perde o dinheiro: dá para continuar de graça, desde que o veículo não saia rodando.

Teste rápido, sem mexer na sua partida: `?modo=carreira&visita=oficina`.

## Decisões

- Sujeira não tira força, velocidade nem valor. Jogador sem dinheiro nunca trava.
- A lavagem custa sempre menos do que o aumento no preço de venda.
- Durante a lavagem, o veículo aparece na laje de ré para a parede. Ao sair, tudo volta para onde estava.
- Avião e implementos não sujam. No Sandbox não há sujeira, porque não há oficina.

## Saves

Dois campos novos e opcionais: `grime` (sujeira de cada unidade) e `washPaid` (lavagem paga e não terminada). Saves antigos abrem normalmente, com tudo limpo.

## Testes

- Regras: 666 testes, nenhuma falha. Cinco novos em `tests/lavagem.mjs`.
- Entradas: as 10 passaram, com verificação nova na Carreira.
- Navegador: todos os modelos da Carreira foram lavados por inteiro, com o jogador dando a volta neles. Também foram conferidos unidade repetida, celular em pé e deitado, teclado, sair no meio e continuar, falta de dinheiro, sujar andando, reabrir o save e dois saves antigos.

## Limitações

- Não foi medido o desempenho nem testado o toque em celular real.
- A lavagem não tem som.
- O ritmo da sujeira e os preços são uma primeira versão, para balancear depois.
