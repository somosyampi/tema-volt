# Banners de demonstração

Banners do Volt para a loja de demonstração e a divulgação do tema. Ficam fora de `public/`, então não vão no
pacote do tema. Os textos e os preços são de exemplo, sem marca real; as fotos estão no
[CREDITS.md](CREDITS.md).

## Principais

Para o **Banner principal** na disposição "Só as imagens": cadastre cada banner com a imagem de computador
(2400×1000) e a de celular (1080×1440). O texto fica no lado esquerdo no computador e embaixo no celular.

| Banner | Campanha | Cores do preset |
| --- | --- | --- |
| `principal-1` | Lançamento: fone com cancelamento de ruído, R$ 599 | Claro |
| `principal-2` | Coleção Home Office: notebooks e periféricos | Claro |
| `principal-3` | Promoção: Semana Gamer, até 35% off | Escuro |
| `principal-4` | Presente: guia de presentes por faixa de preço | Grafite com lima |
| `principal-5` | Institucional: parcelas, garantia, troca e envio | Escuro |
| `principal-6` | Smartphones a partir de R$ 1.299 | Grafite com lima |

Cada um tem `-computador.webp` e `-celular.webp`. Com o cabeçalho transparente, ele cobre o topo da imagem. No
computador, a partir de 1366 px de largura, e no celular, os textos ficam abaixo dele; no celular, o selo do
banner 3 e a etiqueta do banner 2 ficam sob o cabeçalho.

## Secundários

1200×800, para os **Banners promocionais**, lado a lado ou no mosaico, e para o **Carrossel de imagens** no
formato original. No mosaico, o corte é de poucos pixels nas laterais.

| Banner | Tema | Cores do preset |
| --- | --- | --- |
| `secundario-1` | Carregadores USB-C | Claro |
| `secundario-2` | Caixas de som, até 25% off | Escuro |
| `secundario-3` | Smartwatches | Grafite com lima |
| `secundario-4` | Notebooks a partir de R$ 2.899 | Claro |

## Como refazer

Cada banner é um HTML com o `banners.css`, as fontes de `public/fonts/` e as cores dos presets. As fotos não
entram no repositório: baixe-as pelos links do CREDITS.md para `demo/banners/fotos/`, com o id da tabela como
nome (`cc164a64.jpg`). Sirva a raiz do tema por HTTP (`python3 -m http.server`), fotografe cada página no tamanho
exato e converta para webp com qualidade 82.
