# Trator velho da cabana — modelo

Primeiro veículo da Carreira: o trator que o antigo fazendeiro usava na região. Fraco, enferrujado e funcional. Nesta etapa só o modelo ficou pronto. **O jogo não mudou**: o trator ainda não aparece na cabana.

## Como ver
Abra `trator-velho.html`, no mesmo endereço do jogo. A página fica no ar depois da mesclagem na `main`. Arraste para girar a câmera. Os botões testam:

| Botão | O que mostra |
|---|---|
| Motor | Liga e desliga. A partida tosse, solta fumaça preta e treme forte |
| Faróis | Desligados → faróis → faróis e luz de trabalho traseira |
| Baixar engate | Os braços inferiores, o terceiro ponto e os cilindros descem e sobem |
| Engatar arado | Prende o arado do FABSE7 no engate e fecha as travas |
| Andar | Anda em círculo: rodas giram, a direção vira e a fumaça escurece com o esforço |
| Pisca-alerta, Noite | Lanternas âmbar e cena noturna para ver os faróis |
| Frente, Lado, Trás, Topo | As mesmas vistas da imagem de referência |

## O modelo
- **Corpo:** capô comprido com nariz arredondado, grade e venezianas laterais, motor exposto embaixo (cárter, alternador, motor de partida, filtro e fios vermelhos), pesos de frente, para-choque de cano, painel com dois relógios, assento de concha, paralamas de topo reto e arco com teto de chapa.
- **Rodas:** traseiras grandes com garras em V; dianteiras estreitas com frisos e calota. As dianteiras esterçam e o eixo da frente oscila.
- **Ferrugem:** textura própria, gerada no jogo, sem arquivo de imagem. Tinta amarela desbotada com manchas, escorridos e lascas, mais um relevo leve. As peças de ferro e os pneus ficam encardidos.
- **Engate:** braços inferiores, terceiro ponto, cilindros com haste cromada, travas e pino de reboque. Ficam no mesmo ponto do FABSE7, então o arado, a semeadeira e a adubadora atuais servem sem ajuste. Um teste compara as duas posições.
- **Faróis halógenos:** dois faróis redondos com luz amarelada, brilho no vidro e facho no chão. A luz oscila um pouco com a rotação e cai na falha do motor. Há também luzes de trabalho, lanternas, luz de freio, de ré e pisca-alerta.

## Animação do motor
- **Marcha lenta:** o corpo treme o tempo todo. O teto de chapa e o escapamento, soltos, balançam atrasados.
- **Falhas:** a cada 2,5 a 7,5 segundos o motor engasga, dá um tranco e solta uma baforada preta.
- **Fumaça:** sai pelo escapamento e levanta a tampa basculante. É cinza na lenta e preta com carga. As baforadas ficam no ar, para trás, quando o trator anda.
- **Desligar:** tudo para em poucos segundos.

## Números
- 29 malhas, cerca de 12.700 triângulos e 3 materiais, fora as lâmpadas.
- Fumaça: no máximo 26 baforadas, que podem ser desligadas no modo de desempenho com `{smoke:false}`.

## Arquivos
- `old-tractor-model-001.js`: o modelo (`createOldTractor`). Tem a mesma interface do trator médio FABSE7: `render`, `socket`, `lift`, `setAttached`, `eye`, `towPoint`, `dispose`. Acrescenta `engine` e `throttle` ao `render`.
- `trator-velho.html`: a vitrine.
- `tests/old-tractor.mjs`: 5 testes.

## Testes
- 409 testes de regras, incluindo os 5 novos, e os três roteiros completos (Carreira, Sandbox e terraplanagem) passaram.
- A vitrine abriu sem erros no navegador simulado, em tela de celular.
- O navegador simulado não prova aparência nem fluidez em aparelho real. Falta abrir num Android.

## Limitações
- Ainda não está no jogo.
- O motor não tem som. Sons dependem de autorização.
- O arado da vitrine é o verde do FABSE7. Ainda não há implementos velhos próprios.
