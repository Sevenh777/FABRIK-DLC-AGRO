# FABRIK Agro — instruções permanentes

DLC do FABRIK, em repositório próprio desde a LAB 0.1.126 (antes: pasta `laboratorio-agro/` do repositório FABRIK). HTML + JavaScript (módulos ES) + Three.js 0.160.1, sem etapa de build.
Leia este arquivo e `PROXIMA-TAREFA.md`; depois abra **só** o que a tarefa exigir.

## Limites
- Branch base: `main`. Trabalhe em outra branch; a `main` só recebe versão testada e autorizada. Não altere o repositório do FABRIK 2D/3D a partir daqui.
- Não mesclar, publicar nem iniciar outra tarefa sem autorização do proprietário. Não adicionar sons sem autorização.
- Preservar sistemas existentes, compatibilidade dos saves e a separação entre Carreira e Sandbox.

## Economia de leitura
- `README.md` (92 KB) é histórico: use `grep -n "### LAB 0.1.1"` e leia só a seção necessária. Seções antigas citam modos já desativados.
- `agro.js` (344 KB, ~5.100 linhas): localize com `grep -n "^function nome"` e leia o trecho. Nunca abra inteiro.
- `mapa-fabrik.json` é gerado: não abrir.
- Não repetir auditorias gerais.

