# LAB 0.1.174 — Menu de gráficos

**Onde fica:** Menu → Configurações → **Gráficos**. Durante a operação (a pé ou em veículo): Menu → **Gráficos**.
Vale para Carreira e Sandbox. A mudança aparece na hora, com o jogo visível ao lado do painel.

## Qualidade geral
| Predefinição | O que liga | Indicada para |
|---|---|---|
| Clássica | O visual da 0.1.173, sem mudança | Padrão no celular |
| Leve | Luz realista, céu e sombras baixas | Primeiro teste no celular |
| Média | + sombras melhores, brilho, vento, textura do chão, cores vivas | Padrão no computador |
| Alta | + sombra de contato, raios de sol, mais vegetação, bordas 4× | Computador com placa de vídeo |
| Ultra | + sombra de contato alta, vegetação máxima, nitidez, resolução 125% | Computador forte |

Mudar qualquer opção abaixo deixa a qualidade como "Personalizada".

## Opções
- **Luz:** iluminação, posição do sol (manhã, dia, fim de tarde), sombras, sombra de contato, brilho da luz, raios de sol.
- **Cenário:** vegetação, vento nas plantas, textura do chão, ondas na água.
- **Imagem:** resolução, suavização de bordas, nitidez, cores (naturais, vivas, cinema), contador de FPS.

O céu acompanha o clima do jogo: na chuva e na tempestade, ele fecha e a luz enfraquece. A posição do sol é só visual; não existe ciclo de dia e noite.

## Proteções
- Se o jogo fechar nos primeiros segundos com gráficos realistas, a próxima abertura volta à Clássica e avisa no painel.
- Se faltar memória de vídeo com o jogo aberto, volta à Clássica. Em segundo plano, a escolha do jogador é mantida.
- Sem suporte a efeitos avançados, o aparelho mantém a luz clássica e aceita sombras e opções de cenário.

## Saves
Nenhum campo novo na partida. As preferências ficam no aparelho, em `fabrik.agro.graphics.v1`.

## Arquivos
- Novos: `graphics-settings-001.js` (opções e regras), `graphics-panel-001.js` (painel), `graphics-001.js` (luz, sombras, céu e efeitos), `tests/graphics.mjs`.
- Alterados: `agro.js`, `index.html`, `agro.css`, `agro.webmanifest`, `weather-view-agro-001.js` (calcula a luz sem escrever direto na cena), `environment-agro.js` (árvores projetam sombra) e testes de entrada.
- Nenhuma dependência nova.

## Verificação
- Suíte completa: 501 testes, nenhuma falha. Seis são novos, em `tests/graphics.mjs`, e o roteiro do Sandbox agora também usa o painel.
- Em navegador real (Chromium): cinco predefinições trocadas com o jogo aberto, sem erro de vídeo; concessionária, cabana, moto, rio, tempestade, manhã e fim de tarde conferidos por captura; painel conferido em 800×360 e 390×780.
- Clássica comparada com a 0.1.173 na mesma cena: mesmos desenhos e triângulos, sem diferença visível.

Custo por quadro (desenhos / triângulos), no pior de quatro quadros:

| Cena | Clássica | Leve | Média | Alta | Ultra |
|---|---|---|---|---|---|
| Cabana, a pé | 185 / 181 mil | 226 / 219 mil | 281 / 287 mil | 431 / 400 mil | 399 / 408 mil |
| Moto, muitas máquinas | 308 / 279 mil | 561 / 398 mil | 815 / 512 mil | 1.022 / 669 mil | 1.024 / 697 mil |

## Limitações
- **FPS e temperatura não foram medidos em aparelho real**: o navegador de teste não tem placa de vídeo. Ligar "Mostrar FPS" e testar no celular, começando pela Leve.
- As sombras cobrem a área em volta do jogador e somem aos poucos à distância.
- Os raios de sol só aparecem com o sol na tela ou perto dela; de manhã e no fim de tarde é mais fácil.
- Reflexo na água é o do céu, não o das árvores.
