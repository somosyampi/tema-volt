import type { Banner } from '@useyampi/store-components/lib/home'
import { Art, Button, cta, exampleBanner, Section, type Props, type Settings } from '../../src/shared'
import { Slides } from '../../src/slides'

const SIZES: Record<string, string> = { split: '(min-width: 1000px) 50vw, 100vw', center: '(min-width: 1320px) 1240px, 100vw', image: '100vw' }

export default function Hero({ id, settings, store, model, preview }: Props) {
  const layout: string = settings.layout
  const banners: Banner[] = settings.banners.length || !preview || layout !== 'image' ? settings.banners : [exampleBanner(-1)]
  const stats = (settings.stats as Settings[]).filter((stat) => stat.value || stat.label)
  const actions = [cta(settings, store.base_url), cta(settings, store.base_url, 'cta2')]
  const slides = banners.map((banner, index) => <Art key={banner.id} banner={banner} storeUrl={store.base_url} sizes={SIZES[layout]} priority={index === 0} />)
  const media = slides.length > 1 ? <Slides label="Destaques" items={slides} /> : slides[0]
  const under = model.settings.header_transparent === true && model.page === 'home' && model.sections[0]?.id === id

  if (layout === 'image')
    return (
      media && (
        <Section settings={settings} className="hero hero-image" label="Destaques" under={under}>
          {media}
        </Section>
      )
    )

  return (
    <Section settings={settings} className="hero" under={under}>
      <div className="hero-in" data-layout={layout} data-height={settings.height} data-grid={settings.grid || undefined} data-media={media ? '' : undefined}>
        <div className="hero-copy">
          {settings.kicker && <p className="kicker kicker-live">{settings.kicker}</p>}
          {settings.title && <h2 className="hero-title">{settings.title}</h2>}
          {settings.text && <p className="hero-text">{settings.text}</p>}
          {(actions[0] || actions[1]) && (
            <div className="actions">
              {actions[0] && <Button href={actions[0].href}>{actions[0].label}</Button>}
              {actions[1] && (
                <Button href={actions[1].href} ghost>
                  {actions[1].label}
                </Button>
              )}
            </div>
          )}
        </div>
        {stats.length > 0 && (
          <dl className="stats">
            {stats.map((stat, index) => (
              <div key={index}>
                <dt>{stat.label}</dt>
                <dd>{stat.value}</dd>
              </div>
            ))}
          </dl>
        )}
        {media && <div className="hero-media frame">{media}</div>}
      </div>
    </Section>
  )
}
