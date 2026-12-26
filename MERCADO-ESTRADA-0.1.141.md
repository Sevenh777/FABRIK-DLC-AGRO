# LAB 0.1.141 — Mercado na estrada

Na Carreira a fachada fica em (118, 94), a cerca de 20 células da cabana inicial. O destino do guia e do caminhão fica em (118, 97). Uma entrada de cascalho de seis células de largura chega à estrada por volta de (118, 104). No Sandbox a loja permanece no local anterior e o pátio avança até a estrada.

`market-001.js` define a implantação, os limites e a sinalização. `agro.js` verifica a área da loja e do acesso antes de mudar `campSites.market`, mantém o endereço anterior se houver conflito e protege o caminho contra novas construções. Sem novas chaves de save. Versão e cache atualizados em `index.html`, `agro.webmanifest`, testes de entrada e documentação.

Os testes de entrada verificam a distância, a circulação até a estrada, a persistência e um save com lavoura no acesso. A suíte usa tela simulada. As vistas do terreno foram conferidas em Chromium local. Falta avaliação em aparelho físico.
