# LAB 0.1.148 — Partida e motor fraco no trator velho

## Como testar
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
- `agro.js` (v=149): partida, falha de partida, motor que morre e perda de força na subida.
- `index.html` e `agro.css` (v=061): botão Ligar/Desligar.
- `tools/test-career-entry.mjs`: entra desligado e não anda; espera a partida; o motor morre e religa; a partida falha uma vez e pega na seguinte.

## Testes
- Os 423 testes de regras e os três roteiros completos (Carreira, Sandbox e terraplanagem) passaram.
- No navegador simulado com tela de celular, o botão Ligar aparece ao lado de Sair, o trator só anda depois da partida e não houve erros.

## Próximo: botão de partida em todos os veículos
O pedido está anotado. Antes de fazer, confirmar:
1. Os veículos novos também entram desligados, ou só o trator velho?
2. Os novos nunca falham nem morrem sozinhos?
3. O avião e a colheitadeira seguem a mesma regra?
