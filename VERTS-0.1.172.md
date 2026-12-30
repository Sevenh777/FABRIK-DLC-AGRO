# Concessionária Verts — LAB 0.1.172

## Como visitar

Na [Carreira](./index.html?modo=carreira), escolha **Comércio → Concessionária Verts**. A câmera enquadra o pátio. Use **Caminhar** e siga o marcador. Há uma passagem a pé atrás da oficina e um portão largo na estrada ao sul.

No mapa inicial, o destino fica em **(72, 135)**, a 40 células do início e 141 do Mercado Agrícola em linha reta. O terreno ocupa 30 × 24 células. A entrada de cinco células alcança a via pública. O GPS da Raptor usa o novo destino.

Para ver o conjunto sem alterar as partidas principais, abra a [visita no Sandbox](./index.html?visita=verts). O link usa uma gravação própria. Toque em **Caminhar** para entrar no pátio. As compras com dinheiro da safra ficam na Carreira.

## Exposição e compras

As 12 vagas incluem dez veículos, uma carretinha e a vaga amarela de retirada. O canteiro central apresenta o arado, a semeadeira e a adubadora líquida do FABSE7 e do Q4. Cada peça utiliza a geometria de jogo na escala de uso. O mostruário fica fora da simulação de frota, dano e engate.

Aproxime-se de um modelo e use a inspeção para ver os detalhes. No salão, o balcão oferece o primeiro trator, a colheitadeira e o catálogo. Os preços, requisitos e implementos que acompanham cada trator foram mantidos. A entrega do primeiro SET7 dá preferência à vaga amarela e procura outro ponto livre se ela estiver ocupada. A colheitadeira continua junto ao campo e o avião na pista.

A fachada combina madeira, verde e alvenaria. O azul, o dourado e a iluminação verde-clara do atendimento retomam a paleta da Vértice Robótica. A oficina possui duas baias cenográficas. O serviço de reparo já existente continua no menu do Sandbox.

## Saves e mapa

O jogo lê as posições físicas já salvas e libera os veículos antes guardados. Preserva a carga do caminhão e o estado de trânsito da colheitadeira. O reset do MECA procura espaço livre na estrada da Verts e conserva a alternativa perto do início. O terreno da garagem antiga fica livre.

O jogo procura o lote salvo ou o terreno ao sul, depois mais dois terrenos ligados à estrada. Se os três estiverem ocupados em uma partida antiga, a Carreira mantém o balcão de compra e o Sandbox fica sem o pátio. O jogo respeita campos, construções e alterações do terreno.

## Arquivos e validação

- `verts-site.js` define terrenos, acesso, vagas e colisões. `verts-model.js` monta o prédio, a oficina e o pátio. `verts-stock.js` agrupa as peças estáticas de cada máquina e preserva vidros e telas.
- `agro.js`, `index.html`, `agro.css` e `agro.webmanifest` integram mapa, menus, compras, versão e saves. Os módulos da antiga garagem foram retirados.
- `tests/verts.mjs`, `tests/vehicle-menu.mjs` e os roteiros de entrada, Q4, Sandbox e terraplanagem em `tools/` cobrem acesso, escala, compra, entrega, migração e retomada.
- Inspeção visual em Chromium com WebGL por software, em quatro vistas da cena. A suíte automatizada usa tela simulada. A fluidez, o toque e a legibilidade no Android físico ainda precisam de teste.
