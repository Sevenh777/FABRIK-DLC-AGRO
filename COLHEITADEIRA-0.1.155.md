# LAB 0.1.155 — Colheitadeira SET7

A máquina substitui o modelo anterior na Carreira e no Sandbox, mantendo a compra, as culturas existentes, a capacidade por campo e o alcance da descarga. O atalho de teste `?visita=colheitadeira` usa o campo salvo ou o primeiro disponível no Sandbox sem interromper ajudantes.

## Operação

Ligue o motor. Em Menu, baixe a plataforma para colher avançando. Em Máquina, controle os faróis, o giroflex, o pisca-alerta e o tubo. Ré e freio acendem automaticamente. Para soltar, pare com a plataforma erguida e sem descarga em andamento. Recue para afastar a máquina e avance alinhado para reengatar. Os ajudantes precisam da plataforma instalada para iniciar uma safra.

A única plataforma é a de cereais. A referência de carroceria trazia bicos de milho. Para o trigo, usamos divisores nas pontas, molinete de seis barras, faca oscilante e caracol com espirais opostas. Não há bloqueio novo de culturas até existirem outras plataformas.

## Arquivos e compatibilidade

- grain-header-001.js define o acoplamento e a geometria da plataforma. combine-model-001.js reúne carroceria, rodas, iluminação, silo, descarga e palha.
- agro.js e index.html integram os comandos e a colheita. agro.webmanifest acompanha a versão.
- O campo opcional parkedGrain guarda a posição da plataforma solta. Saves sem esse campo iniciam com a plataforma montada.
- tests/combine.mjs e tools/test-sandbox-entry.mjs verificam animações, descarte de objetos, controles, save e reengate. tools/test-career-entry.mjs acompanha a versão.

## Limites

A transferência de estoque continua instantânea na confirmação da entrega. A animação representa o esvaziamento. A palha é visual e temporária. O modelo e a grade somam 7.399 triângulos em 16 lotes pelo contador do modelo, com instâncias de palha e grãos. A marca de solo de disponibilidade é separada. A validação em navegador e os testes simulados não medem desempenho em um Android físico.

A suíte completa passou com 441 testes. Após o ajuste da geometria da pilha de grãos, os quatro testes específicos passaram novamente. Conferência de abertura no Chromium e vídeo em cena de demonstração com o próprio modelo.
