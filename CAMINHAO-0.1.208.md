# LAB 0.1.208 — Caminhão velho da chegada

O caminhão da cena inicial foi refeito no Blender a partir da imagem de referência. Ele substitui o antigo na abertura e continua quebrado ao lado da cabana durante a Carreira.

**Ver agora:** `?modo=carreira&visita=chegada`

## O modelo
- Cabine arredondada com para-brisa em duas partes, capô abaulado com emblema, para-lamas bojudos, faróis redondos e grade curva de cinco barras.
- Carroceria de tábuas com montantes, longarina de aço, caixas de roda e assoalho de madeira. Por baixo: chassi, feixes de mola, diferencial, escapamento e tanque.
- Rodas de aço com janelas e cubo; as traseiras são duplas.
- Pintura de ferrugem com restos de tinta verde-azulada, aplicada por vértice, sem textura.
- Tamanho real: cerca de 5,3 m de comprimento, 2,3 m de altura e 2,4 m de largura com os retrovisores.

## Peças móveis, cada uma no próprio pivô
Duas portas, capô, tampa traseira, para-choque dianteiro, calota, volante e quatro rodas. Na cena se mexem a porta do motorista, o capô, o para-choque, a calota, o volante e as rodas. A porta direita e a tampa traseira estão prontas para uso futuro.

## A cena
- Mesma trajetória, câmera e tempos. O fazendeiro foi reposicionado na cabine nova, com as mãos no volante, e desce pelo vão da porta.
- O volante continua do mesmo lado de antes (o lado da câmera). Na referência ele fica do outro lado; mudar isso esconderia a descida atrás do caminhão.
- A área em que o jogador não entra é a mesma.

## O que não muda
Saves, preços, cultivo e velocidades. O caminhão de entregas é idêntico ao anterior: a geometria foi comparada antes e depois.

## Arquivos
- Novo: `old-truck-001.js` (montagem e quebra), `modelos/caminhao-velho.js` (peças exportadas do Blender, 241 KB), `tests/old-truck.mjs`.
- Alterado: `campaign-home-model-001.js` (cena) e `agro-truck-model-001.js` (saiu a versão velha que ficava junto do caminhão de entregas).

## Testes
- 599 testes de regras: todos passaram. Cinco são novos: tamanho e pivôs, rodas e volante, quebra sem atravessar o chão, área de bloqueio e altura do banco.
- As 10 entradas no navegador (Carreira, Sandbox, tratores, fazendeiro, rastros e estradas) passaram.
- Cena conferida por fotos do início ao fim, sem erro.
- Custo: o caminhão tem cerca de 22 mil triângulos. No quadro final da cena o total foi de 79 mil para 100 mil triângulos, e os comandos de desenho caíram de 99 para 91.
- Falta conferir o FPS em celular real.
