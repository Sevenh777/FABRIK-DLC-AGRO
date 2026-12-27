# SET7 MTZ Q4 · LAB 0.1.162

[Visita de teste](./index.html?visita=q4) · [Sandbox](./index.html?v=01162) · [Carreira](./index.html?modo=carreira&v=01162)

## Como avaliar

1. Abra a visita e toque em **Ligar**. O trator começa sem implemento, alinhado com o arado. Dê ré para o engate automático frear, baixar os braços, fechar as travas e erguer o arado.
2. Solte o comando de ré. Baixe o arado, avance e observe a faixa trabalhada. Levante, pare e use **Soltar arado**. Afaste-se antes de tentar outro engate.
3. No menu do veículo, alterne os faróis e as luzes de trabalho, desligue e ligue o alerta. Gire a câmera para ver a ré e a frenagem. Em primeira pessoa, confira o volante e o terminal.
4. Na Carreira, compre primeiro o trator pequeno. O Q4 custa R$ 6.200 na concessionária. Verifique o estoque de sementes e de adubo antes de usar a semeadeira ou a adubadora.

## Implementação

- `mtz-q4-001.js` modela capô, grade, para-lamas, cabine, escadas, escapamento, rodagem e hidráulica. O exterior tem 19.016 triângulos em 30 lotes, contando as instâncias e sem implemento. O terminal interno usa mais dois triângulos e uma textura atualizada quando a leitura muda.
- As nervuras percorrem tangentes e arcos pela distância assinada, com velocidades diferentes à esquerda e à direita nas curvas. Os cubos giram por distância e raio. Doze pontos de apoio orientam os quatro conjuntos e o chassi. A suspensão é cinemática. A borracha não se deforma individualmente em cada elo.
- `agro.js` integra direção, tração no barro, câmeras, comandos, reboque, implementos e entrada de teste. O Q4 usa o sistema de três pontos do FABSE7 com um conjunto próprio de arado, semeadeira e adubadora. Os tratores conservam suas ferramentas separadas.
- `campaign-001.js`, `heavy-ground-001.js`, `sandbox-machine-ground-001.js`, `vehicle-exit-001.js` e `garage-001.js` integram compra, terreno, desembarque e vagas. `garage-model-001.js` e `sandbox-fleet-001.js` atualizam as importações. `agro.css`, `index.html` e `agro.webmanifest` atualizam controles, versão e cache.

## Partidas e testes

As chaves da Carreira e do Sandbox são preservadas. A posse e a pose usam os campos opcionais de frota `q4` e `fleetPos.q4`. A visita grava em `fabrik.agro.lab.save.v1.sandbox.q4`.

Os 465 testes da suíte passaram. A suíte inclui `tests/mtz-q4.mjs`, `tests/garage.mjs` e os roteiros de Carreira, Sandbox e Q4 em `tools/test-*-entry.mjs`. O roteiro do Q4 e o do Sandbox usam `tools/sandbox-harness.mjs` em processos separados para limitar o uso de memória ao recarregar as cenas. A validação cobre cinemática, iluminação, compra, engate, soltura, garagem e recarga. Os roteiros usam tela simulada. A inspeção visual em Chromium com WebGL por software inclui as vistas externas e a cabine. Falta medir desempenho e validar os controles em aparelho Android físico.
