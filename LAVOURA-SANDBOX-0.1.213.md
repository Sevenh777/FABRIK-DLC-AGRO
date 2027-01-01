# LAB 0.1.213 — Veículos não desfazem mais a lavoura no Sandbox

Versão anterior: LAB 0.1.212.

## O problema

No Sandbox, o peso das máquinas afunda um pouco o chão. O jogo tratava esse afundamento como escavação e devolvia a célula do campo ao estado inicial, arada ou plantada. Na Carreira esse efeito não existe.

## O que mudou

- Rodas e esteiras não afundam mais o solo dentro do campo nem na beirada dele. A lavoura fica como está, igual à Carreira.
- Fora do campo, as máquinas continuam marcando o chão.
- Escavar ou cortar o terreno de propósito (pá, escavadeira, lâmina) continua desfazendo a lavoura naquele ponto.

Partidas salvas abrem normalmente. Células que já tinham sido desfeitas precisam ser aradas de novo.

## Testes

Uma passada reta por um campo arado de 64 células, no navegador:

| Veículo | Células perdidas antes | Agora |
|---|---|---|
| Trator médio FABSE7 | 40 | 0 |
| Trator grande MK II | 40 | 0 |
| Esteiras | 40 | 0 |
| MTZ Q4 | 40 | 0 |
| BRASA X6 | 30 | 0 |
| Boreal | 28 | 0 |

Os testes automáticos novos estão em `tests/sandbox-field-traffic.mjs` e repetem a passagem em campo plantado.

## Como testar no celular

Abra [o campo de teste do Sandbox](./index.html?modo=sandbox&visita=arado), are e passe com um trator por cima.
