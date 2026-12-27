# LAB 0.1.151 — SET7 GOLIATH R-01

Protótipo **exclusivo do Sandbox**, inspirado na segunda referência, uma escavadeira de roda de caçambas de mineração. Não é a TITAN, que continua retirada. A Carreira não ganha veículo, loja nem alteração de economia.

## Operação
- Menu → Veículos → Obras e máquinas pesadas → SET7 GOLIATH R-01 (ou Terraplanagem).
- Antes de operar, toque em **Ligar** (ou R no teclado) conforme o sistema de partida da main. Com o motor desligado a roda e a direção não respondem.
- Analógico esquerdo: frente, ré e direção diferencial das quatro unidades de esteiras.
- Analógico direito: esquerda/direita gira a torre/lança; cima levanta e baixo desce.
- Botão central **Ligar roda / Parar roda**: aciona a escavação independente da marcha. O material remanescente continua a sair depois de parar a roda.
- Câmeras em primeira pessoa na cabine elevada e terceira pessoa com enquadramento do conjunto. Teclado: WASD/setas, I/K para subir/descer, J/L para giro, E para roda.
- Máquina de grande escala, estrutura treliçada, cabos que acompanham a lança, cabine, passarelas com guarda-corpos e acesso separado das esteiras, roda com catorze caçambas abertas, esteiras de transporte animadas, calha de transferência e lança traseira de descarte.

## Física e conservação
A geometria de contato usa a largura e o raio da roda, somente onde o envelope físico toca o terreno. A máquina não copia nem cria terra: cada corte retira parcelas do mesmo terreno granular do Agro e as coloca numa fila de transporte com capacidade limitada. Os pacotes visíveis seguem a roda, correia da lança, transferência central e correia traseira, caindo na traseira. A saída deposita essas mesmas parcelas, formando um monte. Se o descarte estiver obstruído, a fila espera em vez de perder material. Os limites mecânicos impedem baixar rapidamente a roda através de solo sólido. A modelagem da colisão da parte elevada é uma aproximação; o corpo utiliza o seu próprio envelope e o giro fica dentro do mapa.

Posição, orientação da lança e carga em trânsito são persistidas; após abrir a partida a roda inicia parada e material pendente pode terminar de descarregar. Máquina disponível em uma área livre afastada do pátio inicial. Não cabe nas vagas de garagem normais. A roda não transforma árvores ou construções em terra: existe contato de corte em solo e derrubada de árvores, sem converter objetos em parcelas.

## Escopo
Arquivos de modelo, simulação, solo granular, integração, controles, registro de veículos, cache, testes e documentação. Nenhum som adicionado.

## Validação efetiva
- 433/433 testes aprovados, incluindo as entradas Sandbox, Carreira e fluxo de terraplanagem, sem falhas.
- Teste adicional da página jogável com toque simulado: condução pelos dois analógicos, câmera da cabine, 562 parcelas escavadas, save durante o transporte, nova abertura com a roda parada e descarte traseiro completo das 562 parcelas. Teste unitário verifica conservação de volume, fila bloqueada, retomada e transformação geométrica do ponto de corte.
- Renderização de prévia feita com a própria geometria Three.js exportada para Blender. Dimensões em posição de transporte: 7,9 de largura, 14,3 de altura e 33,4 de comprimento. 65 malhas renderizáveis, cerca de 18.620 triângulos incluindo instâncias, sem contar os lotes visíveis de terra. Sem medição de FPS/temperatura em Android físico e sem dinâmica de corpo rígido para a lança; ainda precisa de teste com jogador.

**Integração final (LAB 0.1.151):** preservada a LAB 0.1.150 do trator velho e da partida em todos os veículos, publicada na main em paralelo. A suíte foi repetida após a mesclagem: 433/433 aprovados. Teste adicional confirmou que o GOLIATH entra com motor desligado, os analógicos e a roda não o movem antes da partida, o desligamento interrompe o trabalho, 563 parcelas guardadas em trânsito foram reabertas e totalmente descarregadas. A Carreira continua intacta.
