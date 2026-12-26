# FABRIK Agro — LAB 0.1.145 · SET7 JFB-01

Base: LAB 0.1.144 (`b546fde`), branch `experimental/meca-jump-fire`. Habilidade exclusivamente fictícia do Sandbox. Sem sons novos.

## Como testar
Entre no MECA, abra Menu → Equipar núcleo JFB-01. Toque em Jump Fire Blast (E no teclado). O núcleo traseiro pulsa durante a carga; o MECA salta mais alto, flexiona assimetricamente as pernas e pousa apoiando o punho. O superpulo comum continua no botão Superpulo. Uma onda ígnea circular se expande, limpa os objetos atingidos e forma uma cratera rasa no local do pouso. A limpeza é persistente. Use uma partida de teste.

## Arquitetura
- `meca-fire-001.js`, `meca-fire-model-001.js`: ciclo visual, anel animado sobre o terreno, núcleo e brilho sem luzes dinâmicas.
- `meca-001.js`, `meca-model-001.js`, `meca-grip-001.js`: perfil fictício de salto, evento único de impacto, IK da pose, punho, equipamento, integração com o superpulo existente.
- `agro.js`: integração compartilhada com a limpeza do V-01, sem alterar outras máquinas; controles e isolamento Sandbox.
- `granular-earth-001.js`: cratera editável com redistribuição de parcelas de solo, sem alterar o formato do save.
- `index.html`, `agro.webmanifest`, documentação e testes: versão/cache e controles.

## Testes realizados
- Unidade: equipamento e estado restritos ao Sandbox, alcance circular das células sem duplicação, salto mais alto, um impacto, punho próximo ao chão, superpulo normal sem onda, cancelamento e cratera que conserva a quantidade de solo e reabre no save.
- Entrada simulada: equipar JFB pelo menu, acionar habilidade, aterrissagem, onda visível, limpeza de árvore/veículo/estrutura, cratera e persistência. Nenhuma partida real foi lida ou modificada.
- Limites: geometria/DOM e lógica verificados em Node; aparência e fluidez em telefone físico ainda pendentes. Terreno sujeito ao sistema existente de água e estabilização de taludes; obstáculos não removíveis podem limitar a cratera. Carreira preservada.
