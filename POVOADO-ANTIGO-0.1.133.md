# LAB 0.1.133 — Ruínas do antigo povoado

26/12/2026 · Branch `claude/determined-clarke-sh91j0` · Base `main` em `f36ac3f`

## O que mudou
- Saíram as ruínas do escritório com o cofre (`base-3d/ether-office-ruins-001.js` e `ether-office-site-001.js`).
- No mesmo lugar, em (47, 91), entrou o povoado: capela, duas casas de telhado desabado, quatro ruínas de pedra, poço, carroça, três roças abandonadas, cercas quebradas e caminhos de pedra.
- Uma trilha discreta liga a estrada do norte ao povoado. Ela some se o terreno for usado por campo ou obra.
- Pistas: placa quase caída, lápide, página de diário, lanterna quebrada na capela e três riscos em três construções. Os textos estão nos próprios objetos ou abrem com **Ler**, de perto.
- Sem som, marcador, missão, aviso ou registro.

## Como testar
1. Carreira: caminhe pela estrada ao norte da fazenda, para oeste, e entre na trilha. A placa fica na entrada.
2. Toque em **Ler** junto da placa, da lápide (atrás da capela, a oeste) e da mesa na ruína a oeste.
3. Entre na capela e nas casas. Tente atravessar uma parede a pé e de trator.
4. Sandbox: derrube uma construção com uma máquina, salve e reabra.

## Regras técnicas
- Planta, colisão e textos: `old-village-001.js`. Modelo: `old-village-model-001.js`.
- Tudo cabe na reserva de raio 12 do mapa. Estradas e lotes não mudaram.
- Save: campo opcional `oldVillage`. Em save anterior, a construção que cairia sobre campo, obra ou veículo não é erguida.
- Desempenho: malhas unidas por construção, menos de 48 mil triângulos no total. Detalhes pequenos só aparecem de perto e o conjunto some a 120 células.

## Verificação
- Testes automáticos: `tests/old-village.mjs` cobre reserva, sobreposição, acesso a pé, colisão, textos e peso do modelo. Os testes de entrada cobrem leitura na Carreira, demolição e save antigo no Sandbox.
- Navegador simulado em tela de celular: sem erros.
- **Falta conferir em Android real:** fluidez dentro do povoado.

## Em aberto
- A data na lápide, 11 de julho de 1957, foi escolhida aqui porque o texto-base não traz uma.
- A placa e a entrada do laboratório do Projeto Éter saíram na [LAB 0.1.134](REMOCAO-ETER-0.1.134.md).
