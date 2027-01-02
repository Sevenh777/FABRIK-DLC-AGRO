# Veículos sem piscar — LAB 0.1.226

## O problema
Duas peças de cores diferentes terminavam exatamente na mesma altura. A placa de vídeo não sabe qual mostrar e troca entre as duas quando a câmera se mexe.

## Onde estava
| Modelo | Partes corrigidas |
|---|---|
| Trator médio | chão e frente da cabine, para-lamas, lateral da cabine, pistões do engate |
| MTZ Q4 | barra das esteiras, banco, escapes, tirantes |
| BRASA X6 | traseira do capô, gancho da frente, luzes vermelhas |
| Colheitadeira | borda do tanque de grãos, base da cabine, escada, boca da plataforma, faixa amarela, banco |
| Trator velho | para-lamas, chassi, teto, pistões |
| Semeadeira | pontas do tanque e do quadro, linhas de plantio, refletores |
| Adubadora | barra de aplicação e quadro |
| Arado | torre do engate e refletores |
| Trator de esteiras, moto, retroescavadeira, motoniveladora, avião, colheitadeira velha | um ou dois detalhes em cada |

As peças foram afastadas ou encurtadas em poucos milímetros. O desenho, o tamanho e a colisão dos veículos não mudaram.

## Medição
Pixels piscando no pior ângulo, com a câmera se mexendo um décimo de milímetro:

| Modelo | Antes | Depois |
|---|---|---|
| Trator médio | 586 | 66 |
| BRASA X6 | 351 | 12 |
| Semeadeira | 330 | 24 |

O que sobra é serrilhado de borda, no mesmo nível dos veículos que nunca tiveram o defeito.

## Para não voltar
`tests/veiculos-sem-piscar.mjs` procura faces coladas em todos os modelos da tabela e nos demais veículos da concessionária. Um veículo novo com esse defeito é reprovado no teste.

## Testes
686 testes de regras e as 10 entradas do jogo, sem falhas.

## Limites
- A Raptor ficou de fora, porque o modelo dela vai ser trocado. Ela tem um caso mínimo, ao lado do farol.
- Não testado em celular real.
- Saves, preços e regras não mudaram.
