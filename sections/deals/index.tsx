import type { CollectionValue } from '@useyampi/storefront-core/model'
import { cardOptions, Grid } from '../../src/card'
import { Countdown } from '../../src/countdown'
import { Button, cta, Head, Hint, Section, type Props } from '../../src/shared'

export default function Deals({ settings, store, model, preview }: Props) {
  const collection = settings.collection as CollectionValue | null
  const products = collection?.products ?? []
  const action = cta(settings, store.base_url)
  const timed = settings.mode === 'daily' || (settings.mode === 'date' && Boolean(settings.end))

  return (
    <Section settings={settings} className="deals">
      <div className="wrap">
        <div className="deals-in" data-products={products.length > 0 || undefined}>
          <div className="deals-copy">
            {settings.badge && <p className="badge badge-deal">{settings.badge}</p>}
            <Head kicker={settings.kicker} title={settings.title} text={settings.text} />
            {timed && (
              <div className="deals-timer">
                {settings.timer_label && <p className="kicker">{settings.timer_label}</p>}
                <Countdown mode={settings.mode} end={settings.end} />
              </div>
            )}
            {action && <Button href={action.href}>{action.label}</Button>}
          </div>
          {products.length > 0 ? (
            <Grid products={products} options={cardOptions(model)} layout="carousel" columns={3} />
          ) : (
            preview && <Hint>Escolha a coleção em oferta para mostrar os produtos ao lado do relógio.</Hint>
          )}
        </div>
      </div>
    </Section>
  )
}
