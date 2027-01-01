# LAB 0.1.220 — Oficina agrícola e venda de usados

Versão anterior: LAB 0.1.219. Branch: `feat/vender-veiculo`. Vale só na Carreira. O Sandbox não muda.

Teste: [abrir já na oficina, numa partida separada](https://sevenh777.github.io/FABRIK-DLC-AGRO/index.html?modo=carreira&visita=oficina). Um UTV, um trator médio e o trator velho já estão no pátio.

## Como vender
1. Leve o veículo até o pátio da **oficina** ou da **concessionária** e desça.
2. Na oficina, toque em **Oficina**. Na concessionária, abra o balcão e toque em **Vender usado**.
3. Escolha a máquina e confirme. O dinheiro entra na hora e ela sai da conta da fazenda.

| O que sai | Quanto paga | Onde |
|---|---|---|
| Veículo ou implemento comprado | 60% do preço de loja | Oficina e concessionária |
| Trator velho com os implementos velhos | R$ 150, desmontado | Só na oficina |
| Bicicleta velha | R$ 30, desmontada | Só na oficina |

- O avião é vendido sem sair da pista.
- Com mais de uma unidade do mesmo modelo, a outra continua com você.
- O que foi vendido pode ser comprado de novo. O que foi desmontado não volta.

## Travas
- O último trator pequeno não pode ser vendido, para a fazenda não parar.
- O trator velho e a bicicleta só podem ser desmontados depois do primeiro trator.
- Veículo com carga, implemento no engate ou rota ligada precisa ser liberado antes.

## A oficina
Modelada no Blender pela referência do proprietário: telhado de chapa enferrujada, placa, elevador com o trator amarelo de capô aberto, bancadas, painel de ferramentas, estante, solda, tambores, pneus, talha, plataforma verde, compressor, gerador, caixotes, tanque e cercas. O jogador entra a pé; os veículos param no pátio. Capô, braços do elevador e lança da talha são peças separadas, com pivô próprio.

Ficaram de fora a colheitadeira com andaime e a picape vermelha da referência: o espaço delas é onde o jogador estaciona.

Ela fica à beira da estrada, entre a casa e a concessionária, e aparece no mapa com a letra O. Se numa partida antiga já houver campo, construção ou veículo ali, ela escolhe outro lugar.

## Saves
Campos novos e opcionais: `scrapped` e `campSites.workshop`. Partidas antigas abrem normalmente.

## Arquivos
Novos: `used-market-001.js`, `workshop-view-001.js`, `modelos/oficina.js`, `tests/usados.mjs`. Alterados: `agro.js`, `campaign-001.js`, `truck-haul-001.js`, `agro-plane-model-001.js`, `farm-map-001.js`, `tools/test-career-entry.mjs`.

## Testes
- Regras: todos passaram, com 6 novos da venda e da oficina.
- Entradas: as 10 passaram.
- Navegador: venda e recompra de cada um dos 12 modelos, unidade repetida, implementos, desmonte, save reaberto e duas partidas antigas.
- Não testado: celular real e quadros por segundo.

## Limitações
- O modelo tem 31 mil triângulos e cerca de 1,1 MB. De longe, só a casca é desenhada.
- Revisão, lavagem e minijogos ainda não existem.
