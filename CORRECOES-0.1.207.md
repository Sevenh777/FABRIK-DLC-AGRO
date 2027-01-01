# LAB 0.1.207 — Piso do BRASA e chapéu na predefinição Leve

## Piso da vaga do BRASA X6
- **Problema:** o piso preto ficava na mesma altura do piso cinza da vaga, e as linhas vermelhas, na altura das brancas. As duas cores disputavam o mesmo lugar e piscavam.
- **Correção:** o preto e as linhas vermelhas ficam uma camada acima, cada um na sua altura (diferença de 4 mm, sem degrau para as rodas).
- O resto do pátio foi conferido: nenhum outro piso se sobrepõe.

## Fazendeiro na predefinição Leve
- **Problema:** nos gráficos leves a sombra é refeita a cada dois quadros. No quadro sem sombra, o corpo era desenhado com a pose anterior, até 21 cm atrás, e o chapéu seguia sozinho.
- **Correção:** o corpo é atualizado em todos os quadros. A sombra continua sendo refeita a cada dois, então o custo de vídeo não sobe.
- Valia para tudo que usa esqueleto com sombra baixa: fazendeiro a pé, na moto e na bicicleta, e animais.

## O que não muda
Saves, preços, cultivo, velocidades e as opções do menu Gráficos.

## Testes
- 594 testes de regras: todos passaram. Dois são novos e falham com o código antigo: pisos sobrepostos no pátio e corpo atualizado em todo quadro.
- Navegador, predefinição Leve, 60 quadros andando: antes, 30 atrasados; agora, nenhum. Nenhum erro.
- As 10 entradas (Carreira, Sandbox, tratores, fazendeiro, rastros e estradas) passaram.
- Falta conferir em celular real.
