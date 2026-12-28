# LAB 0.1.167 — Continuidade visual da lavoura

[Terra arada](./index.html?visita=arado) e [semeadura com rega à direita](./index.html?visita=umido). As visitas preservam as partidas de teste já existentes. A lavoura pode estar mais avançada ao voltar.

## O que muda

- Em `agriculture-visual-001.js` uma textura de 512 × 512 acompanha toda a lavoura, ancorada nas coordenadas do mundo. O canal alfa guarda as sementes, orientadas pelas linhas de plantio e ocultadas na brotação. O efeito de umidade continua separado da cor da terra.
- O solo inicial e o que fica depois da colheita usam o mesmo estado compacto do jogo. Ambos recebem uma malha de 8 × 8 segmentos em vez do plano antigo. Arado e semeadura continuam com 24 × 8 segmentos por célula, com alturas e perfis próprios. Todas as superfícies recebem as bordas suaves e acompanham o terreno livre.
- Os brotos usam as duas linhas da semeadeira e consultam a altura local da raiz. Foram mantidos os limites de instâncias. Sem mudança nas regras de produção, água, tração, física ou formato dos saves.
- Versão e cache em `agro.js`, `index.html`, `agro.webmanifest` e testes de entrada. README e PROXIMA-TAREFA atualizados.

## Validação

Os testes em `tests/soil-relief.mjs` e `tests/stages.mjs` conferem continuidade da textura, descarte único, diferença de relevo, umidade, retorno do solo compacto e posição dos brotos nos dois eixos. Os testes de entrada simulam a tela. A inspeção visual usou Chromium com WebGL via SwiftShader no Sandbox e no comparativo de materiais. Falta medir o custo da nova malha compacta em grandes campos no Android real.

Suíte completa em sequência com 475 testes aprovados e nenhum ignorado. Em um campo livre de 32 × 32 células, as etapas compacta, arada e semeada compartilharam uma textura. Cada etapa uniforme usou um lote de solo, com 128 triângulos por célula compacta e 384 por célula arada ou semeada.
