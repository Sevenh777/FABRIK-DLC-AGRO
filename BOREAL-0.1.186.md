# SET7 Boreal · LAB 0.1.186

[Entrar na cabine](./index.html?visita=boreal&camera=cabine) · [Ver por fora](./index.html?visita=boreal)

## Condução

O comando de câmera no menu agora alterna entre a posição dos olhos do motorista e a vista externa. A cabine modelada no Blender tem colunas, alças, volante que acompanha a direção e painel com marcha, velocidade, luzes e engate. O interior é montado na primeira utilização. Ligar o motor mantém a câmera escolhida.

## Proporções e partidas salvas

A altura passou de 1,13 para cerca de 1,85 célula. O fator de 1,64 foi escolhido pela proporção com o fazendeiro e os demais tratores. A carroceria avança 0,72 célula em relação ao pivô original para manter o engate no mesmo lugar, com implementos do mesmo tamanho. O novo volume precisa de mais espaço para estacionar.

As chaves e o formato dos saves foram preservados. Os dois links de teste usam a mesma partida separada do Boreal. A Carreira e o Sandbox normal continuam independentes.

## Implementação

- `agro.js`, `boreal-001.js` e `modelos/boreal-cabine.js` controlam a câmera, a cabine, as luzes e a apresentação do veículo.
- `boreal-size.js` centraliza as medidas usadas em colisão, contato com o solo, esteiras, saída, frota e vagas da Verts.
- `index.html`, `agro.webmanifest`, módulos importadores e testes de entrada recebem as versões atualizadas.

## Validação

No Chromium com WebGL, a visita abriu no banco do motorista. Foi possível alternar para a câmera externa, voltar à cabine e dar partida. Os testes do Boreal cobrem o campo de visão em retrato e paisagem, direção, escala, apoio, saída, colisão, ré, engate, trabalho, iluminação e restauração. A compra na Verts e a reabertura na Carreira também passaram em simulação.

Na suíte completa, o teste de apoio ainda separava os elos inferiores pela medida antiga. A seleção foi corrigida e o teste passou na repetição. Permanece a falha anterior de `tools/test-earthworks-flow.mjs` na verificação de avaria da moto estacionada pelo outro trator. A regra de dano foi mantida. Falta conferir a aparência e o desempenho em Android físico.