## Onde fica cada coisa
| Assunto | Arquivos |
|---|---|
| Integração, interface, câmera, save, laço (`boot`, `loop`, `save`, `mapTap`, `showPanel`) | `agro.js`, `index.html`, `agro.css` |
| Mundo e chave-base do save | `agro-world.js`, `environment-agro.js` |
| Fazendeiro na água: nado, vadear, respingos | `fazendeiro-nado-001.js`; `canRoam`, `footWater`, `waterStep` em `agro.js`; `riverBed` em `environment-agro.js` |
| Mapa: aba, minimapa, mapa grande e destino | `farm-map-001.js`; `updateMiniMap`, `showFarmMap`, `mapPlaces` em `agro.js` |
| Menu principal e a pé | `<header id="hud">` e `#farmLinks` em `index.html`; `syncMenu`, `setQuickMenu`, `panelGroup`, `vehicleGroup` em `agro.js`; avisos no mapa: `announce`; fim de `agro.css` |
| Gráficos: opções, painel, luz, sombras, céu e efeitos | `graphics-settings-001.js`, `graphics-panel-001.js`, `graphics-001.js`; `showGraphics`, `graphicsFrame` em `agro.js` |
| Cultivo e campos | `agriculture-*`, `crop-stages-001.js`, `farm-helpers-001.js` |
| Carreira: economia, cabana, objetivos | `campaign-*`; funções `campaign*` em `agro.js` |
| Carreira: terras e lotes | `campaign-lands-001.js` (regras), `campaign-lands-visual-001.js` (malha no mapa); `openLands`, `landCheck` em `agro.js` |
| Concessionária, vagas e compra no pátio | `verts-site.js` (vagas), `verts-model.js`, `verts-stock.js`; `buyOnLot` e `syncVertsOffer` em `agro.js` |
| Esteiras, silo, depósito, moenda, prensa | `agro-logistics-001.js`, `agro-logistics-visual-001.js`; funções `*Logistics*` em `agro.js` |
| Implementos e engate | `farm-implement*`, `implement-helper-001.js`, `auto-hitch-001.js`, `compact-tractor-*`, `compact-implements-001.js` (modelos) |
| Implementos avulsos da Carreira (preço, save, migração) | `implement-stock-001.js`; `createFabPool` em `fabse7-hitch-001.js` |
| Mais de uma unidade do mesmo veículo | `fleet-spares-001.js`; `swapUnit` e `restockVerts` em `agro.js` |
| Terraplanagem e solo | `earthworks-001.js`, `granular-*`, `soil-contact-001.js`, `heavy-ground-001.js` |
| Aspersor da Carreira: retrátil, sem colisão, pode ficar no campo | `isFlush` em `agro-logistics-001.js`; `logisticsBlock` e `sprinklerTraffic` em `agro.js`; rega em `agriculture-001.js` |
| Rios e irrigação | `river-trial-*`, `irrigation-map-001.js`, `sandbox-hydrology-001.js` |
| Venda de usados e desmonte: valores e travas | `used-market-001.js`; bloco “Oficina agrícola” em `agro.js` |
| Oficina: lugar no mapa, colisão e modelo | `workshop-view-001.js`, `modelos/oficina.js` |
| Revisão na oficina: regras, desconto e validade | `service-job-001.js`; bloco “Revisão na oficina” em `agro.js` |
| Revisão: bancada, câmera e modelo | `service-view-001.js`, `modelos/revisao.js` |
| Menu inicial: telas, botões e quando aparece | `title-screen-001.js`, script curto no começo do `index.html`, bloco "Menu inicial" do `agro.js` e do `agro.css`, imagens `modelos/tela-*.webp` |
| Faces coladas que piscam (z-fight) nos modelos | `tools/coplanar-faces.mjs`, teste `tests/veiculos-sem-piscar.mjs`; incluir ali todo veículo novo |
| Pescaria: pose das mãos, cotovelos e vara | `pesca-visual-001.js` (`READY`, `FIGHT`, `LIFT`, `SHOW`, `ELBOW`) |
| Dia e noite: duração, horas, noites contadas e cores | `day-cycle-001.js`; bloco “Dia e noite” em `agro.js` |
| Noites da Carreira: regras, modelo e animação | `night-figure-001.js`, `night-figure-model-001.js`, `modelos/vulto.js`; `updateNightFigure` em `agro.js` |
| Objeto na cabana: regras, modelo e tela de perto | `keepsake-001.js`, `keepsake-view-001.js`, `modelos/caixa-antiga.js`, `modelos/foto-antiga.webp`; `updateKeep` e `holdKeep` em `agro.js` |
| Noites na mata da Carreira: regras, modelo e postura | `night-caller-001.js`, `night-caller-model-001.js`, `modelos/palido.js`; `updateNightFigure`, `guardScene` e `turnToScene` em `agro.js` |
| Amanhecer na cabana (Carreira): regras, gestos, passagem da luz e marcas que ficam | `dawn-visit-001.js`, `dawn-visit-view-001.js`, `modelos/morador.js`; `stirDawn` e `updateDawn` em `agro.js` |
| Postes com lanterna na mata: regras, modelo e luz | `lantern-post-001.js`, `lantern-post-view-001.js`, `modelos/marco-lanterna.js`; `placePosts`, `workPost` e `drawPosts` em `agro.js` |
| Lua, estrelas e luz da noite (lanterna, farol e cômodo) | `night-sky-001.js`, `night-lamp-001.js` |
| Material sem luz própria (MeshBasic e parecidos) | registrar com `unlit()` de `unlit-001.js`, senão brilha à noite |
| Marcas da madrugada | `night-marks-001.js`; sem aviso, menu nem explicação em texto do jogo ou relatório |
| Sujeira e lavagem: taxas, preço, grade e contagem | `grime-001.js`; bloco “Sujeira e lavagem” em `agro.js` |
| Barro na lataria e brilho molhado | `grime-view-001.js` |
| Posto de lavagem, lavadora, jato e respingos | `wash-view-001.js`, `modelos/lavagem.js` |
| Contas da fazenda: valores, cobrança e atraso | `farm-upkeep-001.js`; bloco “Contas da fazenda” em `agro.js` |
| Mural de encomendas (pedidos, prazo, confiança), preço que varia e cartão do mural | `order-board-001.js` (regras), `market-prices-001.js`, `order-board-view-001.js` (papéis e câmera), `modelos/mural.js`; bloco “Mural de encomendas” em `agro.js` |
| Pesca: regras, peixes e preço por quilo; modelos dos peixes; vara, linha, boia e poses | `pesca-001.js`, `pesca-peixes-001.js`, `pesca-visual-001.js`; `updateFishing` em `agro.js`; cesto em `campaign-001.js` |
| Animais: rotina, alerta e fuga; modelo e animação | `animals-001.js`, `animals-model-001.js`, `modelos/animais.js`, `modelos/onca.js`; `updateAnimals` em `agro.js` |
| Bicicleta: condução, modelo e ciclista | `bicycle-001.js`, `bicycle-model-001.js`, `modelos/bicicleta.js`; `parkBicycle` em `agro.js` |
| Madeira dos menus | bloco "Madeira dos menus" no `agro.css` (cor do botão pela variável `--tabua`), `modelos/menu-tabuas.webp`, `menu-moldura.webp` e `menu-botao-*.webp`; não escrever `border:` nesses botões (apaga a tábua) |
| Trigo, milho e canola: modelo, densidade, amadurecimento, vento e passagem | `crop-visual-001.js`, `modelos/trigo.js`, `modelos/milho.js`, `modelos/canola.js` |
| Cabana: casca, porta, móveis, ferramentas e baú | `cabin-model-001.js`, `modelos/cabana-casca.js`, `modelos/cabana-interior.js`; medidas e colisões em `CABIN` e `houseBlocks` (`campaign-arrival-001.js`) |
| Caminhão velho da chegada: modelo e quebra | `old-truck-001.js`, `modelos/caminhao-velho.js`; cena em `campaign-home-model-001.js` e tempos em `campaign-arrival-001.js` |
| Máquinas | `<máquina>-001.js` (regras) e `<máquina>-model-001.js` (3D): `excavator`, `backhoe`, `grader`, `meca`, `utv`, `trail-bike`, `ranger-raptor`, `garage` |
| Sandbox: demolição, árvores, frota, reboque | `sandbox-*` |

