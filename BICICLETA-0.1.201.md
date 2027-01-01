# LAB 0.1.201 — Bicicleta velha

Testar: [já montado na bicicleta](./index.html?visita=bicicleta). Na [Carreira](./index.html) ela espera encostada na lateral da cabana; no [Sandbox](./index.html?modo=sandbox), perto do ponto inicial.

## O que é
Bicicleta azul enferrujada, modelada no Blender pela imagem de referência: quadro rebaixado, cesta de arame, farol, campainha, selim de couro remendado, bagageiro, protetor de corrente, descanso e refletores vermelhos.

| Medida | Bicicleta |
|---|---:|
| Comprimento | 1,91 m |
| Altura, com a campainha | 1,28 m |
| Largura do guidão | 0,75 m |
| Entre eixos | 1,17 m |
| Diâmetro das rodas | 0,71 m |
| Fazendeiro, para comparar | 1,80 m |

Colisão, vaga, rastro e saída a pé usam esse mesmo tamanho. São 14.050 triângulos.

## Como funciona
- **Sem motor:** não tem botão Ligar, combustível nem quebra. É subir e pedalar.
- **Pedalada:** os pés acompanham os pedais. Ao soltar o comando, a bicicleta desliza com o pedal parado.
- **Curva:** o guidão vira, o corpo acompanha e a bicicleta deita.
- **Parado:** ele desce do selim e apoia o pé esquerdo no chão. Ao sair, o descanso abre.
- **Câmeras:** 3ª pessoa e 1ª pessoa, com as mãos no guidão.
- **Ré:** só empurrando devagar. Para na margem da água; atravessa pela ponte.

| Velocidade | Células por segundo |
|---|---:|
| A pé (não mudou) | 3,1 |
| Bicicleta | 5,2 |
| Moto (não mudou) | 7,5 |

Na lama ela perde 27% da velocidade, como a moto.

## O que foi decidido
- **De graça na Carreira:** combina com a cabana abandonada e ajuda nas idas à cidade antes do primeiro veículo. A moto continua valendo a compra, por ser mais rápida.
- **Fora da concessionária:** não tem preço e não se vende.
- **Cesta e bagageiro:** por enquanto são só visuais, não carregam nada.

## O que não muda
Preços, cultivo, velocidade a pé e os outros veículos. A posição da bicicleta é um campo novo e opcional: saves antigos abrem normalmente e ganham a bicicleta ao lado da cabana.

## Arquivos
- `bicycle-001.js`: medidas, colisão e condução.
- `bicycle-model-001.js`: montagem das peças e fazendeiro pedalando.
- `modelos/bicicleta.js`: malha exportada do Blender.

Peças independentes, cada uma com seu eixo: roda da frente, roda de trás, guidão com garfo e cesta, pedivela, dois pedais e descanso.

## Testes
- 557 testes de regras: todos passaram, 5 deles novos (tamanho e peças, condução, água e obstáculos, mãos e pés do fazendeiro novo e do de reserva).
- Entradas Carreira, Sandbox, trator pequeno, fazendeiro (2), rastros e estradas: passaram. A da Carreira agora confere a bicicleta grátis, sem botão Ligar e sem mexer no dinheiro.
- Navegador, tela de celular simulada: Carreira e Sandbox, subir, pedalar, curva, 1ª e 3ª pessoa, parar, sair, salvar, reabrir com ela no meio do campo, parar na beira do rio, menu de veículos e mapa. Sem erros.
- Com o modelo novo do fazendeiro indisponível, o antigo pedala no lugar.
- Falta celular real.
