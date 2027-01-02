# Um amanhecer na cabana — LAB 0.1.233

Base: LAB 0.1.232 (`1ed3292`). Vale só na Carreira. Este documento não conta o que acontece.

## O que mudou
- Uma cena nova, única, em frente à cabana, antes do sol nascer. Só existe para quem já passou pelas noites na mata, abriu a caixa e acendeu todas as lanternas.
- Quem dorme acorda às 5:00, virado para a porta. Quem já estiver de pé por perto também pode ver.
- A cena espera o sol e o olhar do jogador. Se ele não olhar, voltar a dormir ou for embora antes, fica para outra madrugada. O jogador é acordado no máximo três vezes.
- A câmera acompanha de leve. Andar ou arrastar a tela devolve o controle.
- Ficam duas marcas permanentes no mapa. Depois disso, as noites ficam calmas.
- Sem texto, aviso, marcador, som ou prêmio.

## Arquivos
- `dawn-visit-001.js`: regras puras (quando, estados, caminho, save).
- `dawn-visit-view-001.js`: esqueleto e gestos, passagem da luz e as marcas que ficam. Nenhuma luz nova na cena.
- `modelos/morador.js`: modelo feito no Blender, 4.721 triângulos, 19 ossos; o chapéu tem osso próprio.
- `agro.js`: `stirDawn`, `updateDawn`, `dawnHat`, `dawnPath`; `turnToScene` passou a servir às duas cenas.

## Saves
- Campo novo e opcional `dawn: {done, tries, last}`. Save antigo abre igual; valor estragado vira "ainda não aconteceu".
- Acordar de madrugada não conta uma noite a mais. Dinheiro, preços, cultivo e velocidade não mudam.
- Ao acordar na cena, o tempo abre. Enquanto ela dura, a previsão fica parada.

## Ver sem jogar tudo
`?modo=carreira&visita=amanhecer`, com save separado da carreira.

## Testes
- Regras: 731 testes, nenhuma falha; 11 novos em `tests/amanhecer.mjs`.
- As 10 entradas do jogo passaram.
- No navegador, deitado e em pé: cena inteira de dentro e de fora da cabana, recarga depois dela, save antigo, save estragado, falta de uma lanterna, voltar a dormir e já estar acordado.

## Limites
- Não testado em celular real.
- Se algo estiver estacionado bem em frente à porta, a cena espera outra madrugada.
