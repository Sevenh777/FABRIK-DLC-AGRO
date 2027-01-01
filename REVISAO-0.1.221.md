# LAB 0.1.221 — Revisão com mini puzzle na oficina

Versão anterior: LAB 0.1.220. Branch: `feat/revisao-oficina`. Vale só na Carreira.

Teste: [abrir já na oficina, numa partida separada](https://sevenh777.github.io/FABRIK-DLC-AGRO/index.html?modo=carreira&visita=oficina). O UTV e o trator médio já estão no pátio.

## Como fazer
1. Pare o veículo no pátio, desça e toque em **Oficina**.
2. Em **Revisar**, escolha a máquina. A câmera vai até a bancada.
3. Faça as duas etapas tocando direto nas peças.

### 1. Troca de óleo
Solte o bujão, espere o óleo velho escorrer, feche e segure o galão até o nível ficar no verde. Pôr óleo com o bujão aberto faz o óleo novo ir embora. Se passar do verde, o bujão tira o excesso.

### 2. Aperto da roda
Segure uma porca e solte com a barra no verde. Cada porca puxa a roda para o seu lado: apertar a vizinha entorta, e é preciso achar a ordem que mantém a roda reta. São de 4 a 8 porcas, conforme a máquina.

No teclado: setas escolhem a peça, E segura, Esc sai.

## O que o jogador ganha
- A máquina revisada paga **metade** na conta da fazenda pelas próximas **3 contas** (cerca de 1 hora de jogo).
- A revisão não custa dinheiro. Não fazer não tem punição, e errar só obriga a refazer o passo.
- Quando vence, o aviso da conta diz qual máquina precisa de revisão.
- Com duas unidades do mesmo modelo, cada uma tem a sua revisão.

| Máquina | Conta normal | Revisada |
|---|---|---|
| Trator médio | R$ 19 | R$ 10 |
| UTV | R$ 72 | R$ 36 |
| Q4 | R$ 186 | R$ 93 |
| BRASA X6 | R$ 372 | R$ 186 |

## Modelos
Feitos no Blender: motor no cavalete com visor de nível, bujão, bacia e galão; roda com porcas e chave de torque. A cor da roda e da tampa do motor segue a máquina. Tratores de esteira mostram a roda motriz dentada. As peças que se mexem são separadas, com pivô próprio.

## Saves
Campo novo e opcional: `serviced`. Partidas antigas abrem normalmente, sem nenhuma máquina revisada.

## Arquivos
Novos: `service-job-001.js` (regras e balanceamento), `service-view-001.js`, `modelos/revisao.js`, `tests/revisao.mjs`. Alterados: `agro.js`, `agro.css`, `index.html`, `farm-upkeep-001.js`, `tools/test-career-entry.mjs`.

## Testes
- Regras: todos passaram, com 6 novos. Um deles percorre todas as ordens aceitas e confirma que a roda nunca fica sem saída.
- Entradas: as 10 passaram.
- Navegador: revisão completa com toque simulado, deitado e em pé, e outra completa só pelo teclado.
- Não testado: celular real e quadros por segundo.

## Limitações
- O avião fica fora: ele não chega à oficina. O trator velho, a bicicleta e os implementos também, porque não têm essa revisão.
- A roda e o motor são os mesmos para todas as máquinas; mudam a cor e o número de porcas. Na moto, a roda parece grande demais.
- Sair no meio recomeça a revisão.
- Sujar e lavar os veículos ainda não existe.
