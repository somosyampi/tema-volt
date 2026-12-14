import { JsonLd } from '@useyampi/store-components/json-ld'
import { KitOffer } from '@useyampi/store-components/kit'
import { plain } from '@useyampi/store-components/lib/format'
import { specs } from '@useyampi/store-components/lib/specs'
import { productSchema } from '@useyampi/store-components/lib/schema'
import { ProductView } from '@useyampi/store-components/product-view'
import { Prose } from '@useyampi/store-components/prose'
import { Specs } from '@useyampi/store-components/specs'
import { SpendTiers } from '@useyampi/store-components/spend-tiers'
import { Video } from '@useyampi/store-components/video'
import { Fragment, type ReactNode } from 'react'
import { Crumbs } from '../../src/crumbs'
import { Icon } from '../../src/icons'
import type { Props, Settings } from '../../src/shared'
import Image from '../../src/shims/image'

export const PHOTO_SIZES = '(min-width: 1000px) 46vw, 92vw'
const GRID_SIZES = '(min-width: 1000px) 360px, 84vw'
const KIT_LABELS = { add: 'Adicionar kit ao carrinho' }

const cashbackText = (text: string) => text.replaceAll('{percentual}', '{percent}%').replaceAll('{valor}', '{value}').replaceAll('{minimo}', '{min}')

