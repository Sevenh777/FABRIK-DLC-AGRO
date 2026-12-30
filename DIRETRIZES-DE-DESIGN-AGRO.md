# FABRIK Agro — identidade, progressão e automação

**Data:** 28/12/2026 · **Referência:** LAB 0.1.168  
**Status:** diretriz de design definida pelo proprietário; não representa funcionalidades implementadas nem autorização para iniciar novas fases.

## 1. Identidade do jogo

O FABRIK Agro nasceu como DLC do FABRIK 3D, mas deve evoluir com identidade agrícola própria, dentro do universo FABRIK e da marca SET7. O nome atual do repositório permanece. A eventual mudança comercial de DLC para jogo independente ainda não está formalmente decidida.

- FABRIK Industrial: construção e automação de cadeias industriais, mineração, metalurgia e distribuição industrial.
- FABRIK Agro: evolução de uma pequena propriedade rural até uma operação agrícola e agroindustrial mecanizada, integrada e rentável.
- O jogador deve sentir que está trabalhando, expandindo e administrando uma fazenda, não montando outra fábrica industrial com recursos agrícolas.

## 2. Princípio central de automação

**Automação produtiva dentro da propriedade; logística comercial externa exclusivamente por veículos.**

As esteiras, divisores, combinadores e estruturas logísticas são preservados e adaptados à produção agrícola. Não será necessário construir esteiras ligando a fazenda ao Mercado Agrícola, à concessionária ou a outras empresas. As entregas comerciais ocorrem por transporte físico de carga. Esta distinção deve orientar novas funcionalidades, contratos, construção e tutorial.

## 3. Ciclo produtivo de referência

```text
Campo → preparo, plantio e cuidados
      → colheita → carreta/graneleiro → ponto de recebimento
      → silo → esteiras/divisores → processamento/embalagem
      → estoque de produtos acabados → doca de carga
      → carregamento em veículo → estrada → destino comercial
```

### Operação agrícola

- Preparar, semear, irrigar/adubar quando aplicável e colher, manualmente ou com máquinas.
- Ajudantes e veículos configurados poderão executar essas etapas de forma progressivamente automatizada.
- A colheitadeira entrega a produção ao transporte interno ou ao ponto de recebimento compatível. O transporte abastece o silo; não há teletransporte de carga.
- Considerar o armazenamento, a capacidade da máquina e a disponibilidade de transporte antes de iniciar ou continuar uma tarefa.

### Produção dentro da propriedade

- Silos recebem e armazenam grãos; liberam o conteúdo para a rede de esteiras quando houver espaço e demanda no destino.
- Esteiras e divisores encaminham a produção às máquinas de beneficiamento, moagem, prensa, embalagem, paletização ou outras cadeias agrícolas compatíveis.
- Exemplos: trigo em grão → farinha ensacada; produtos agrícolas apropriados → fardos ou caixas. Formatos e receitas específicos serão definidos na implementação de cada cadeia.
- Produtos acabados seguem para o estoque ou para a doca de carga, sem depender de ligação fixa com empresas.
- Estoques, entradas e saídas devem conservar itens e respeitar capacidades. Em caso de fila cheia ou falta de insumos, a etapa aguarda sem perder nem duplicar produtos.

### Expedição e logística externa

- A doca é o ponto de retirada da carga preparada. Carregamento manual ou automatizado com equipamento adequado (por exemplo, empilhadeira) poderá ser desenvolvido.
- Caminhões recolhem os produtos na doca, percorrem estradas e descarregam no destino definido pelo jogador.
- Mercado Agrícola e futuros compradores recebem produtos por entregas de veículos; vender manualmente continua sendo uma opção onde fizer sentido.
- Automatizar um caminhão não significa transportar instantaneamente: o veículo precisa estar disponível, ter capacidade e cumprir a rota.
- Só se registra entrega/venda após a transferência efetiva da mercadoria, evitando dupla contagem e pagamentos duplicados.

## 4. Progressão da Carreira

1. **Trabalho manual:** chegar à cabana, descobrir as ferramentas e o trator velho, tentar ligá-lo sem sucesso e cultivar a primeira safra à mão para obter recursos.
2. **Recuperação:** introduzir a Oficina Mecânica, adquirir o necessário para reparar o trator velho e colocá-lo em operação. Reaproveitar o trator, arado e plantadora existentes, que já apresentam limitações e falhas. O conserto não o transforma em máquina nova: mantém motor fraco, desligamentos ocasionais e implementos menos eficientes.
3. **Mecanização:** aprender a engatar e operar os implementos, produzir mais e comprar um trator SET7 quando puder. Priorizar o aprendizado do primeiro veículo adquirido no tutorial, sem obrigar o jogador a retornar ao mercado antes de conhecê-lo.
4. **Expansão agrícola:** ampliar campos, diversificar culturas, adquirir colheitadeiras, carretas, silos, caminhões e ajudantes.
5. **Agroindústria:** automatizar o processamento e a expedição dentro da propriedade, integrar rotas externas por veículos e administrar o conjunto.

A automação é conquista da carreira, não uma exigência da primeira safra. O jogador pode continuar executando etapas manualmente. A recuperação do trator velho deve ser viável sem bloquear a economia; preço do reparo, duração, localização exata e equilíbrio das safras ainda precisam ser validados. Não reduzir o mapa apenas para encurtar as viagens iniciais: priorizar orientação pelas estradas e a chegada gradual da mecanização.

## 5. Estruturas comerciais e serviços

- **Mercado Agrícola:** insumos, sementes e comercialização da produção.
- **Concessionária:** veículos e implementos novos.
- **Oficina Mecânica (nova estrutura planejada):** primeira função é fornecer o necessário à recuperação do trator velho. Futuramente, pode oferecer manutenção, diagnóstico, peças e reparação de motores, pneus, sistemas hidráulicos e equipamentos. Melhorias, compra/recuperação de usados e revenda são possibilidades futuras, não requisitos da primeira entrega.

## 6. Gestão avançada da propriedade (visão futura)

O escritório da fazenda poderá reunir a gestão dos ajudantes e veículos, tarefas por campo, armazenamento, destinos de produção, prioridades e rotas de transporte. A operação deve continuar enquanto o jogador realiza outra atividade no mesmo mundo, sem exigir controle direto de cada máquina. Não pressupõe produção offline.

## 7. Limites de implementação

- Aproveitar os módulos existentes de cultivo, ajudantes, logística agrícola, implementos e Carreira. Não duplicar os sistemas do FABRIK industrial.
- Manter Carreira e Sandbox separados, saves anteriores compatíveis e a lógica do Agro independente do repositório FABRIK 2D/3D.
- Preservar o estilo low poly, os controles mobile e a prioridade de desempenho em Android.
- Primeiro completar as mecânicas fundamentais; depois ampliar e balancear. Modularizar as fases, sem implementar tudo de uma vez.
- Testar fluxos manuais e automatizados, conservação de carga, filas, falta de espaço, interrupções, save/reabertura e recuperação de tarefas. Validar ritmo e desempenho no celular real.

## 8. Critério de design para novas propostas

Uma nova mecânica deve fortalecer pelo menos um dos pilares: operação agrícola, evolução de máquinas, gestão da propriedade, processamento agroindustrial ou transporte de carga. Se exigir uma rede de esteiras entre a fazenda e empresas externas, deve ser redesenhada como logística veicular.

Este documento orienta decisões futuras; o arquivo PROXIMA-TAREFA.md continua definindo o trabalho imediato e cada implementação depende da autorização do proprietário.
