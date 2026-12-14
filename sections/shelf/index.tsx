import type { CollectionValue } from '@useyampi/storefront-core/model'
import { cardOptions, ExampleCards, Grid } from '../../src/card'
import { Head, Hint, Section, type Props } from '../../src/shared'

export default function Shelf({ settings, model, preview }: Props) {
  const collection = settings.collection as CollectionValue | null
  const head = { kicker: settings.kicker, title: settings.title || collection?.name || 'Vitrine de coleção' }

  if (!collection?.products.length)
    return (
      preview && (
        <Section settings={settings} className="shelf">
          <div className="wrap">
            <Head {...head} />
            <ExampleCards count={settings.columns} style={model.settings.card_style} />
            <Hint>{collection ? 'Esta coleção ainda não tem produtos.' : 'Escolha uma coleção para mostrar os produtos dela.'}</Hint>
          </div>
        </Section>
      )
    )

  return (
    <Section settings={settings} className="shelf">
      <div className="wrap">
        <Head {...head} link={settings.link_label ? { label: settings.link_label, href: `/${collection.slug}/l` } : null} />
        <Grid products={collection.products} options={cardOptions(model)} layout={settings.layout} columns={settings.columns} lines={settings.grid_style === 'lines'} />
      </div>
    </Section>
  )
}
