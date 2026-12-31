# LAB 0.1.184 — Otimização de renderização do Agro

**Base:** LAB 0.1.183 (main d1ceca2). Escopo: renderização e buffers visuais, sem mudança de regras, física, controles, preços, progressão ou formato de save.

## Alterações
- `render-batches-001.js`: agrupa temporariamente malhas opacas de veículos estacionados por material, atributos, camadas e sombras. A geometria mantém posições, normais, UVs e cores originais. Vidros, instâncias e malhas animadas/alteradas ficam no caminho original. As malhas-fonte são restauradas após cada desenho, inclusive em caso de erro. Mudança de pose, visibilidade, geometria/avaria ou material invalida o cache; a estabilidade de dois quadros é exigida antes de agrupar novamente.
- `agro-logistics-visual-001.js`: usa geometria compartilhada da esteira diretamente ao montar instâncias; redes com pelo menos 128 peças ganham lotes espaciais de 32 células (culling por frustum) e geometria já existente de distância, com histerese de 44/52 unidades a partir do limite do lote. A esteira próxima continua completa. Cargas paradas não reenviam matrizes à GPU; os intervalos ativos são atualizados.
- `environment-agro.js`: reutiliza a amostragem determinística de densidade da vegetação, escreve matrizes simples de sombras de contato diretamente e envia somente o trecho usado dos buffers. Colisões, árvores derrubadas, relevo, umidade, água e padrões gráficos continuam os mesmos.
- `graphics-001.js`: mantém todos os presets e efeitos. Textura de profundidade só quando AO ou raios precisam; alvos dos raios permanecem estáveis quando o sol entra/sai da tela. O céu evita calcular iluminação das nuvens onde não há nuvem.

## Medições locais
Em Chromium/WebGL por software, Verts (Sandbox), configuração Clássica, viewport 915 × 412: alternância do agrupamento de veículos na **mesma cena congelada**, sem mover a câmera ou trocar estado/modelos.

| Métrica | Agrupamento desligado | Ligado | Mudança |
|---|---:|---:|---:|
| Chamadas de desenho por quadro | 1.003 | 659 | -34,3% |
| Triângulos da cena submetidos | 529.446 | 531.922 | +0,5% |

O agrupamento troca um pouco de culling individual por menos submissões. Não reduz a geometria dos veículos. Tem custo de memória de cache e de reconstrução quando a pose muda.

Teste de estresse sintético, rede de 4.816 esteiras (sem alterar saves do jogo), câmera de perspectiva fixa:
| Métrica | 0.1.183 | 0.1.184 |
|---|---:|---:|
| Mediana de reconstrução visual da rede (Node/Three.js) | 556,2 ms | 52,0 ms |
| Triângulos das estruturas visíveis | 924.672 | 371.072 |
| Chamadas das esteiras estáticas | 2 | 40 |

A partição aumenta as chamadas da própria rede extensa, mas deixa de entregar ao GPU 60% de triângulos que ficavam fora do enquadramento ou distantes. Reduções de tempo, chamadas ou triângulos não equivalem diretamente a ganho de FPS, especialmente em um aparelho com GPU diferente. O teste de rede é reproduzível em `tools/benchmark-logistics.mjs`.

## Verificação
- Testes de regressão dedicados: agrupamento e restauração, posição das peças, sombras, visibilidade, alteração de geometria, retorno à renderização original; rede particionada, detalhe próximo, contagem e atualização das cargas.
- Entrada real no navegador local: Verts (Clássica), screenshot de conferência, e Carreira (Média, céu realista, sombras e bloom) sem erro de JavaScript/WebGL observado. Teste feito com renderização por software, não em Android.
- Suíte existente de simulação (ver resultado do PR). O roteiro longo `tools/test-earthworks-flow.mjs:779` falhou na asserção do trator que deve avariar a moto estacionada, exatamente o teste cuja falha preexistente está documentada em [LAB 0.1.182](PESO-IMPLEMENTOS-0.1.182.md). A execução da base também falhou; não alteramos colisões ou teste de avaria.
- Não foram alterados dados de partida, chaves de Carreira/Sandbox nem opções de qualidade. Falta validar FPS, aquecimento e fluidez de condução no Redmi Note 10 Pro real.

Próximo teste recomendado: Carreira, Sandbox na Verts, ar e plantação próximos, e uma rede de esteiras extensa. Comparar FPS com o mesmo preset, resolução, posição da câmera e limite de FPS.
