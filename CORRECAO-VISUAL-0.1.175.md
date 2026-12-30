# LAB 0.1.175 — Sombra de contato e superfícies piscando

## Sombra de contato
- **Causa:** GPUs de celular liam a profundidade da cena em baixa precisão. O chão "fazia sombra em si mesmo", em faixas horizontais e manchas pretas. O navegador de teste usa alta precisão, por isso o defeito não apareceu na 0.1.174.
- **Correção:** leitura em alta precisão, raio menor, limite de escurecimento, menos efeito onde o sol bate e contorno limpo em volta do fazendeiro.

## Superfícies piscando
- **Peças no mesmo plano:** separadas na Verts (batentes, letreiro, parede da oficina, luminárias, caminho, sombras do piso), na cooperativa (cantos, rodapé, letreiros, porta listrada, balizas), no pátio da Raptor, na cabana, no povoado (vigas, cantos, reboco), na lama das estradas e em arado, UTV, Mammoth e Goliath.
- **Povoado:** a parede da frente das duas casas era montada duas vezes e tapava a porta. Agora o vão está aberto e a janela existe uma vez só. A colisão não mudou: já era possível passar ali.
- **Câmera:** ela enxergava a partir de 5 cm em qualquer situação, o que gastava a precisão da profundidade. Agora são 12 cm a pé em 3ª pessoa, 20 cm em veículos e de 12 a 60 cm no mapa. A 1ª pessoa continua com 5 cm.

## Medição
O mesmo quadro é desenhado três vezes, mudando só o plano próximo da câmera. Todo pixel que muda é candidato a piscar.

| Área | Câmeras | 0.1.174 | 0.1.175 |
|---|---:|---:|---:|
| Verts | 56 | 5.667 | 1.549 |
| Povoado | 87 | 4.909 | 1.483 |
| Cooperativa e cabana | 60 | 6.239 | 848 |
| Sandbox | 60 | 10.928 | 2.464 |
| Estradas com lama | 39 | 2.201 | 784 |
| **Total** | **302** | **29.944** | **7.128** |

Cada quadro tem 518.400 pixels. O pior foi de 2.389 para 144. Duas câmeras ficaram fora da conta porque estavam dentro de folhagem.

## Testes
- Suíte completa: 503 testes, nenhuma falha. Dois são novos: vão livre nas portas do povoado e alta precisão nos efeitos.
- Chromium: sombra de contato conferida imitando a leitura em baixa precisão do celular.

## Limitações
- Não testado em aparelho real.
- Restam linhas finas em encaixes de máquinas (adubadora, Mammoth, Goliath, Meca) e em telhados vistos de longe.
- A varredura usou as construções e áreas da tabela, não cada metro do mapa. Os circuitos de motocross e de rio não entraram.
- Saves e regras do jogo não mudaram.
