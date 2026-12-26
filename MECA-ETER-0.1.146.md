# FABRIK Agro · LAB 0.1.146 — Núcleo do Éter e correção JFB

Base: main LAB 0.1.145 (`b466f7a`), branch `experimental/meca-ether`.

## Núcleo E-01
- Exclusivo do Sandbox. Menu → Equipar Núcleo do Éter, depois **Sobrecarga Éter** (B no teclado).
- Núcleo violeta semelhante ao JFB, anel animado e rastro de energia enquanto o MECA se move.
- Carga de 0,65 s, ciclo ativo de 15 s, aceleração/desaceleração progressivas até 4×, recarga de 8 s. Cadência local de marcha, ré, giro, salto, braços e mecanismos dos implementos acelerada. O mundo, lavouras e outras máquinas continuam no tempo normal. Efeitos visuais já lançados seguem seu próprio ciclo.
- O núcleo usa o encaixe traseiro e pode coexistir com garra, serra e V-01. O JFB ocupa o mesmo encaixe e desativa o Éter quando equipado. O save conserva o núcleo e o implemento de braço, não uma sobrecarga em curso.

## Braço direito JFB
Reproduzido o problema da imagem enviada: após o ciclo de pouso, os eixos Y/Z definidos pela cinemática inversa permaneciam indevidamente quando apenas X era atualizado. O teste do código anterior falhou em `no lingering orientation: upper`. Agora todos os eixos retornam à pose local definida antes da interpolação. A sequência de pouso e a pose de repouso coincidem com um modelo recém-criado na mesma posição.

## Arquivos
`meca-ether-001.js` e `meca-ether-model-001.js`: núcleo e estado; `meca-001.js`, `meca-grip-001.js`, `meca-model-001.js`: tempo local e articulações; `agro.js`, `index.html`, `agro.css`: integração e controles; manifesto/cache e documentação; `tests/meca-ether.mjs`, `tests/meca-fire.mjs`, `tools/test-sandbox-entry.mjs` e `tools/test-career-entry.mjs`: regressões.

## Validação
- Corretude do ciclo, multiplicador, subpassos e colisão, compatibilidade das ferramentas e reabertura do save.
- Teste simulado da interface: o botão ativa o núcleo e a marcha fica mais de 3× mais rápida no mesmo percurso, com a serra equipada, sem avançar o relógio mundial durante a comparação.
- Teste de retorno do braço compara as articulações, após todas as fases do JFB, com a pose neutra de um modelo novo. Os engates e o superpulo normal permanecem funcionais.
- Ainda falta verificar sensação, visual e desempenho em aparelho Android real. Nenhum save pessoal foi acessado.
