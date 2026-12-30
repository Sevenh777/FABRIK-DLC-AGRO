# LAB 0.1.171 — Colheitadeira velha do trator velho

Terceiro implemento do trator velho: de arrasto, enferrujada, ensaca o grão na própria máquina.

## Como testar
1. Na Carreira, tenha um campo de trigo ou canola maduro.
2. Entre no trator velho, toque em **Ligar** e, se houver outro implemento, solte-o.
3. Dê ré até os pinos da colheitadeira velha. Ela engata sozinha.
4. Toque em **Baixar colheitadeira velha** e avance sobre a lavoura. O grão vai direto para o saco.
5. De vez em quando ela embucha: siga em frente e passe de novo no trecho que ficou.

## Como ela trabalha
| | Colheitadeira velha | Colheitadeira SET7 |
|---|---|---|
| Faixa | cerca de 2 células | 3,53 células |
| Culturas | trigo e canola | trigo, canola e milho (com M8) |
| Grão | sacos, sem tanque nem doca | graneleiro e descarga |
| Falhas | embucha por 0,8 a 2 s a cada 3 a 7 s de corte | nenhuma |

O corte fica atrás do trator, como nos outros implementos velhos. Só funciona na Carreira, como o trator velho.

## Arquivos
- `old-harvester-001.js` (novo): modelo.
- `fabse7-hitch-001.js` (v=006): engate e embuchamento.
- `agriculture-001.js` (v=026): opção de colher ensacando.
- `agro.js` (v=174): integração. `trator-velho.html`: botão de engate.
- `tests/old-harvester.mjs` (novo, 4 testes) e `tools/test-career-entry.mjs`.

## Saves
Sem campo obrigatório novo. Quem já tem o trator velho ganha a colheitadeira numa vaga livre perto dele.

## Testes e limitações
- Suíte completa aprovada, com tela simulada. Modelo conferido em Chromium.
- Falta testar no celular (engate, vaga perto da cabana e colheita em campo).
- Sem som nem poeira. O lugar do trator velho no tutorial continua pendente.
