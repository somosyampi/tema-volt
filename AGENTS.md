# tema-volt

O Volt é um tema de eletrônicos da vitrine nova da Yampi. A plataforma da Yampi monta o modelo de cada página com
o núcleo (`@useyampi/storefront-core`), e o tema só devolve o HTML. O [README](README.md) explica o uso; este
arquivo, como trabalhar no tema.

## Onde fica cada coisa

- `theme.json`: nome, versão (semver), os hosts externos que as seções usam e o `catalog`, com o que o catálogo de
  temas mostra: descrição, destaques, novidades da versão, imagens de `public/catalogo/` e a loja de demonstração.
- `config/`: as configurações globais (`settings_schema.json`) e os presets.
- `sections/<nome>/`: o `schema.json`, que é o que o editor mostra, e o `index.tsx`, com o HTML da seção, que
  recebe as `SectionProps` do núcleo.
  As do kit de conversão da landing page (`kit-*`) levam só o `index.tsx`: o schema delas vem do núcleo.
- `templates/` e `groups/`: as seções iniciais de cada página, o cabeçalho e o rodapé.
- `src/`: o Worker (`index.tsx`), a montagem da página (`page.tsx`), o código do navegador e as ilhas
  (`client.tsx`, `countdown.tsx`), o card de produto (`card.tsx`), a listagem de categoria e de busca
  (`listing.tsx`), os ícones (`icons.tsx`), o que mais de uma seção usa (`shared.tsx`, `slides.tsx`, `crumbs.tsx`)
  e os substitutos de `next/*` (`shims/`).
- `styles/`: um CSS só, com os tokens em `:root`, e as fontes.
- `public/`: fontes, as miniaturas dos ícones que o editor mostra e as imagens do catálogo, servidas em
  `/_yampi/tema/`.

## Regras

1. **O tema só desenha.** Recebe o modelo pronto e devolve HTML; não busca dados nem chama API. Os valores
   de cada loja vêm do editor, pela API, e nunca moram no tema.
2. **O HTML de cada seção mora na pasta dela.** Do `@useyampi/store-components`, use só as peças de comportamento
   (preço, carrinho, variação, filtros, `https`), não seções inteiras.
3. **Só quatro pacotes:** `react`, `react-dom`, `@useyampi/store-components` e `@useyampi/storefront-core`, além dos
   arquivos do tema. O build roda sem rede, com as versões que a plataforma escolhe, e recusa qualquer outro
   import.
4. **JavaScript no navegador só onde HTML e CSS não chegam.** Menu, filtros, ordenação e carrinho são popover e
   `<dialog>`; carrosséis, scroll-snap; perguntas, `<details>`. O tema pede a Popover API (Safari 17, Chrome
   114, Firefox 125): sem ela, o menu e os filtros ficam escondidos, e as categorias seguem no rodapé. Uma ilha
   é um componente `'use client'`, exportado pelo nome, com duas pontas que usam o mesmo nome:
   - no servidor, o build do núcleo o desenha dentro do `island()` do `src/island.tsx`, que põe o marcador
     `yampi-island` com o nome e as props;
   - no navegador, o `src/client.tsx` o registra no `ISLANDS`.

   Sem uma das pontas, o componente fica sem comportamento.
5. **O `schema.json` é o contrato com o editor e com a API.** Patch e minor só acrescentam campos, com valor
   padrão. Renomear, trocar o tipo ou tirar um campo ou uma seção é versão major e pede migração da configuração
   das lojas.
6. **Host externo** (imagem, iframe) que uma seção usa é declarado em `hosts`, no `theme.json`, e o build
   confere o formato.
7. **Um CSS só,** sem framework: cada regra pesa em todas as páginas. Cores, fontes e medidas vêm dos tokens de
   `:root`, que as configurações globais com `css` trocam ao vivo no editor; prefira um token a uma configuração
   que mude o HTML.
8. **Ícone novo** entra em `src/icons.tsx` e, se o lojista o escolhe no editor, também em `public/icons/`, com o
   mesmo desenho.
9. **Os estilos de cabeçalho, carrinho, rodapé, card, página de produto e filtros** são `select` das
   configurações globais, sem `css`, que chegam ao HTML como `data-*`; os presets os combinam. O cabeçalho
   transparente se sobrepõe ao banner pela altura em `--hd-h`: quem muda a altura do cabeçalho muda o token.

