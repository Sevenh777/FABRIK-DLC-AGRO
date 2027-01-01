# LAB 0.1.205 — Onça-pintada

Testar: [abrir perto da onça](./index.html?visita=onca). Na Carreira e no Sandbox ela é rara e vive só na mata.

## Como ela se comporta
| Situação | O que ela faz |
|---|---|
| Sozinha | descansa deitada, olha em volta e ronda a mata |
| Você a pé, a cerca de 17 m | levanta, abaixa o corpo e encara. Se você fica parado, ela cansa e sai andando |
| A cerca de 12 m | rosna: boca aberta, orelhas para trás, cauda chicoteando |
| Se você não recua | faz uma investida de ameaça, para a cerca de 4 m, rosna de novo e foge para a mata |
| Você corre para cima dela | ela recua na hora |
| Veículo andando, a cerca de 18 m | foge |
| Coelho ou cervo por perto | aproxima-se agachada e dá uma corrida curta. A presa percebe, foge e sempre escapa |

- Ela **nunca encosta nem fere** o fazendeiro, e não há sangue.
- Coelhos e cervos têm medo dela.

## Onde aparece
- Uma por vez, na mata, a mais de 48 m de casas, mercado, concessionária e pontos de serviço, e fora da vila abandonada.
- Não está lá quando o jogo abre. Depois que some, leva alguns minutos para outra poder aparecer.

## O que não muda
- Nada entra no save. Preços, cultivo e velocidades continuam iguais.
- Sem sons: o rosnado é só visual.
- Não pode ser caçada nem atropelada.

## Modelo
Feito no Blender pela imagem de referência, em escala real: 0,85 m no ombro, 1,75 m de comprimento com a cauda e 0,46 m de largura. São 1.673 triângulos.

- A pelagem é uma pintura própria, com rosetas no corpo, manchas cheias nas pernas e anéis na cauda.
- Pescoço, cabeça, mandíbula, orelhas, três partes da cauda e quatro partes de cada perna têm pivô próprio.
- Se a pintura não abrir no aparelho, ela aparece parda e o jogo segue.

## Testes
- 579 testes de regras: todos passaram. Sete são novos: raridade, ameaça sem encostar, perseguição pelo jogador, veículo, caça com fuga da presa, pintura do modelo e falha da pintura.
- Entradas Carreira, Sandbox, trator pequeno, fazendeiro (2), rastros, estradas, Q4, Boreal e BRASA: passaram.
- Navegador: 4 minutos de vida simulados em cada modo, com o jogador andando. Nenhum bicho em árvore, água ou prédio; nenhum salto de posição; nenhum erro; cerca de 0,1 ms por quadro no computador de teste.
- Falta celular real.
