# LAB 0.1.150 — Partida em todos os veículos e motor fraco no trator velho

## Partida em todos os veículos
1. Entre em qualquer veículo: ele está **desligado**. O botão **Ligar** fica ao lado de Sair e pisca até a partida. No teclado, a tecla R também liga e desliga.
2. Com o motor desligado, o volante, o pedal, os analógicos e as funções do veículo (implemento, descarga, engate, faróis, decolagem etc.) ficam esmaecidos e não respondem. Câmera, Menu e Sair continuam funcionando.
3. A partida dos veículos novos leva 0,6 s (o botão mostra "Ligando") e **nunca falha**. Eles não morrem sozinhos.
4. Desligar com o veículo andando corta o acelerador: ele perde velocidade e para.
5. O avião retomado em voo já entra ligado, para não cair.
6. Vale para a Carreira e o Sandbox.


## Trator velho
1. Na Carreira, entre no trator velho ao lado da cabana. Ele entra **desligado**: acelerar não faz nada e aparece "Motor desligado. Toque em Ligar."
2. Toque em **Ligar**, ao lado de Sair. O motor gira por pouco mais de um segundo, tossindo e soltando fumaça, e então pega. O botão vira **Desligar**.
3. Às vezes a partida não pega: o motor tosse e morre, com o aviso "Não pegou. Tente de novo." Isso nunca acontece duas vezes seguidas.
4. Suba um morro: a força cai de forma visível. Numa subida forte ele quase para.
5. De vez em quando o motor morre sozinho, com o aviso "O motor morreu. Toque em Ligar." Sob esforço, na subida ou acelerando, isso acontece mais cedo.

## Números
- Partida: 1,2 s. Chance de não pegar: 25%, nunca em duas tentativas seguidas.
- Motor morre em média a cada 45 a 120 s de motor ligado. Sob esforço, o tempo corre até 4 vezes mais rápido.
- Na subida, a força cai cerca de 5,5% a cada 1% de rampa, com mínimo de 22%.
- Velocidade máxima continua 30% menor que a do trator médio.

## Arquivos
- `agro.js` (v=152): partida comum a todos os veículos, falha de partida, motor que morre e perda de força na subida do trator velho.
- `index.html` e `agro.css` (v=063): botão Ligar/Desligar e comandos esmaecidos com o motor desligado.
- `tools/test-career-entry.mjs`: o trator pequeno entra desligado, não anda acelerando, liga, desliga e pega sempre. O trator velho entra desligado e não anda; espera a partida; o motor morre e religa; a partida falha uma vez e pega na seguinte.

## Testes
- Os 425 testes de regras e os três roteiros completos (Carreira, Sandbox e terraplanagem) passaram.
- No navegador simulado com tela de celular, o botão Ligar aparece ao lado de Sair, o volante e o pedal ficam esmaecidos, o trator não anda desligado e anda depois da partida, sem erros.
- Falta testar no celular os outros veículos, principalmente o avião, a colheitadeira e o caminhão.

## Ainda não feito
- Progressão mais lenta antes do trator pequeno: depende dos implementos velhos e do lugar do trator velho no tutorial. Fica para quando eles forem feitos.
- O motor não tem som.
