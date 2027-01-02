# Menu inicial e braço da pescaria — LAB 0.1.224

## Menu inicial
- Ao abrir o jogo aparece a placa **FABRIK Agro** com três tábuas: **Jogar**, **Opções** e **Sair**. As placas foram modeladas no Blender.
- Ao fundo fica a cabana de verdade, na hora em que a partida parou: de noite o menu é de noite, com a janela acesa. No Sandbox, o fundo é a fazenda do Sandbox.
- **Jogar** mostra Carreira e Sandbox, dizendo em cada um se continua de onde parou ou se começa uma partida nova.
- **Opções** abre as Configurações que já existiam: gráficos, desempenho e começar do zero.
- **Sair** tenta fechar o jogo. Muitos navegadores não deixam uma página se fechar; nesse caso aparece “Sua partida está salva. Já pode fechar o jogo.”
- Dentro do jogo, o menu ganhou o botão **Menu inicial**, que salva antes de voltar.
- Com o menu aberto o jogo fica parado: relógio, plantação, contas e filme de chegada só andam depois de Jogar.
- Links de teste (`?visita=`), sala em grupo, troca de modo e “Começar do zero” abrem direto, sem passar pelo menu.

## Braço da pescaria
| Momento | Antes | Agora |
|---|---:|---:|
| Esperando o peixe | 12 cm dentro do corpo | 0 |
| Arremessando | até 19 cm | 0 |
| Puxando o peixe | até 21 cm | até 1 cm |
| Mostrando o peixe | até 19 cm | até 1 cm |

- Os cotovelos agora abrem para fora, as mãos trabalham à frente da barriga e o cabo da vara passa ao lado do quadril.
- A mão esquerda dá a volta por fora ao soltar e pegar a manivela.
- O antebraço esquerdo esticava até 33% para alcançar a manivela; agora, no máximo 9%.
- Tempos, regras e valores da pesca não mudaram.

## Testes
- 682 testes de regras e as 10 entradas do jogo, sem falhas.
- No navegador, em tamanho de celular, deitado e em pé: Jogar, Opções, Sair, Voltar, troca de modo, volta ao menu, recarregar a página, teclado, partida nova e partida antiga.
- Dois testes do menu foram atualizados porque descreviam a lista de botões sem o “Menu inicial”.

## Limites
- Não testado em celular real.
- As janelas de Opções ainda têm o visual antigo.
- Saves, preços e regras de cultivo não mudaram.
