import type { CardProduct } from '@useyampi/store-components/lib/types'
import { Card, CARD_SIZES, cardOptions, ExampleCards } from '../../src/card'
import { cta, Head, Hint, Section, type Props } from '../../src/shared'

const BIG = '(min-width: 1000px) 640px, 100vw'

export default function Featured({ settings, store, model, preview }: Props) {
  const products: CardProduct[] = settings.products
  const bento = settings.layout === 'bento'
  const head = { kicker: settings.kicker, title: settings.title, text: settings.text, link: cta(settings, store.base_url) }

  if (!products.length)
    return (
      preview && (
        <Section settings={settings} className="featured">
          <div className="wrap">
            <Head {...head} />
            <ExampleCards style={model.settings.card_style} />
            <Hint>Escolha os produtos em destaque: 5 ou 9 completam a grade.</Hint>
          </div>
        </Section>
      )
    )

  const options = cardOptions(model)

  return (
    <Section settings={settings} className="featured">
      <div className="wrap">
        <Head {...head} />
        <ul className="grid" data-bento={bento || undefined}>
          {products.map((product, index) => (
            <Card key={product.id} product={product} options={options} sizes={bento && index === 0 ? BIG : CARD_SIZES} />
          ))}
        </ul>
      </div>
    </Section>
  )
}