## Landing pages

A landing page é a página de venda de um produto, em `/pages/{slug}`. O documento dela é da loja, e o tema só a
desenha.

- `templates/landing.json`: a composição com que uma landing page nova começa (contagem regressiva, compra,
  garantias, imagem e texto, avaliações e perguntas frequentes), sem seção fixa.
- `sections/kit-*/`: as 8 seções do kit de conversão (`kit-offer`, `kit-countdown`, `kit-visitors`,
  `kit-combos`, `kit-reviews`, `kit-guarantees`, `kit-faq` e `kit-story`). Cada uma desenha só com
  `model.page === 'landing'` e leva só o `index.tsx`: o schema vem do núcleo, e o build recusa o tema se faltar
  alguma.
- A compra (`LandingOffer`), a contagem regressiva (`LandingCountdown`) e as pessoas na loja (`LandingVisitors`)
  são ilhas registradas no `src/client.tsx`. A compra recebe só os campos do produto que usa e aproveita o
  invólucro e o tamanho das fotos da página de produto (`sections/product-main/`). O botão do kit diz "Adicionar
  kit ao carrinho" (`addKit`, o padrão do componente), com a palavra "carrinho" do tema.
- O CSS das classes `landing-*` fica no fim do `styles/theme.css`, com os tokens do tema. A contagem regressiva
  é uma faixa escura.
- Têm `landing` em `pages` as seções de conteúdo que só leem os próprios campos: `banners`, `carousel`, `faq`,
  `image-text`, `perks`, `specs`, `testimonials`, `text` e `video`. As outras (`brands`, `categories`,
  `compare`, `deals`, `featured` e `shelf`) ficaram de fora: listam outros produtos, levam para outras páginas
  da loja ou servem só à página inicial.

## Busca e filtros

- A categoria, a coleção, a promoção e a busca dividem a vitrine de `src/listing.tsx`. Filtros, ordenação e
  paginação são links e funcionam sem JavaScript.
- A raiz da vitrine leva `data-yampi-listing`, e tudo o que muda fica dentro dela: grade, filtros, contagem,
  ordenação e paginação. Quando um link ou um formulário `GET` de dentro dela aponta para o mesmo caminho com
  outra busca, o script da plataforma troca só essa área, sem recarregar a página.
- O painel de filtros é o `aside#filtros` do store-components; pelo `id`, ele volta aberto depois da troca.
  Painel novo precisa de `id` fixo.
- Enquanto a página nova não chega, a área ganha `data-yampi-loading` e `aria-busy`: os cards viram o esqueleto,
  só em CSS, com a animação sob `prefers-reduced-motion: no-preference`.
- Depois da troca, o `src/client.tsx` monta as ilhas da área nova (evento `yampi:listing`) e solta as que saíram
  da página.

## Largura e página de produto

- A configuração global "Largura da página" (`page_layout`) escolhe entre a página contida e a tela cheia. Na
  tela cheia, o `<main>` leva `data-width="full"`, a `--max` vira `100vw` e o bloco do fim do `styles/theme.css`
  leva a faixa de promoções até a borda, dá à vitrine de 4 a 6 colunas, mesmo com os filtros ao lado, e
  aumenta a galeria do produto; o texto longo (`.prose`) fica em 72ch.
- A descrição e os detalhes do produto têm dois layouts, no campo "Descrição e detalhes" (`info_layout`) da
  seção do produto: pontos fortes, o padrão, com os pares da ficha técnica em números grandes (`.pdp-strengths`)
  e a descrição depois, e "Como nas configurações", que segue "Detalhes do produto" (`product_details`). Sem
  pares, a ficha volta ao bloco ao lado da descrição.
- Os detalhes passam pelo `Specs` do store-components: as linhas "nome: valor" e as tabelas de duas colunas
  viram uma lista de pares (`dl.specs`), e o resto fica como texto. O tema não inventa campos de produto:
  medidas e cuidados só aparecem quando o lojista os escreve nas especificações.

## Estilo do tema

