import { toRoute } from '@useyampi/store-components/lib/routes'
import type { CSSProperties } from 'react'
import { Head, Hint, Section, type Props, type Settings } from '../../src/shared'
import Image from '../../src/shims/image'
import Link from '../../src/shims/link'

const EXAMPLES = ['Sua marca', 'Marca 2', 'Marca 3', 'Marca 4', 'Marca 5', 'Marca 6'].map((name) => ({ name, image: null, link: null }))

export default function Brands({ settings, store, preview }: Props) {
  const chosen = (settings.items as Settings[]).filter((item) => item.name || item.image)
  const items = chosen.length ? chosen : preview ? EXAMPLES : []
  if (!items.length) return null

  return (
    <Section settings={settings} className="brands">
      <div className="wrap">
        <Head kicker={settings.kicker} title={settings.title} />
        <ul className="brands-grid" data-gray={settings.grayscale || undefined} style={{ '--cols': settings.columns } as CSSProperties}>
          {items.map((item, index) => {
            const mark = item.image ? (
              <span className="brand-logo">
                <Image src={item.image.url} alt={item.image.alt || item.name || ''} fill sizes="180px" />
              </span>
            ) : (
              <span className="brand-name">{item.name}</span>
            )

            return (
              <li key={index}>
                {item.link ? (
                  <Link href={toRoute(item.link, store.base_url)} className="brand">
                    {mark}
                  </Link>
                ) : (
                  <span className="brand">{mark}</span>
                )}
              </li>
            )
          })}
        </ul>
        {preview && !chosen.length && <Hint>Adicione as marcas com o logo e o link de cada uma.</Hint>}
      </div>
    </Section>
  )
}
