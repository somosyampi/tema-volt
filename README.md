# Volt

Tema de eletrônicos da vitrine nova da Yampi, para lojas de smartphones, informática, áudio, games e acessórios:
as seções, os modelos de página e os componentes que desenham as páginas da loja.

## Usar numa loja

Instale o Volt pela página Temas do painel da Yampi. O código do tema instalado se edita no editor de código do
painel ou pela [Yampi CLI](https://github.com/somosyampi/yampi-cli):

```console
$ yampi theme pull --store minhaloja --installation <id>
$ yampi theme push -m "Troca o título do banner"
```

## O que o tema traz

- Seções feitas para eletrônicos: destaques técnicos (ícones com números), comparativo de 2 a 4 produtos, ofertas
  com contagem regressiva, marcas, benefícios e categorias com ícones.
- Banner principal (dividido, centralizado ou só a imagem), categorias (blocos, círculos ou etiquetas), banners
  promocionais, carrossel de imagens, vitrine de coleção, produtos em destaque, imagem com texto, texto,
  depoimentos, perguntas frequentes e vídeo.
- Estilos para escolher nas configurações globais:
  - cabeçalho com logo à esquerda, no centro ou compacto, fixo ou não ao rolar, transparente sobre o banner, e o
    menu do celular em gaveta ou em tela cheia;
  - carrinho em gaveta, janela central ou flutuante;
  - rodapé em colunas, centralizado ou com a marca grande;
  - card em moldura, vitrine ou ficha técnica;
  - fotos do produto com miniaturas ao lado, embaixo ou em grade, e a descrição lado a lado, em abas ou em acordeão;
  - filtros na lateral, numa barra no topo ou num painel.
- Cores, tipografia, layout e botões, e três presets que combinam esses estilos: Claro, Escuro e Grafite com lima.

## Estrutura

- `theme.json`: nome, versão, os hosts externos que as seções usam e o catálogo.
- `config/`: as configurações globais e os presets.
- `sections/<nome>/`: o `schema.json`, que o editor mostra, e o `index.tsx`, com o HTML da seção.
  As do kit da landing page (`kit-*`) levam só o `index.tsx`, porque o schema delas vem do núcleo.
- `templates/` e `groups/`: as seções iniciais de cada página, o cabeçalho e o rodapé.
- `src/`, `styles/` e `public/`: o código que as seções dividem, o CSS e os arquivos estáticos.

O build é o do núcleo, [`@useyampi/storefront-core`](https://github.com/somosyampi/storefront-core):
`npm install` e `npm run build`. Os componentes de compra vêm do
[store-components](https://github.com/somosyampi/store-components). O [AGENTS.md](AGENTS.md) diz como
trabalhar no tema.

## Fontes

As três famílias vêm do [Google Fonts](https://fonts.google.com), em woff2 com os subconjuntos latin e latin-ext, e
saem do próprio tema, de `public/fonts/`. Todas têm a licença [SIL Open Font License 1.1](https://openfontlicense.org).

- [Space Grotesk](https://fonts.google.com/specimen/Space+Grotesk): títulos.
- [Sora](https://fonts.google.com/specimen/Sora): texto.
- [JetBrains Mono](https://fonts.google.com/specimen/JetBrains+Mono): preços, especificações e rótulos.

## Versões e licença

Cada versão do catálogo tem uma tag `vX.Y.Z` e uma release neste repositório. A licença é a MIT
([`LICENSE`](LICENSE)).
