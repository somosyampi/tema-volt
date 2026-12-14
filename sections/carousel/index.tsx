import type { Banner } from '@useyampi/store-components/lib/home'
import { Art, exampleBanner, Head, Section, type Props } from '../../src/shared'
import { Slides } from '../../src/slides'

export default function Carousel({ settings, store, preview }: Props) {
  const banners: Banner[] = settings.banners.length || !preview ? settings.banners : [1, 2, 3, 4].map((id) => exampleBanner(-id))
  if (!banners.length) return null
  const perView: number = settings.per_view
  const sizes = `(min-width: 1000px) ${Math.round(100 / perView)}vw, ${Math.round(100 / settings.per_view_mobile)}vw`

  return (
    <Section settings={settings} className="carousel">
      <div className="wrap">
        <Head kicker={settings.kicker} title={settings.title} />
        <Slides label={settings.title || 'Imagens'} perView={perView} perViewMobile={settings.per_view_mobile} ratio={settings.ratio} items={banners.map((banner) => <Art key={banner.id} banner={banner} storeUrl={store.base_url} sizes={sizes} className="frame" />)} />
      </div>
    </Section>
  )
}
