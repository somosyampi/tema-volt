import type { CategoryValue, Store } from '@useyampi/storefront-core/model'
import { guessIcon, Icon } from '../../src/icons'
import { Head, Section, type Props, type Settings } from '../../src/shared'
import Image from '../../src/shims/image'
import Link from '../../src/shims/link'

type Tile = { id: number; name: string; href: string; icon: string; image: string | null }

function tiles(store: Store, items: Settings[]): Tile[] {
  if (!items.length) return store.categories.map((category) => ({ id: category.id, name: category.name, href: `/${category.slug}`, icon: guessIcon(category.name), image: null }))

  return items.flatMap(({ category, icon, image, label }: { category: CategoryValue | null; icon: string | null; image: { url: string } | null; label: string | null }) =>
    category ? [{ id: category.id, name: label || category.name, href: `/${category.slug}`, icon: !icon || icon === 'auto' ? guessIcon(category.name) : icon, image: image?.url ?? null }] : [],
  )
}

export default function Categories({ settings, store }: Props) {
  const categories = tiles(store, settings.items)
  if (!categories.length) return null

  return (
    <Section settings={settings} className="cats">
      <div className="wrap">
        <Head kicker={settings.kicker} title={settings.title} />
        <ul className="cats-list" data-layout={settings.layout}>
          {categories.map((category, index) => (
            <li key={category.id}>
              <Link href={category.href} className="cat">
                <span className="cat-icon">{category.image ? <Image src={category.image} alt="" fill sizes="96px" /> : <Icon name={category.icon} />}</span>
                <span className="cat-index" aria-hidden="true">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <span className="cat-name">{category.name}</span>
                <Icon name="arrow" className="icon cat-go" />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  )
}
