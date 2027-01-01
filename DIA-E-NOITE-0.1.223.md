# Dia e noite — LAB 0.1.223

Base: LAB 0.1.222 (`163cb22`). Vale na Carreira e no Sandbox.

## O que mudou

- **Ciclo:** amanhecer, dia, entardecer e noite. O dia claro dura 15 minutos e a noite, 7. O sol anda no céu e as sombras acompanham.
- **Noite:** lua, estrelas e luz azulada, clara o bastante para continuar trabalhando. Funciona no gráfico Clássico e no Realista.
- **Luz:** o fazendeiro usa uma lanterna. Os veículos acendem os faróis quando escurece e apagam quando amanhece ou quando o jogador desce. Quem apagar o farol à mão fica com ele apagado.
- **Cabana:** as janelas ficam acesas à noite.
- **Dormir (Carreira):** perto da cama, das 18:30 em diante, aparece o botão **Dormir**. A tela escurece e o jogador acorda às 06:20.
- **Hora:** aparece no canto do minimapa.
- **Opção:** Configurações → Gráficos → **Hora do dia**. Dá para deixar passar sozinha ou parar em manhã, dia, fim de tarde ou noite. Ela substitui a antiga Posição do sol.

Há também um detalhe de história na Carreira que não está descrito aqui de propósito.

## Decisões

- A hora muda só a aparência. Plantação, contas, pedidos e preços seguem no mesmo ritmo de antes, e dormir não adianta nenhum deles.
- A noite é curta de propósito: 7 minutos contra 15 de dia.
- Uma luz só serve de lanterna, farol e lâmpada, porque cada luz extra pesa em todo o cenário.
- Na sala de dois jogadores, a hora sai do relógio do aparelho. Os dois veem o mesmo céu se os relógios estiverem certos.

## Saves

Campo novo e opcional `day`, com a hora e as noites contadas. Save antigo abre normalmente, às 08:00. Preços, regras de cultivo e velocidade de andar não mudaram.

## Testes

- Regras: 675 testes, nenhuma falha (9 novos em `tests/dia-noite.mjs`).
- Entradas do jogo: as 10 de sempre passaram.
- Navegador, em tamanho de celular, deitado e em pé: amanhecer, dia, entardecer e noite nos dois gráficos, temporal à noite, interior do mercado, dormir e acordar, hora no minimapa, dois saves antigos e faróis em bicicleta, moto, UTV, Q4, BRASA X6 e Raptor.
- Peso: no computador de teste, a noite levou o mesmo tempo por quadro que o dia, com 2 desenhos a mais em 234.

## Limites

- FPS e brilho da tela não foram medidos em celular de verdade.
- Animais e compradores ainda não mudam de comportamento à noite.
- Os valores de ritmo e de cor são os primeiros; ficam juntos em `day-cycle-001.js`.
