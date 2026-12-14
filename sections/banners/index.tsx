import type { Banner } from '@useyampi/store-components/lib/home'
import { Art, exampleBanner, Section, type Props } from '../../src/shared'

export default function Banners({ settings, store, preview }: Props) {
  const banners: Banner[] = settings.banners.length || !preview ? settings.banners : [exampleBanner(-1), exampleBanner(-2)]
  if (!banners.length) return null
  const mosaic = settings.layout === 'mosaic' && banners.length === 3

  return (
    <Section settings={settings} className="promo">
      <div className="wrap promo-grid" data-count={banners.length} data-mosaic={mosaic || undefined} data-flip={(mosaic && settings.flip) || undefined}>
        {banners.map((banner, index) => (
          <Art key={banner.id} banner={banner} storeUrl={store.base_url} className="frame" sizes={mosaic && index === 0 ? '(min-width: 700px) 66vw, 100vw' : `(min-width: 700px) ${Math.round(100 / banners.length)}vw, 100vw`} />
        ))}
      </div>
    </Section>
  )
}
