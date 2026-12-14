import { quickBuySku } from '@useyampi/store-components/lib/cart'
import { brl } from '@useyampi/store-components/lib/format'
import type { CardProduct } from '@useyampi/store-components/lib/types'
import { Price } from '@useyampi/store-components/price'
import { QuickBuy } from '@useyampi/store-components/quick-buy'
import { Rating } from '@useyampi/store-components/rating'
import type { Model } from '@useyampi/storefront-core/model'
import type { CSSProperties } from 'react'
import { EXAMPLE_IMAGE } from './shared'
import Image, { getImageProps } from './shims/image'
import Link from './shims/link'

export const CARD_SIZES = '(min-width: 1200px) 300px, (min-width: 700px) 30vw, 50vw'
const LABELS = { add: 'Adicionar {name} ao carrinho' }
const BLANK = 'data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw=='

type CardOptions = { style: string; quickBuy: boolean; hover: boolean; parcels: number; minParcel: number; pix: number }

export function cardOptions({ settings, store }: Model): CardOptions {
  const card = store.payment_methods.find((method) => method.type === 'credit_card')?.installments as { interest_free?: number; min_value?: number | string } | null | undefined

  return {
    style: (settings.card_style as string) ?? 'framed',
    quickBuy: settings.quick_buy !== false,
    hover: settings.card_hover !== false,
    parcels: card?.interest_free ?? 0,
    minParcel: Number(card?.min_value) || 0,
    pix: store.payment_methods.find((method) => method.type === 'pix')?.discount_percent ?? 0,
  }
}

function parcelsOf(price: number, { parcels, minParcel }: Pick<CardOptions, 'parcels' | 'minParcel'>) {
  const count = Math.min(parcels, minParcel > 0 ? Math.floor(price / minParcel) : parcels)
  return count > 1 ? { count, value: price / count } : null
}

// <source> com media: no celular, sem hover, a segunda foto nem é baixada.
function Alternate({ src, sizes }: { src: string; sizes: string }) {
  const { props } = getImageProps({ src, alt: '', sizes, fill: true })

  return (
    <picture className="card-alt">
      <source media="(hover: hover) and (pointer: fine)" srcSet={props.srcSet ?? props.src} sizes={props.sizes} />
      <img src={BLANK} alt="" loading="lazy" decoding="async" />
    </picture>
  )
}

type CardProps = { product: CardProduct; options: CardOptions; sizes?: string; eager?: boolean; priority?: boolean }

export function Card({ product, options, sizes = CARD_SIZES, eager = false, priority = false }: CardProps) {
  const prices = product.prices.data
  const [first, second] = product.images.data
  const quick = options.quickBuy ? quickBuySku(product) : null
  const off = prices.has_promotion && prices.price_sale > prices.price ? Math.round((1 - prices.price / prices.price_sale) * 100) : 0
  const parcel = parcelsOf(prices.price, options)
  const flags = product.flags?.data ?? []

  return (
    <li className="card" data-style={options.style}>
      <span className="card-media">
        {first && <Image src={first.url} alt="" fill sizes={sizes} loading={eager ? 'eager' : 'lazy'} fetchPriority={priority ? 'high' : undefined} />}
        {options.hover && second && <Alternate src={second.url} sizes={sizes} />}
        {off >= 1 && <span className="badge">−{off}%</span>}
      </span>
      <div className="card-body">
        {flags.length > 0 && (
          <p className="card-specs">
            {flags.map((flag) => (
              <span key={flag.id}>{flag.name} </span>
            ))}
          </p>
        )}
        <h3 className="card-name">
          <Link href={`/produto/${product.slug}`}>{product.name}</Link>
        </h3>
        {product.total_approved_reviews ? <Rating value={product.rating} count={product.total_approved_reviews} /> : null}
        <div className="card-price">
          <Price prices={prices} />
          {parcel && (
            <p className="card-parcels">
              {parcel.count}x de {brl(parcel.value)} <span>sem juros</span>
            </p>
          )}
          {options.pix > 0 && (
            <p className="card-pix">
              {brl(prices.price * (1 - options.pix / 100))} no Pix
            </p>
          )}
        </div>
      </div>
      {quick && <QuickBuy skuId={quick} name={product.name} labels={LABELS} />}
    </li>
  )
}

type GridProps = { products: CardProduct[]; options: CardOptions; sizes?: string; eager?: number; layout?: string; columns?: number; lines?: boolean }

const railSizes = (columns: number) => `(min-width: 1200px) ${Math.round(1320 / columns)}px, (min-width: 700px) ${Math.round(100 / Math.min(columns, 3))}vw, 62vw`

export function Grid({ products, options, sizes, eager = 0, layout = 'grid', columns = 4, lines = false }: GridProps) {
  const rail = layout === 'carousel'

  const list = (
    <ul className="grid" data-rail={rail || undefined} data-lines={lines || undefined} style={{ '--cols': columns } as CSSProperties}>
      {products.map((product, index) => (
        <Card key={product.id} product={product} options={options} sizes={sizes ?? (rail ? railSizes(columns) : CARD_SIZES)} eager={index < eager} priority={index < Math.min(eager, 2)} />
      ))}
    </ul>
  )

  return rail ? <div className="rail">{list}</div> : list
}

export function ExampleCards({ count = 4, style }: { count?: number; style?: string }) {
  return (
    <ul className="grid" style={{ '--cols': count } as CSSProperties}>
      {Array.from({ length: count }, (_, index) => (
        <li key={index} className="card" data-style={style}>
          <span className="card-media">
            <img className="example" src={EXAMPLE_IMAGE} alt="" />
          </span>
          <div className="card-body">
            <p className="card-name">Produto da coleção</p>
            <p className="price">
              <span>R$ 0,00</span>
            </p>
          </div>
        </li>
      ))}
    </ul>
  )
}
