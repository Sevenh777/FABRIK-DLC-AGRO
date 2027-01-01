# LAB 0.1.202 — Rastro, bicicleta, nado e Carreira sem moenda

Testar: [Carreira](./index.html) · [bicicleta](./index.html?visita=bicicleta) · [nado](./index.html?visita=nado)

## O que mudou
- **Rastro no campo:** não some mais quando a câmera gira. A terra lavrada e o rastro tinham a mesma prioridade de desenho, e o ângulo decidia quem ficava por cima. Agora o rastro vem sempre depois. Ele também aparece nos trechos de lama.
- **Bicicleta na estrada:** os pneus apoiam na estrada, na lama e na terra lavrada como elas são desenhadas. Antes usavam o terreno por baixo e ficavam enterrados.
- **Nado:** braçada refeita. A palma empurra a água para trás, o cotovelo fica alto, e a mão volta pendurada por cima da água. Antes o antebraço girava como um cata-vento e nada definia para onde a palma apontava. Boiando, as palmas ficam para baixo.
- **Placas de texto:** as placas flutuantes saíram dos dois modos. Uma delas tomava a tela quando a câmera passava perto. Os nomes continuam no mapa.
- **Moenda manual:** saiu da Carreira, junto com a prensa.

## Como fica a venda sem a moenda
- O Mercado Agrícola compra o grão direto do saco: trigo, milho e canola.
- **O valor é o mesmo** que antes se recebia pelo produto moído: trigo R$ 8, milho R$ 13, canola R$ 11. A primeira safra continua rendendo R$ 192.
- O tutorial passa de 6 para 5 etapas: arar, semear, esperar, colher e vender.
- Encomenda, missões e pedidos aceitam o grão. O que sobrar continua no saco.
- Saiu a venda de grão pela metade do preço, que ficou sem sentido.
- O caminhão carrega em um palete com sacos ao lado do campo, no lugar da antiga moenda, ou no depósito. O palete só aparece para quem tem o caminhão.

Consequência: a moenda e a prensa automáticas, de construir, ainda funcionam, mas não aumentam mais o valor do grão. Isso fica para a etapa de balanceamento.

## O que não muda
- Saves, cultivo e velocidade a pé. Farinha, fubá e óleo já guardados continuam valendo e podem ser vendidos.
- O Sandbox mantém a moenda de lá.

## Testes
- 559 testes de regras: todos passaram, 2 deles novos (ordem do rastro, palma e cotovelo no nado). Os da Carreira foram refeitos para a venda do grão.
- Entradas Carreira, Sandbox, trator pequeno, fazendeiro (2), rastros e estradas: passaram.
- Navegador: carregar 32 de trigo no caminhão, vender no balcão, bicicleta na estrada e o lugar da antiga moenda. Sem erros.
- Câmera girando em 32 posições sobre o rastro: antes ele sumia quase todo em várias; agora aparece em todas.
- Folga do pneu da bicicleta em pontos da estrada: até 2 cm em tamanho real, sem afundar.
- Falta celular real.
