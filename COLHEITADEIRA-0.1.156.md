# LAB 0.1.156 — Colheitadeira SET7 sem plataforma

Revisão da prévia 0.1.155. A lateral determina a posição dos eixos, o perfil das saias verdes, o alimentador e o comprimento do tubo. A frente e a traseira definem a bitola, os rodados duplos e o balanço da escada. A vista superior orienta o silo, o escape, a grade e o capô. A identificação continua SET7.

## Como conferir

Abra o [Sandbox](./index.html?visita=colheitadeira) com um campo disponível e sem ajudantes ativos. Ligue o motor e abra Menu → Máquina. Faróis, giroflex, pisca-alerta e tubo são independentes. A ré e o freio respondem ao movimento. Para conferir a articulação, passe só um lado da máquina sobre um tronco baixo já assentado.

A máquina manual não corta sem plataforma. A foice continua disponível, e o trabalho automático dos ajudantes mantém sua simulação anterior. O tubo abre vazio. Para transferir uma carga já armazenada, pare com a grade ou a carretinha do lado da escada. O tanque só é debitado depois de alinhar o tubo. A animação representa a entrega, que o inventário registra numa única operação. O vídeo de estúdio usa uma carga de demonstração.

## Implementação

- combine-model-001.js contém a carroceria, a cabine, o eixo oscilante, os pneus, as luzes e o tubo com giro limitado a 1,06 rad/s. O contador indica 7.812 triângulos em 15 lotes com a grade e as instâncias de grãos, além do anel indicador separado.
- combine-running-001.js e heavy-ground-001.js compartilham os seis contatos. Cada par dianteiro usa o apoio mais alto. A inclinação da cabine acompanha o eixo dianteiro, e o traseiro oscila em relação ao chassi. O modelo cinemático tem curso limitado e não simula deformação de pneus.
- agro.js e compact-tractor-001.js tratam a condução, a câmera, o alcance e a transferência. index.html e agro.webmanifest atualizam a versão e o cache.
- grain-header-001.js saiu desta prévia. Os saves da main mantêm o formato. A posição opcional da plataforma experimental solta na 0.1.155 é ignorada e não será gravada novamente.

## Verificação

tests/combine.mjs cobre o engate vazio, esterço, carga, movimento limitado, redirecionamento e articulação sobre tronco. tools/test-career-entry.mjs e tools/test-sandbox-entry.mjs verificam entrada e retomada. tools/test-earthworks-flow.mjs confirma que não há corte manual sem plataforma, usa um cortador simulado apenas no teste para gerar carga e verifica a entrega e a reabertura.

Abertura conferida em Chromium. Sem medição em Android físico.

Suíte completa com 442 testes aprovados. Após ajustar a distância das letras da marca em relação à chapa, mais 31 testes de modelo, terreno e avarias passaram.
