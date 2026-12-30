# LAB 0.1.178 — Fazendeiro novo e ferramentas de mão em terceira pessoa (Etapa 1)

[Abrir o campo de teste](./index.html?visita=fazendeiro): trigo maduro para a foice, trigo novo para o regador, terra arada para as sementes e grama livre para a enxada. Usa uma partida própria, separada do Sandbox e da Carreira.

## Testar no celular antes da `main`
1. Abrir https://raw.githack.com/Sevenh777/FABRIK-DLC-AGRO/feat/fazendeiro-animado/index.html?visita=fazendeiro
2. Tocar em **Open the page** no aviso do site (é a própria branch, servida por um site gratuito de terceiros).
3. **Menu → Usar foice** e andar no trigo maduro. Para trocar: **Menu → Ferramenta** e depois **Usar**.

A partida fica guardada só nesse endereço, separada da publicada. Trocando o final por `?modo=carreira`, dá para testar a Carreira desde a abertura. O endereço foi aberto em Chromium e carregou o modelo novo.

## O que mudou
- **Personagem a pé:** modelo novo com esqueleto, na Carreira e no Sandbox. Parado, andar e correr se misturam conforme o chão percorrido, para o pé não deslizar. O pulo toca uma vez e amortece ao pousar.
- **Ferramentas:** enxada, saco de sementes, foice com feixe e regador ficam na mão dele, em terceira pessoa. Em movimento, as pernas correm e o tronco trabalha. Parado, o corpo inteiro faz a ação.
- **Câmera:** usar a ferramenta não força mais a primeira pessoa. Quem escolheu a primeira pessoa continua nela, com as ferramentas de antes. A visão dentro da casa e o desvio de obstáculos não mudaram.
- **Água:** as gotas saem do bico do regador só quando há água e ele está sobre a lavoura.
- **Segurança:** o modelo carrega em paralelo, sem segurar a abertura. Enquanto carrega, ou se falhar, vale o fazendeiro anterior, com as ferramentas em primeira pessoa.

Moto e abertura continuam com o modelo antigo até a aprovação da Etapa 2.

## Decisões técnicas
- Com as pernas em pé, a foice e a enxada ficavam altas, porque a inclinação do golpe vem do quadril. A coluna repõe essa inclinação (`fazendeiro-animado-001.js`).
- `semear` já inclui a passada, mas ela foi feita para 0,42 célula por segundo; a 3,1 as pernas ficariam aceleradas demais. Correndo, as pernas usam `correr` e os braços lançam uma vez a cada duas passadas. Parado, ele não marcha no lugar.
- Fora do campo da Carreira ele só carrega a ferramenta, sem golpear o ar.
- O regador só aparece no Sandbox dentro da visita de teste. O Sandbox comum continua sem rega manual.

## Arquivos
- Novos: `fazendeiro-animado-001.js`, `modelos/fazendeiro.glb` (1,7 MB), `modelos/ferramentas.glb` (0,3 MB), `tests/farmer-animated.mjs`, `tools/test-farmer-entry.mjs`, `tools/test-farmer-career.mjs`, `tools/glb-node.mjs`.
- Alterados: `agro.js`, `index.html`, `agro.webmanifest`, `tools/sandbox-harness.mjs` e os testes de entrada (versão), `README.md`, `PROXIMA-TAREFA.md`.

## Saves
Nenhum campo novo. Câmera, animação e ferramenta na mão não são gravadas. Regras de cultivo, tempos, preços e a velocidade a pé (3,1) não mudaram.

## Testes
- **Passaram:** todos os testes de regras (`tests/*.mjs`), incluindo 7 novos com os GLB reais (altura, deslize do pé, altura das lâminas, água, pulo, falha de carga), e as entradas da Carreira, do Sandbox, compacto, Q4, BRASA e estrada.
- **Novos roteiros com o jogo inteiro:** GLB ausente, GLB atrasado, troca de câmera com a ferramenta ativa, guardar a ferramenta, entrar e sair de veículo, abertura até o jogo e regador vazio.
- **Falha que já existia na `main`:** `tools/test-earthworks-flow.mjs` para na linha 779 (o trator não avaria mais a moto estacionada). Acontece igual na 0.1.177. Pulando só esse bloco, as duas versões passam pelo trecho das ferramentas de mão e param juntas na linha 921, que depende da mesma moto; as linhas 922 a 1029 não rodaram em nenhuma das duas. Não foi corrigida aqui por estar fora do pedido.
- **Navegador (Chromium, 844×390, toque simulado):** menu, foice, analógico, câmera, pulo, guardar, abertura da Carreira e jogo sem os GLB. Nenhum erro de página.
- **Custo no mesmo ponto do mapa:** o personagem passou de 3.288 para 7.091 triângulos e de 13 para 3 chamadas de desenho. A animação custa cerca de 0,1 ms por quadro com a CPU limitada a um quarto. O tempo por quadro, com vídeo por software, ficou igual dentro da variação (70 a 74 ms antes, 67 a 69 ms depois). Isso não mede FPS de celular.

## Limitações
- Não testado em celular real: fluidez, aquecimento, toque e tempo de carga em rede móvel.
- Com a câmera atrás, o corpo cobre boa parte da enxada e da foice quando ele corre para a frente. De lado aparecem bem.
- Arar e colher a 3,1 por segundo é rápido para o golpe: a enxada bate uma vez a cada cinco células, embora cada célula pisada seja arada na hora, como antes. Depende da decisão do proprietário.