export default function ProductMain({ settings, store, model }: Props) {
  if (model.page !== 'product') return null
  const { product, siteUrl } = model
  const gallery = (model.settings.product_gallery as string) ?? 'side'
  const highlights = settings.info_layout !== 'panels'
  const details = highlights ? 'panels' : ((model.settings.product_details as string) ?? 'panels')
  const trust = (settings.trust as Settings[]).filter((item) => item.text)
  const sheet = settings.show_specifications && product.specifications ? product.specifications : null
  const sheetTitle = settings.specifications_title || 'Ficha técnica'
  const strengths = highlights ? specs(sheet) : null
  const shipping = settings.show_shipping && (
    <div className="prose">
      <p>O frete e o prazo de entrega são calculados no checkout, a partir do seu CEP.</p>
      {store.pages.length > 0 && (
        <ul>
          {store.pages.map((page) => (
            <li key={page.slug}>
              <a href={`/atendimento/${page.slug}`}>{page.name}</a>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
  const parts = [
    product.description && { id: 'descricao', title: 'Descrição', body: <Prose html={product.description} /> },
    sheet && { id: 'ficha', title: sheetTitle, body: <Specs html={sheet} /> },
    shipping && { id: 'entrega', title: 'Entrega, trocas e garantia', body: shipping },
  ].filter(Boolean) as { id: string; title: string; body: ReactNode }[]

  const view = (
    <ProductView
      name={product.name}
      brand={settings.show_brand ? product.brand : undefined}
      // ponytail: na grade, as fotos saem do servidor e não trocam com a variação escolhida; para trocar, uma ilha com a grade.
      images={gallery === 'grid' ? [] : product.images}
      prices={settings.show_installments ? product.prices : { ...product.prices, installments: undefined }}
      variations={product.variations}
      skus={gallery === 'grid' ? product.skus.map((sku) => ({ ...sku, images: { data: [] } })) : product.skus}
      tiers={settings.show_tiers ? product.tiers : []}
      flags={product.flags}
      ratings={settings.show_ratings ? product.rated?.ratings : undefined}
      warranty={settings.show_warranty ? product.warranty : undefined}
      installments={settings.show_installments ? product.installments : undefined}
      cashbacks={settings.show_cashback ? store.cashbacks : []}
      cashbackFormat={settings.cashback_format}
      cashbackThreshold={settings.cashback_threshold}
      cashbackFrom={settings.cashback_from}
      lowStock={settings.low_stock}
      groups={product.groups}
      sizes={PHOTO_SIZES}
      thumb={{ width: 72, height: 72 }}
      labels={{
        add: settings.add_label || 'Adicionar ao carrinho',
        ...(settings.tiers_title && { tiers: settings.tiers_title }),
        ...(settings.cashback_text && { cashback: cashbackText(settings.cashback_text) }),
        ...(settings.cashback_from_text && { cashbackFrom: cashbackText(settings.cashback_from_text) }),
      }}
    >
      {trust.length > 0 && (
        <ul className="trust">
          {trust.map((item, index) => (
            <li key={index}>
              <Icon name={item.icon ?? 'shield'} />
              {item.text}
            </li>
          ))}
        </ul>
      )}
      {settings.show_spend && product.spend && <SpendTiers tiers={product.spend} labels={{ ...(settings.spend_title && { title: settings.spend_title }), note: settings.spend_note }} />}
      {settings.show_kits && product.kits.map((kit) => <KitOffer key={kit.id} kit={kit} labels={settings.kits_title ? { ...KIT_LABELS, eyebrow: settings.kits_title } : KIT_LABELS} />)}
      {settings.show_video && product.video && <Video url={product.video} title={`Vídeo de ${product.name}`} sizes={PHOTO_SIZES} />}
      {details === 'accordion'
        ? parts.map((part, index) => (
            <details key={part.id} className="fold" open={index === 0}>
              <summary>{part.title}</summary>
              {part.body}
            </details>
          ))
        : details === 'panels' &&
          shipping && (
            <details className="fold">
              <summary>Entrega, trocas e garantia</summary>
              {shipping}
            </details>
          )}
    </ProductView>
  )

  return (
    <div className="page pdp" data-gallery={gallery} data-tiers={settings.tiers_style} data-kits={settings.kits_style}>
      <JsonLd
        data={productSchema({
          id: product.id,
          name: product.name,
          url: `${siteUrl}/${product.slug}/p`,
          images: product.images,
          description: plain(product.description ?? '').slice(0, 5000) || undefined,
          brand: product.brand,
          category: product.trail.map((category) => category.name).join(' > ') || undefined,
          variations: product.variations,
          skus: product.skus,
          prices: product.prices,
          ratings: product.rated?.ratings,
          reviews: product.rated?.reviews,
        })}
      />
      {settings.show_breadcrumbs && <Crumbs trail={product.trail} current={product.name} siteUrl={siteUrl} />}

      {gallery === 'grid' ? (
        <div className="pdp-split">
          <ul className="pdp-grid" aria-label={`Fotos de ${product.name}`} data-count={product.images.length} tabIndex={0}>
            {product.images.map((image, index) => (
              <li key={image.url}>
                <Image src={image.url} alt={index === 0 ? product.name : ''} fill sizes={GRID_SIZES} loading={index < 2 ? 'eager' : 'lazy'} fetchPriority={index === 0 ? 'high' : undefined} />
              </li>
            ))}
          </ul>
          {view}
        </div>
      ) : (
        view
      )}

      {details === 'panels' && (product.description || sheet) && (
        <div className="pdp-details" data-sheet={sheet && !strengths ? '' : undefined}>
          {strengths && (
            <section className="pdp-strengths" aria-labelledby="ficha">
              <h2 id="ficha" className="kicker">
                {sheetTitle}
              </h2>
              <dl>
                {strengths.rows.map(([name, value], index) => (
                  <div key={index}>
                    <dt>{name}</dt>
                    <dd>{value}</dd>
                  </div>
                ))}
              </dl>
              {strengths.notes.map((note, index) => (
                <p key={index} className="specs-note">
                  {note}
                </p>
              ))}
            </section>
          )}
          {product.description && (
            <section className="pdp-about" aria-labelledby="descricao">
              <h2 id="descricao" className="kicker">
                Descrição
              </h2>
              <Prose html={product.description} />
            </section>
          )}
          {sheet && !strengths && (
            <section className="pdp-sheet" aria-labelledby="ficha">
              <h2 id="ficha" className="kicker">
                {sheetTitle}
              </h2>
              <Specs html={sheet} />
            </section>
          )}
        </div>
      )}

      {details === 'tabs' && parts.length > 0 && (
        <div className="pdp-tabs">
          {parts.map((part, index) => (
            <Fragment key={part.id}>
              <input type="radio" name="detalhes" id={`aba-${part.id}`} defaultChecked={index === 0} />
              <label htmlFor={`aba-${part.id}`}>{part.title}</label>
            </Fragment>
          ))}
          {parts.map((part) => (
            <section key={part.id} aria-label={part.title}>
              {part.body}
            </section>
          ))}
        </div>
      )}
    </div>
  )
}