- **Segmento:** eletrônicos, informática, áudio, games e acessórios, para quem compara antes de comprar.
- **Tom:** preciso, técnico e confiável, de ficha técnica: o número vem antes do adjetivo ("Desempenho que
  aparece nos números", "Compare e escolha o seu"). Os textos são objetivos e lembram o que dá segurança na
  compra: nota fiscal, garantia, entrega, parcelas.
- **Tipografia:** Space Grotesk nos títulos, no peso 600 e com as letras juntas (-0,02em); Sora no texto, em
  15px, geométrica e clara. A JetBrains Mono (`--mono`) é a voz técnica: preço, parcelas, especificações,
  contagem regressiva, nota e o comparativo. Rótulos em maiúsculas.
- **Cores:** `--c-bg` cinza-azulado claro, `--c-surface` branco nos cards e painéis, `--c-text` azul-marinho
  quase preto, `--c-accent` azul elétrico, `--c-sale` vermelho, `--c-save` verde e `--c-star` âmbar. Rodapé
  azul-marinho. `--tint`, `--soft` e `--mark` derivam do acento e do texto.
- **Formas e ritmo:** cantos de 12px (`--r`, com `--r-sm`), botão que segue os cantos e uma grade técnica de
  linhas de 1px (`--grid-c`), que o lojista deixa visível, discreta ou desliga, também como quadriculado no
  banner. Ritmo denso, de loja de catálogo: seções de 56 a 104px vezes `spacing` e foto quadrada, inteira.
- **Variações:** cabeçalho com barra de categorias, com o logo no centro ou compacto com botão de categorias;
  carrinho em gaveta, janela ou flutuante; rodapé em colunas, centralizado ou marca grande; card em moldura,
  vitrine ou ficha técnica; galeria ao lado, embaixo ou em grade; detalhes do produto lado a lado, em abas ou
  em acordeão; filtros na lateral, no topo ou num painel; vitrines separadas ou em grade técnica.
- **Presets:** Claro (o padrão), Escuro (quase preto com ciano e rosa na promoção, cabeçalho centralizado e
  transparente, card de vitrine, galeria em grade) e Grafite com lima (lima sobre grafite, títulos em Sora
  maiúscula e negrito, botão reto em mono, cantos retos, card de ficha técnica).
- **Fotos:** produto recortado em fundo branco ou cinza neutro, de frente e em três quartos, com detalhes de
  portas e acabamento; nos banners, o aparelho em cena escura ou numa mesa de trabalho, com luz de estúdio. Sem
  logo de fabricante, tela com sistema reconhecível nem rosto identificável.
- **Evite:** serifa, tons pastel ou terrosos, ornamento, pílula e cantos muito redondos no padrão, mono em texto
  corrido e adjetivo vago no lugar do dado ("o melhor do mercado").

## Antes de dar por pronto

- `npm run build`: valida o contrato e compila.
- Confira no navegador as páginas que a mudança toca, pelo conteúdo, na prévia de uma loja de teste: o
  `yampi theme push` devolve o link. Confira também os três presets e as larguras de celular, tablet e
  computador.
- Numa migração de seção, o HTML tem de sair igual ao de antes, página por página.

## Publicação

- A versão é a do `theme.json`, a mesma do catálogo, e cada uma tem a tag `vX.Y.Z` neste repositório: o
  `yampi theme init` começa um tema novo a partir dela.
- Versão publicada não muda: uma correção é uma versão nova. O que pede migração é major; seção ou campo novo,
  minor; o resto, patch. Mudança só no README, no AGENTS.md ou na licença não leva versão.
- Toda mudança que chega às lojas sobe a versão do `theme.json` no mesmo pull request e troca o
  `catalog.changes` pelo que mudou nela, em frases para o lojista.
- Depois do merge, a Yampi marca o commit da `main` com a tag `vX.Y.Z`, cria a release
  (`gh release create vX.Y.Z`) com as notas do `catalog.changes`, em **Mudanças incompatíveis** (com a
  migração), **Novidades** e **Correções**, e publica essa versão no catálogo a partir da tag.

## Código, comentários e commits

- Identificadores e commits em inglês; textos e comentários em português.
- O padrão é não comentar. Ficam só o `ponytail:` (atalho deliberado, com o limite e o caminho para ampliar) e,
  em uma linha, o comportamento do navegador que faria alguém "consertar" o código e quebrá-lo. Nada de
  docblock, cabeçalho, divisória ou legenda.
- Um assunto por commit. A primeira linha é curta e no imperativo; o corpo diz o que mudou e por quê.

## Pull requests

- Toda mudança entra por branch e pull request. O merge fica com quem revisa.
- A descrição é curta, em português: o que muda, por quê, o que quem usa precisa trocar e como foi conferido.
