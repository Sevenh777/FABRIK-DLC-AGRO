# LAB 0.1.147 — Trator velho ao lado da cabana

Versão de teste pedida pelo proprietário: o trator velho já fica funcionando ao lado da cabana na Carreira.

## Como testar
1. Abra a Carreira. Em partida nova ou save antigo, o trator velho aparece ao lado da cabana.
2. Aproxime-se a pé e toque em **Entrar**. Ele também aparece em Veículos → Minhas máquinas, com o botão de mostrar no mapa.
3. Ao entrar, o motor pega com tosse e fumaça preta. Na marcha lenta o trator treme e falha de vez em quando.
4. Acelere: a fumaça escurece e o giro sobe. Solte: ele freia sozinho.
5. Botões no trator:
   - **Baixar engate / Levantar engate**: os braços do engate descem e sobem.
   - **Faróis**: desligados → faróis halógenos amarelados → luzes de trabalho.
   - **Pisca-alerta**: liga e desliga.
6. Saia: o motor desliga, solta a última baforada e para de tremer.

## Como ele funciona
- Não custa nada e não entra na loja. Não muda o dinheiro, o tutorial nem o trator pequeno.
- Velocidade máxima de 2,6, contra 3,8 do trator médio FABSE7, cerca de 30% mais lento. Ainda não há perda de força nas subidas.
- Batente da direção de 28°.
- A posição fica gravada no save, num campo opcional (`fleetPos.old`). Save antigo sem esse campo recebe o trator ao lado da cabana.
- Só na Carreira. O Sandbox não mudou.
- Ainda não puxa implementos. O engate fica no mesmo lugar do FABSE7, pronto para isso.

## Arquivos
- `agro.js` (v=148): veículo `old`, vaga ao lado da cabana, direção, botões e laço que apaga a fumaça depois de desligar.
- `vehicle-exit-001.js` (v=012): contorno do trator velho, para colisão e para descer dele.
- `sandbox-fleet-001.js` (v=008): só a nova versão do módulo acima.
- `tools/test-career-entry.mjs`: o trator está ao lado da cabana; entra, anda, treme, solta fumaça, baixa o engate, acende faróis, freia, sai, a fumaça some e a posição fica salva.

## Testes
- Os 423 testes de regras e os três roteiros completos (Carreira, Sandbox e terraplanagem) passaram.
- Num navegador simulado com tela de celular: o trator aparece ao lado da cabana, o botão Entrar surge de perto, ele anda cerca de 7 m em 2,6 s e não houve erros.
- O proprietário testou num celular e o trator velho funcionou.

## Limitações
- Sem implementos e sem papel no tutorial, à espera da decisão do proprietário.
- O motor não tem som.
