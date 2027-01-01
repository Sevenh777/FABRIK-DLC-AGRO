# LAB 0.1.219 — Contas da fazenda

Versão anterior: LAB 0.1.218. Branch: `feat/contas-fazenda`. Vale só na Carreira, a partir do primeiro trator. O Sandbox continua sem contas.

Teste: [abrir a Carreira numa partida separada](https://sevenh777.github.io/FABRIK-DLC-AGRO/index.html?modo=carreira&visita=mural) → Menu → Estoque → Contas da fazenda.

## Como funciona
1. A cada 20 min de jogo, a fazenda paga uma conta pelo que você tem.
2. O valor sai sozinho do saldo, com um aviso na tela.
3. Se faltar dinheiro, a cobrança deixa sempre R$ 100 com você. O resto espera e sai das próximas vendas, sem juros.
4. O atraso nunca passa de duas contas.
5. Com o jogo parado por 5 min, sem ninguém tocar na tela, a conta para de correr.

| Item | Custo por conta |
|---|---|
| Luz e água da cabana | R$ 10 |
| Campos | R$ 0,25 por célula |
| Aspersor | R$ 1 cada |
| Máquinas e implementos | 3% do preço de cada um |

| Exemplo | Conta |
|---|---|
| Trator pequeno e campo de 24 células | R$ 26 |
| Com colheitadeira e trator médio | R$ 61 |
| Um veículo de cada e 400 células | cerca de R$ 1.200 |

Veículo repetido conta de novo. O trator velho e a bicicleta não pagam.

## Onde aparece
- **Estoque → Contas da fazenda**: próxima conta, o que entra nela e o que está em atraso.
- **Pátio da concessionária**: cada veículo mostra quanto vai custar na conta antes da compra.
- **Meu objetivo** e **balcão do Mercado**: valor da conta e do atraso.

## Saves
- Campo novo e opcional: `upkeep`. Partida antiga abre normalmente e recebe 20 min inteiros antes da primeira conta.

## Arquivos
Novos: `farm-upkeep-001.js`, `tests/contas.mjs`. Alterados: `agro.js`, `tools/test-career-entry.mjs`.

## Testes
- Regras: todos passaram, com 7 novos das contas.
- Entradas: as 10 passaram. A da Carreira agora paga uma conta.
- Navegador: conta paga, conta com saldo insuficiente, atraso descontado na venda, cartão da concessionária e jogo parado.
- Não testado: celular real.

## A ajustar com uso
Os valores ficam juntos em `UPKEEP`. Ainda não há como vender um veículo, então uma compra errada continua pagando conta.
