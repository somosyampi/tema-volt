import type { CardProduct } from '@useyampi/store-components/lib/types'
import { Price } from '@useyampi/store-components/price'
import { Icon } from '../../src/icons'
import { EXAMPLE_IMAGE, Head, Hint, Section, type Props, type Settings } from '../../src/shared'
import Image from '../../src/shims/image'
import Link from '../../src/shims/link'

const EXAMPLES: CardProduct[] = ['A', 'B', 'C'].map((letter, index) => ({
  id: -index - 1,
  name: `Modelo ${letter}`,
  slug: '',
  images: { data: [{ url: EXAMPLE_IMAGE }] },
  prices: { data: { price: 0, price_sale: 0, has_promotion: false, percent_discount: 0 } },
}))

function Value({ text }: { text: string | null }) {
  const value = (text ?? '').trim()
  if (/^sim$/i.test(value))
    return (
      <span className="yes">
        <Icon name="check" />
        <span className="sr-only">Sim</span>
      </span>
    )
  if (/^n[aã]o$/i.test(value))
    return (
      <span className="no">
        <Icon name="minus" />
        <span className="sr-only">Não</span>
      </span>
    )
  return value || '—'
}

export default function Compare({ settings, preview }: Props) {
  const chosen: CardProduct[] = settings.products.slice(0, 4)
  const products = chosen.length > 1 ? chosen : preview ? EXAMPLES : []
  if (!products.length) return null
  const rows = (settings.rows as Settings[]).filter((row) => row.label)
  const highlight = Number(settings.highlight)
  const marked = (index: number) => (index + 1 === highlight ? '' : undefined)
  const title = settings.title || 'Comparativo'

  return (
    <Section settings={settings} className="compare">
      <div className="wrap">
        <Head kicker={settings.kicker} title={settings.title} text={settings.text} />
        <div className="compare-scroll" role="region" aria-label={title} tabIndex={0}>
          <table className="compare-table" style={{ '--n': products.length } as never}>
            <caption className="sr-only">{title}</caption>
            <thead>
              <tr>
                <td />
                {products.map((product, index) => (
                  <th key={product.id} scope="col" data-hl={marked(index)}>
                    {marked(index) !== undefined && settings.highlight_label && <span className="badge badge-hl">{settings.highlight_label}</span>}
                    <Link href={product.slug ? `/produto/${product.slug}` : '#'} className="compare-product">
                      <span className="compare-media">{product.images.data[0] && <Image src={product.images.data[0].url} alt="" fill sizes="160px" />}</span>
                      <span className="compare-name">{product.name}</span>
                    </Link>
                    {settings.show_price && product.prices.data.price > 0 && <Price prices={product.prices.data} />}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((row, index) => (
                <tr key={index}>
                  <th scope="row">{row.label}</th>
                  {products.map((product, column) => (
                    <td key={product.id} data-hl={marked(column)}>
                      <Value text={row[`value_${column + 1}`]} />
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {preview && chosen.length < 2 && <Hint>Escolha de 2 a 4 produtos. As linhas da tabela ficam nas configurações da seção.</Hint>}
      </div>
    </Section>
  )
}
