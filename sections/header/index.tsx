import { CartButton } from '@useyampi/store-components/cart'
import { CloseIcon, MenuIcon } from '@useyampi/store-components/icons'
import { toRoute } from '@useyampi/store-components/lib/routes'
import { SearchBox } from '@useyampi/store-components/search'
import { guessIcon, Icon } from '../../src/icons'
import type { Props, Settings } from '../../src/shared'
import Image from '../../src/shims/image'
import Link from '../../src/shims/link'

const CART_LABELS = { open_one: 'Abrir carrinho, {count} item', open_other: 'Abrir carrinho, {count} itens' }

export default function Header({ settings, store, model }: Props) {
  const promotions = settings.promotions ? store.promotions : []
  const links = (settings.links as Settings[]).filter((link) => link.label && link.link)
  const icons = settings.menu_icons !== false
  const layout = (model.settings.header_layout as string) ?? 'bar'

  return (
    <header className="hd" data-layout={layout} data-menu-mobile={model.settings.menu_mobile} data-transparent={model.settings.header_transparent === true || undefined}>
      <div className="hd-bar">
        <button className="icon-button hd-open" popoverTarget="menu" aria-label="Abrir menu">
          <MenuIcon />
        </button>

        <Link href="/" className="logo">
          {store.logo_url ? <Image src={store.logo_url} alt={store.name} fill sizes="260px" loading="eager" /> : store.name}
        </Link>

        <div className="hd-find">
          {layout === 'panel' && (
            <button className="hd-cats" popoverTarget="menu">
              <Icon name="grid" />
              {settings.menu_label || 'Categorias'}
            </button>
          )}
          <SearchBox
            endpoint={model.searchUrl}
            storeId={store.id}
            complete={settings.search_complete !== false}
            popular={settings.search_popular !== false}
            terms={(settings.search_terms ?? '').split('\n')}
            labels={{ ...(settings.search_placeholder && { placeholder: settings.search_placeholder }), ...(settings.search_title && { top: settings.search_title }) }}
          />
        </div>

        <CartButton labels={CART_LABELS} />
      </div>

      <nav id="menu" popover="auto" className="menu" aria-label="Categorias">
        <div className="menu-head">
          <p className="kicker">Categorias</p>
          <button className="icon-button" popoverTarget="menu" popoverTargetAction="hide" aria-label="Fechar menu">
            <CloseIcon />
          </button>
        </div>
        <ul className="menu-list">
          {store.categories.map((category) => (
            <li key={category.id}>
              <Link href={`/${category.slug}`}>
                {icons && <Icon name={guessIcon(category.name)} />}
                {category.name}
              </Link>
              {category.children?.data.length ? (
                <ul>
                  {category.children.data.map((child) => (
                    <li key={child.id}>
                      <Link href={`/${category.slug}/${child.slug}`}>{child.name}</Link>
                    </li>
                  ))}
                </ul>
              ) : null}
            </li>
          ))}
          {promotions.map((promotion) => (
            <li key={promotion.slug} className="menu-sale">
              <Link href={`/promocoes/${promotion.slug}`}>
                {icons && <Icon name="tag" />}
                {promotion.name}
              </Link>
            </li>
          ))}
        </ul>
        {links.length > 0 && (
          <ul className="menu-links">
            {links.map((link, index) => (
              <li key={index}>
                <Link href={toRoute(link.link, store.base_url)}>{link.label}</Link>
              </li>
            ))}
          </ul>
        )}
      </nav>
    </header>
  )
}
