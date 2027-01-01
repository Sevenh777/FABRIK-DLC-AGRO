# LAB 0.1.141 — Aspersor na Carreira

> Desde a LAB 0.1.210 ele também pode ficar dentro do campo e não bloqueia mais veículos: [ASPERSOR-0.1.210.md](ASPERSOR-0.1.210.md).

## Como funciona
1. Depois da primeira venda, o Mercado Agrícola mostra **Comprar aspersor · R$ 120**. O botão leva ao mapa para escolher o lugar. A mesma peça está em **Mapa → Construção → Irrigação**.
2. Toque numa célula livre ao lado da lavoura. Um círculo azul mostra o alcance e a barra diz quantas células de lavoura ele cobre. O dinheiro só sai em **Construir**.
3. Ele liga sozinho quando há planta seca no alcance e para quando termina. Rega uma célula a cada 2 segundos, da mais próxima para a mais distante, até 6 células de distância.
4. Planta regada pelo aspersor rende os mesmos 25% a mais do regador. Vários aspersores trabalham juntos.
5. Tocar no aspersor pelo mapa abre **Mover** (grátis) e **Remover** (devolve o que foi pago).

O campo inicial de 24 células fica regado em 48 segundos, se todo ele estiver no alcance. A partir de um canto o alcance não chega à ponta oposta; do meio da lateral, cobre tudo.

## Regador e guia
O guia e o botão do regador só aparecem quando existe planta seca fora do alcance dos aspersores. O regador continua útil nas sobras.

## Decisões
- O preço de R$ 120 é inicial, para revisar no balanceamento. Como referência, o primeiro trator custa R$ 320.
- O aspersor não gasta água nem precisa de cano ou energia. Isso pode entrar depois.
- Ele ocupa a célula, como as outras construções. Se atrapalhar a manobra do trator, mova-o.
- Só existe na Carreira. O Sandbox continua com a irrigação por rios e canais.

## Save
O aspersor é guardado junto com as outras peças da Construção. Saves antigos abrem normalmente, sem nenhum aspersor.

## Arquivos
`agriculture-001.js` (alcance e rega), `agro-logistics-001.js` (peça e preço), `agro-logistics-visual-001.js` (modelo, jato e círculo), `campaign-001.js` (guia), `agro.js` (mercado, construção e painel).

## Testes
- 404 testes de regras e os três roteiros completos (Carreira, Sandbox e terraplanagem).
- O roteiro da Carreira compra no mercado, constrói, rega, salva, reabre e remove com devolução do valor.
- Navegador simulado em tela de celular: compra, círculo de alcance, construção e jato, sem erros.
- Falta conferir num Android real.
