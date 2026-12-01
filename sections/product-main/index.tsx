import { Crumbs } from '../../src/crumbs'
import { JsonLd } from '@yampi/store-components/json-ld'
import { KitOffer } from '@yampi/store-components/kit'
import { plain } from '@yampi/store-components/lib/format'
import { productSchema } from '@yampi/store-components/lib/schema'
import { ProductView } from '@yampi/store-components/product-view'
import { Prose } from '@yampi/store-components/prose'
import { Video } from '@yampi/store-components/video'
import { Icon } from '../../src/icons'
import type { Props, Settings } from '../../src/shared'

const PHOTO_SIZES = '(min-width: 1000px) 46vw, 92vw'
const KIT_LABELS = { add: 'Adicionar kit ao carrinho' }

export default function ProductMain({ settings, store, model }: Props) {
  if (model.page !== 'product') return null
  const { product, siteUrl } = model
  const trust = (settings.trust as Settings[]).filter((item) => item.text)
  const sheet = settings.show_specifications && product.specifications

  return (
    <div className="page pdp" data-gallery={settings.gallery}>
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

      <ProductView
        name={product.name}
        brand={settings.show_brand ? product.brand : undefined}
        images={product.images}
        prices={settings.show_installments ? product.prices : { ...product.prices, installments: undefined }}
        variations={product.variations}
        skus={product.skus}
        tiers={product.tiers}
        flags={product.flags}
        ratings={settings.show_ratings ? product.rated?.ratings : undefined}
        warranty={settings.show_warranty ? product.warranty : undefined}
        installments={settings.show_installments ? product.installments : undefined}
        cashbacks={store.cashbacks}
        lowStock={settings.low_stock}
        groups={product.groups}
        sizes={PHOTO_SIZES}
        thumb={{ width: 72, height: 72 }}
        labels={{ add: settings.add_label || 'Adicionar ao carrinho' }}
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
        {settings.show_kits && product.kits.map((kit) => <KitOffer key={kit.id} kit={kit} labels={KIT_LABELS} />)}
        {settings.show_video && product.video && <Video url={product.video} title={`Vídeo de ${product.name}`} sizes={PHOTO_SIZES} />}
        {settings.show_shipping && (
          <details className="ship">
            <summary>Entrega, trocas e garantia</summary>
            <div className="prose">
              <p>O frete e o prazo de entrega são calculados no carrinho, a partir do seu CEP.</p>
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
          </details>
        )}
      </ProductView>

      {(product.description || sheet) && (
        <div className="pdp-details" data-sheet={sheet ? '' : undefined}>
          {product.description && (
            <section className="pdp-about" aria-labelledby="descricao">
              <h2 id="descricao" className="kicker">
                Descrição
              </h2>
              <Prose html={product.description} />
            </section>
          )}
          {sheet && (
            <section className="pdp-sheet" aria-labelledby="ficha">
              <h2 id="ficha" className="kicker">
                {settings.specifications_title || 'Ficha técnica'}
              </h2>
              <Prose html={product.specifications!} />
            </section>
          )}
        </div>
      )}
    </div>
  )
}
