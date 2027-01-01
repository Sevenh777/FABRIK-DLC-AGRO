# LAB 0.1.210 — Aspersor dentro do campo

O aspersor da Carreira agora pode ser colocado em cima da lavoura, em qualquer fase: terra crua, arada, semeada ou madura.

## Como usar
1. Compre no Mercado Agrícola, ou abra **Mapa → Construção → Irrigação**.
2. Toque numa célula do campo. O círculo azul mostra o alcance e a barra diz quantas células ele rega.
3. Toque em **Construir**. Para mudar um aspersor que já existe, toque nele e em **Mover** (grátis).

No campo inicial de 24 células, um aspersor no meio rega tudo.

## O que mudou no aspersor
- **É retrátil.** Fica de pé, desce para o chão quando você ou um veículo passa por cima e sobe de novo depois.
- **Não bloqueia mais nada.** Fazendeiro, trator e colheitadeira atravessam, dentro ou fora do campo. Antes ele era um obstáculo sólido.
- **Não ocupa lugar da plantação.** A célula dele continua sendo arada, semeada, regada e colhida.
- **Dá para demarcar campo por cima** de um aspersor que já estava no terreno.
- O modelo ficou mais estreito, com base redonda que cabe entre as linhas de plantas.

Silo, esteira, depósito e as outras peças continuam proibidas no campo, porque são sólidas.

## O que não muda
Preço (R$ 120), alcance (6 células), ritmo da rega, bônus de 25% na colheita e velocidades. O Sandbox continua com rios e canais.

## Saves
Saves antigos abrem normalmente e o formato é o mesmo. Um save com aspersor dentro do campo não abre em versões anteriores a esta: elas recusam a partida e não a regravam.

## Arquivos
`agro-logistics-001.js` (peça sem colisão), `agro-logistics-visual-001.js` (modelo e movimento), `agro.js` (regra do lugar, textos e quem faz o aspersor descer). Testes: `tests/agro-logistics.mjs`, `tests/campaign-watering.mjs`, `tools/test-career-entry.mjs`.

## Testes
- 606 testes de regras e as 10 entradas passaram.
- O roteiro da Carreira coloca o aspersor com a cultura crescendo, confere que um silo é recusado no mesmo lugar, salva, reabre, rega tudo, colhe, ara e semeia de novo.
- No navegador: trator velho dirigido por cima do aspersor, sem parar; campo demarcado sobre um aspersor e partida reaberta. Sem erros.
- Falta conferir num celular real.
