# LAB 0.1.179 — Um golpe por célula

[Abrir o campo de teste](./index.html?visita=fazendeiro) · continua a [Etapa 1 do fazendeiro novo](FAZENDEIRO-FERRAMENTAS-0.1.178.md). Pedido do proprietário depois de testar a 0.1.178.

## Testar no celular antes da `main`
1. Abrir https://raw.githack.com/Sevenh777/FABRIK-DLC-AGRO/f6f3a1f0a7183d6cf63ae8a91e14ea23944b32c7/index.html?visita=fazendeiro
2. Tocar em **Open the page**. No alto deve aparecer **LAB 0.1.179**. Este link é fixo neste envio, porque o link da branch ainda entregava a 0.1.178 guardada pelo site. Foi aberto em Chromium e carregou a versão nova.
3. **Menu → Usar foice**: parado na grama, ele só segura a foice. Ao entrar no trigo, para e corta uma célula por vez.

## O que mudou
- **Defeito corrigido:** com a ferramenta ligada, ele repetia o golpe sem parar, mesmo fora do trabalho. Agora só há golpe quando existe célula a trabalhar. No resto do tempo ele carrega a ferramenta.
- **Um golpe por célula:** ao entrar na célula ele para, faz um ciclo inteiro da animação e só então segue. A terra muda no instante do golpe. Segurar o analógico basta: ele anda sozinho até a próxima célula.
- **Vale para as quatro ferramentas**, na Carreira e no Sandbox, em primeira e terceira pessoa e também com o modelo antigo. Assim a câmera não vira atalho para trabalhar mais rápido.
- **Durante o golpe** dá para girar a câmera, mas não andar nem pular. Guardar a ferramenta antes do golpe cancela, e a célula fica como estava.

## Tempo
| Trabalho | Ciclo | A célula muda em | Campo 4×6 da Carreira |
|---|---|---|---|
| Arar | 1,6 s | 0,98 s | 46 s |
| Semear | 0,87 s | 0,45 s | 28 s |
| Regar (até 9 células por vez) | 2,8 s | 1,3 s | 47 s |
| Colher | 2,4 s | 1,1 s | 65 s |

Tempos do campo medidos no jogo simulado, com um percurso em vaivém e sem contar a ida ao poço. Só caminhar esse percurso leva perto de 8 s, que era o tempo de cada trabalho até a 0.1.178. A velocidade de andar (3,1) não mudou. Os tempos ficam em `TOOLS` (`time` e `hit`), em `fazendeiro-animado-001.js`; `time` acompanha a duração da animação.

## Decisões técnicas
- Antes do golpe, o jogo pergunta à lavoura se a célula mudaria (`dry`), sem alterar nada nem gastar sementes. As regras de cultivo são as mesmas.
- `semear` foi mantido em vez de `plantar` (ajoelhado, 3 s): o campo 4×6 passaria de 28 s para cerca de 80 s.
- Entre os golpes, a foice é levada com o tronco em pé, porque o início da animação de colher é muito curvado.

## Arquivos
- Novo: este relatório.
- Alterados: `agro.js`, `fazendeiro-animado-001.js`, `agriculture-001.js` (só a consulta `dry`), `index.html`, `agro.webmanifest`, `README.md`, `PROXIMA-TAREFA.md`. Em `farm-helpers-001.js`, `agro-logistics-visual-001.js`, `combine-unload-001.js` e `combine-drive-001.js` mudou só o número de cache.
- Testes: `tests/farmer-animated.mjs`, `tools/sandbox-harness.mjs`, `tools/test-farmer-entry.mjs`, `tools/test-farmer-career.mjs`, `tools/test-career-entry.mjs`, `tools/test-sandbox-entry.mjs`, `tools/test-earthworks-flow.mjs`.

## Saves
Nenhum campo novo. O golpe em andamento não é gravado: se o jogo fechar antes do corte, a célula continua como estava e nenhuma semente ou água é gasta.

## Testes
- **Passaram:** todos os testes de regras (`tests/*.mjs`) e as entradas da Carreira, do Sandbox, compacto, Q4, BRASA, estrada e as duas do fazendeiro.
- **Novos casos:** parado com a ferramenta não golpeia; preso no lugar pelo ciclo exato; corte no instante marcado; célula pronta não repete; guardar antes do golpe cancela; última célula termina o gesto; água só durante o golpe; modelo antigo no mesmo ritmo.
- **Falha que já existia na `main`:** `tools/test-earthworks-flow.mjs` para na linha 779 (o trator não avaria a moto estacionada). As duas safras à mão que vêm antes passam. Pulando o bloco da moto em cópia temporária, passa também o trecho das ferramentas do Sandbox e para na linha 921, que depende da mesma moto; dali em diante não rodou.
- **Navegador (Chromium, 844×390, toque simulado):** foice, analógico, troca de câmera, guardar e jogo sem os GLB, sem erros de página além dos GLB bloqueados de propósito.

## Limitações
- Não testado em celular real nesta versão.
- Com a câmera atrás, o corpo ainda cobre boa parte da enxada e da foice. De lado aparecem bem.
- Em campos grandes o trabalho à mão fica bem mais longo. É a intenção, mas o ponto certo depende de o proprietário jogar o começo da Carreira.
