import type { CardProduct } from '@useyampi/store-components/lib/types'
import { Price } from '@useyampi/store-components/price'
import { Icon } from '../../src/icons'
import { Button, Head, Section, type Props, type Settings } from '../../src/shared'
import Image from '../../src/shims/image'

export default function Specs({ settings }: Props) {
  const product = settings.product as CardProduct | null
  const items = (settings.items as Settings[]).filter((item) => item.value || item.label)
  const photo = product?.images.data[0]?.url

  return (
    <Section settings={settings} className="specs">
      <div className="wrap specs-in" data-product={product ? '' : undefined}>
        <div className="specs-copy">
          <Head kicker={settings.kicker} title={settings.title} text={settings.text} />
          {product && (
            <div className="specs-product">
              <span className="specs-media frame">{photo && <Image src={photo} alt="" fill sizes="(min-width: 1000px) 220px, 40vw" />}</span>
              <div>
                <p className="specs-name">{product.name}</p>
                <Price prices={product.prices.data} />
                {settings.cta_label && <Button href={`/produto/${product.slug}`}>{settings.cta_label}</Button>}
              </div>
            </div>
          )}
        </div>
        {items.length > 0 && (
          <ul className="specs-grid" data-count={items.length}>
            {items.map((item, index) => (
              <li key={index}>
                <span className="specs-icon">
                  <Icon name={item.icon ?? 'bolt'} />
                </span>
                <p className="specs-value">
                  {item.value}
                  {item.unit && <small> {item.unit}</small>}
                </p>
                {item.label && <p className="specs-label">{item.label}</p>}
              </li>
            ))}
          </ul>
        )}
      </div>
    </Section>
  )
}
