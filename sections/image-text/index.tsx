import type { Banner } from '@useyampi/store-components/lib/home'
import { RichText } from '@useyampi/store-components/rich-text'
import { Art, Button, cta, exampleBanner, Section, type Props } from '../../src/shared'

export default function ImageText({ settings, store, preview }: Props) {
  const banner: Banner | null = settings.banners[0] ?? (preview ? exampleBanner(-1) : null)
  const action = cta(settings, store.base_url)
  const specs = (settings.specs ?? '')
    .split('\n')
    .map((line: string) => line.split(':'))
    .filter(([name, ...value]: string[]) => name.trim() && value.join(':').trim())

  return (
    <Section settings={settings} className="split">
      <div className="wrap split-in" data-flip={settings.image_position === 'right' || undefined} data-media={banner ? '' : undefined}>
        {banner && (
          <div className="split-media">
            <Art banner={banner} storeUrl={store.base_url} sizes="(min-width: 900px) 50vw, 100vw" className="frame" />
          </div>
        )}
        <div className="split-copy">
          {settings.kicker && <p className="kicker">{settings.kicker}</p>}
          {settings.title && <h2>{settings.title}</h2>}
          <RichText value={settings.text} />
          {specs.length > 0 && (
            <dl className="sheet">
              {specs.map(([name, ...value]: string[], index: number) => (
                <div key={index}>
                  <dt>{name.trim()}</dt>
                  <dd>{value.join(':').trim()}</dd>
                </div>
              ))}
            </dl>
          )}
          {action && <Button href={action.href}>{action.label}</Button>}
        </div>
      </div>
    </Section>
  )
}
