# LAB 0.1.166 — Solo úmido

[Visitar o campo de teste](./index.html?visita=umido). Na primeira entrada, a visita prepara o solo, semeia e rega a metade direita. O teste usa uma chave própria e começa a pé. A lavoura continua crescendo enquanto o jogo roda.

## Comportamento

- A Carreira usa as marcações da safra, inclusive regador, chuva e aspersores. O solo fica úmido até a colheita da célula. Não há temporizador de evaporação.
- No Sandbox normal, o campo trabalhado acompanha a condição de irrigação do mapa e volta a secar se a água se afasta. Apenas a visita ativa a rega manual inicial em conjunto com a irrigação.
- O relevo das áreas molhadas retém pequenas poças nos pontos baixos. Em células livres com desnível superior a 0,045 célula em relação ao centro, fica apenas lama. O brilho depende do ângulo da câmera. O reflexo do céu é uma aproximação local e não reproduz objetos da cena.

## Implementação e validação

`agriculture-visual-001.js` reutiliza as instâncias e os canais de cor existentes para registrar tom, vizinhos úmidos e água. A rega por si só dispensa reconstruir a malha ou as matrizes. `agro.js` liga o campo à irrigação e cria a visita. Sem alteração de economia, tração, rendimento ou formato dos saves normais.

`tests/soil-relief.mjs` verifica rega parcial, crescimento, colheita, drenagem e declive. Versão e cache atualizados em `index.html`, `agro.webmanifest`, testes de entrada, README e PROXIMA-TAREFA. O navegador usa Chromium com WebGL via SwiftShader. Falta medir em aparelho Android real.

Suíte completa em sequência com 473 testes aprovados. Na primeira execução paralela os dois roteiros longos terminaram sem diagnóstico. Verificação adicional em 1.024 células confirmou a reutilização da geometria e das matrizes ao atualizar a água.