`base-3d/` guarda cópias dos arquivos do FABRIK 3D que o Agro usa (esteiras, estradas, cenário). São independentes do original: se faltar uma peça, copie só ela e suas dependências, adapte e teste. O gerador do mapa ficou no repositório FABRIK.

## Modos e saves
- Abertura padrão ou `?modo=carreira` → `fabrik.agro.lab.save.v1.career`. `?modo=sandbox`, links legados de Campanha, Rios e Cooperativo e visitas de teste do Sandbox → `fabrik.agro.lab.save.v1.sandbox`. Backup: mesma chave + `.previous`.
- Não ler, migrar nem sobrescrever as chaves antigas (`...save.v1`, `.campaign`, `.rios`).
- Em `agro.js`, a Carreira é `isCampaign`. Rios e Cooperativo são modos arquivados, sem acesso no jogo; o código permanece e é testado.
- Campos novos no save devem ser opcionais: partidas antigas precisam abrir.

## Design
- Celular primeiro: controles intuitivos, interface limpa, desempenho.
- Low poly com materiais variados, proporções coerentes e articulações convincentes. Máquina nova: peças móveis separadas do corpo, com hierarquia e pivôs.
- Veículo novo nasce em escala real: 1 célula = 1,86 m, e o fazendeiro (0,967) tem 1,80 m. Levante altura, comprimento e largura do veículo de verdade, confira ao lado do fazendeiro e escreva as medidas no relatório.
- Sem objetos flutuantes, interseções, colisões invisíveis ou teletransporte de veículos.

## Testes
Preparar uma vez, em cópia fora do repositório (não há `package.json`; não versionar `node_modules`):

```sh
D=$(mktemp -d); git archive HEAD | tar x -C "$D"; cd "$D"
npm i --no-save --no-package-lock three@0.160.1 @dimforge/rapier3d-compat@0.19.3
```

`git archive HEAD` só leva o que está em commit; copie por cima os arquivos ainda não commitados. Suíte completa, cerca de 35 s com 4 núcleos:

```sh
node --no-warnings --experimental-vm-modules --test --test-reporter=dot tests/*.mjs tools/test-*.mjs
```

- `tools/test-career-entry.mjs`: Carreira. `tools/test-sandbox-entry.mjs`: Sandbox. `tools/test-earthworks-flow.mjs`: roteiro longo, inclui modos arquivados; reativa-os trocando a linha `const gameMode=` de `agro.js` e avisa se ela mudar.
- Usam tela simulada: não provam aparência nem desempenho em aparelho real. Diga isso no relatório.

## Ao entregar uma mudança funcional
1. Subir a versão em `index.html` (título e `labVersion`), `agro.js` (três textos `LAB 0.1.x` e todos os links `v=0...`: `grep -n "v=01" agro.js`), título do `README.md`, `start_url` de `agro.webmanifest` e nos testes de entrada.
2. Subir `?v=` de `agro.js` e `agro.css` em `index.html` se mudaram, e de cada módulo alterado em **todos** os arquivos que o importam.
3. Acrescentar seção curta no `README.md`, atualizar `PROXIMA-TAREFA.md`, rodar a suíte completa e fazer commit.
4. Relatar em arquivo `.md`: versão, arquivos, testes, saves e limitações.

Mudança só de teste ou documentação não altera versão nem cache.
