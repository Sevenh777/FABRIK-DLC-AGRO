# LAB 0.1.199 — Trator grande SET7 refeito no Blender

Testar: na [Carreira](./index.html), vá à concessionária. Ele está ao lado do trator vermelho MTZ Q4. No [Sandbox](./index.html?modo=sandbox) já dá para dirigir.

## O que estava errado
- O aro terminava em 60% do raio da roda e o pneu só começava em 73%: sobrava um vão aberto em volta.
- Capô, teto, para-lamas e pá eram caixas retas. A placa amarela na lateral era o suporte da pá, visível mesmo sem pá.

## O que mudou
- **Rodas:** pneu, talão e aro encostados, garras em V que descem pelo ombro, aro fundo com furos e parafusos.
- **Corpo:** capô arredondado com nariz inclinado, grade, faróis, friso, escapamento, tanque, degraus e para-lamas contínuos. Os da frente viram com as rodas.
- **Cabine:** colunas finas, teto curvo com faróis de trabalho, giroflex, espelhos, banco, painel, tela e volante. O motorista fica no centro.
- **Traseira:** braços do engate, tomada de força, barra de tração e lanternas.
- **Pá:** braços e concha novos. Sem ela, aparecem os pesos dianteiros; com ela, aparece o suporte.

| Medida | Antes | Agora |
|---|---:|---:|
| Comprimento | 3,78 m | 3,95 m |
| Largura | 2,80 m | 2,62 m |
| Altura, com antena | 3,03 m | 3,29 m |

A altura do teto é 3,1 m. Eixos, tamanho das rodas, engate e pinos da pá ficaram nos mesmos pontos. Por isso colisão, vaga, rastro, implementos, preço, velocidade e saves não mudam. Os modelos dos outros tratores também não mudam.

## Aba do Mapa
O cartão do Tutorial cobria parte da aba. Agora a aba e o minimapa ficam logo abaixo dele, seja qual for a altura do texto. Dirigindo, o cartão some enquanto o minimapa está aberto.

## Por que não foi deletado
Quem já comprou o trator ficaria sem ele, e a pá de terraplanagem depende dele.

## Arquivos
`modelos/trator-grande.js` é a exportação do Blender, uma peça para cada parte móvel. `tractor-model-001.js` monta e anima.

## Testes
- 546 testes de regras: todos passaram. O novo procura vãos entre aro e pneu, confere as medidas e a troca entre pesos e pá.
- O limite de triângulos do teste antigo subiu de 7 mil para 26 mil, o padrão do Boreal e do MTZ Q4. O modelo tem 25 mil contando a pá.
- Entradas Carreira, Sandbox, trator pequeno, fazendeiro (2), rastros e estradas: passaram.
- Navegador: dirigir, câmera externa e da cabine, minimapa e concessionária, sem erros. Falta celular real.
