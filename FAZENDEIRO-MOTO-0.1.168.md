# LAB 0.1.168 — O fazendeiro assume a direção

- [Pilotar a moto](./index.html?visita=moto). A visita do Sandbox começa na Serra 250 em terceira pessoa. Alterne a câmera para ver os braços e luvas no guidão.
- [Rever a abertura](./index.html?modo=carreira&visita=chegada). A visita da Carreira repete a cena ao recarregar e permite pular a abertura. As visitas usam chaves de teste separadas. Os saves normais continuam com o mesmo formato e não repetem a cena já assistida.

## Implementação

- `fazendeiro.js` expõe as articulações do modelo de caminhada. `trail-bike-model-001.js` usa uma instância com escala ajustada ao banco da Serra 250. Joelhos e cotovelos dobram para as botas e as mãos alcançarem os apoios. O piloto acompanha o movimento da moto e a compressão dianteira. A câmera interna conserva os braços e oculta o corpo.
- `campaign-home-model-001.js` usa o mesmo personagem para a chegada de caminhão, a saída pela porta e a caminhada. `agro.js` reaproveita essa instância ao devolver o controle ao jogador. Foram mantidos os 19 segundos, a quebra do caminhão e a opção de pular.
- Versão e cache em `agro.js`, `index.html`, `agro.webmanifest`, testes de entrada, README e PROXIMA-TAREFA. Sem alteração de física, preços ou controles.

## Verificações

`tests/farmer-vehicles.mjs` verifica as manoplas e as pedaleiras nas curvas, a compressão da suspensão, as câmeras, a saída da cabine nas quatro orientações do mapa, a continuidade do personagem e o encerramento da abertura. Os testes de entrada usam tela simulada. A inspeção visual usou Chromium com WebGL por software. Falta medir desempenho e avaliar a ergonomia em celular real.

O piloto sai da hierarquia da moto estacionada para a garra do MECA medir apenas o veículo. Validação em etapas com os 472 testes unitários e os cinco roteiros de integração aprovados, incluindo a captura e a soltura da moto. Uma execução paralela extra do Sandbox terminou sem diagnóstico após a última etapa, e o mesmo roteiro passou na suíte integrada.
