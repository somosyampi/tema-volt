import { Crumbs } from './crumbs'
import { Filters } from '@useyampi/store-components/filters'
import { prose } from '@useyampi/store-components/lib/format'
import { plural } from '@useyampi/store-components/lib/labels'
import { listingHref, SORTS, type ListingState, type Sort } from '@useyampi/store-components/lib/routes'
import type { Category } from '@useyampi/store-components/lib/types'
import type { ListingPage, Model, Store } from '@useyampi/storefront-core/model'
import type { CSSProperties, ReactNode } from 'react'
import { cardOptions, Grid } from './card'
import { Icon } from './icons'
import type { Settings } from './shared'
import Link from './shims/link'

const ORDER: Sort[] = ['best_sellers', 'newest', 'rating', 'lowest_price', 'highest_price']
const FILTER_LABELS = { filter: 'Filtrar', filters: 'Filtros', results_one: 'Ver {count} produto', results_other: 'Ver {count} produtos' }
const GRID_SIZES = '(min-width: 1200px) 300px, (min-width: 700px) 33vw, 50vw'

function findCategory(categories: Category[], slug: string) {
  for (const category of categories) {
    if (category.slug === slug) return { category, parent: null }
    const child = category.children?.data.find((child) => `${category.slug}/${child.slug}` === slug)
    if (child) return { category: child, parent: category }
  }
  return null
}

function Pagination({ page, pages, href }: { page: number; pages: number; href: (page: number) => string }) {
  const numbers = [...new Set([1, page - 1, page, page + 1, pages])].filter((number) => number >= 1 && number <= pages).sort((a, b) => a - b)

  return (
    <nav className="pagination" aria-label="Paginação">
      {page > 1 ? (
        <Link href={href(page - 1)} rel="prev" className="page-step page-prev">
          <Icon name="arrow" />
          Anterior
        </Link>
      ) : (
        <span />
      )}
      <ol>
        {numbers.map((number, index) => (
          <li key={number} data-gap={index > 0 && number - numbers[index - 1] > 1 ? '' : undefined}>
            {number === page ? (
              <span aria-current="page">{number}</span>
            ) : (
              <Link href={href(number)} aria-label={`Página ${number}`}>
                {number}
              </Link>
            )}
          </li>
        ))}
      </ol>
      {page < pages ? (
        <Link href={href(page + 1)} rel="next" className="page-step">
          Próxima
          <Icon name="arrow" />
        </Link>
      ) : (
        <span />
      )}
    </nav>
  )
}

type Props = { listing: ListingPage; store: Store; model: Model; settings: Settings; title: string; empty?: string; after?: ReactNode }

export function ListingView({ listing, store, model, settings, title, empty, after }: Props) {
  const { state, base, extra, total, pages, products } = listing
  const href = (next: ListingState) => listingHref(base, next, extra)
  const filters = (model.settings.listing_filters as string) ?? 'sidebar'
  const facets =
    filters === 'hidden'
      ? []
      : listing.facets.filter(({ param }) => (settings.filter_brands || !param.startsWith('brand')) && (settings.filter_categories || !param.startsWith('categor')))
  const filtering = Object.values(state.filters ?? {}).flat().length
  const options: [Sort | undefined, string][] = [[undefined, 'Relevância'], ...ORDER.filter((sort) => settings[`sort_${sort}`]).map((sort): [Sort, string] => [sort, SORTS[sort]])]
  const current = options.find(([sort]) => sort === state.sort_by)?.[1] ?? options[0][1]
  const found = listing.context === 'category' ? findCategory(store.categories, listing.slug) : null
  const parent = found?.parent ?? found?.category
  const siblings = settings.show_subcategories ? (parent?.children?.data ?? []) : []

  return (
    <div data-yampi-listing="" className="page lst" data-filters={filters} data-facets={facets.length > 0 || undefined} style={{ '--cols': settings.columns, '--cols-side': Math.max(2, settings.columns - 1), '--cols-m': settings.columns_mobile } as CSSProperties}>
      <header className="lst-head">
        {settings.show_breadcrumbs && <Crumbs trail={found?.parent ? [{ name: found.parent.name, href: `/${found.parent.slug}` }] : []} current={title} siteUrl={model.siteUrl} />}
        <div className="lst-title">
          <h1>{title}</h1>
          {settings.show_count && <p className="lst-count">{plural('{count} produto', '{count} produtos', total)}</p>}
        </div>
        {parent && siblings.length > 0 && (
          <nav aria-label="Subcategorias" className="chips">
            <Link href={`/categoria/${parent.slug}`} aria-current={found?.parent ? undefined : 'page'}>
              Tudo em {parent.name}
            </Link>
            {siblings.map((child) => (
              <Link key={child.id} href={`/categoria/${parent.slug}/${child.slug}`} aria-current={child.id === found?.category.id ? 'page' : undefined}>
                {child.name}
              </Link>
            ))}
          </nav>
        )}
      </header>

      <div className="lst-tools">
        {facets.length > 0 && (
          <button className="tool filters-open" popoverTarget="filtros">
            <Icon name="sliders" />
            Filtrar
            {filtering > 0 && <span className="tool-count">{filtering}</span>}
          </button>
        )}
        {total > 1 && (
          <div className="sort">
            <button className="tool" popoverTarget="ordenar">
              <span className="sort-label">Ordenar por</span> {current}
              <Icon name="chevron" />
            </button>
            <nav id="ordenar" popover="auto" className="sort-menu" aria-label="Ordenar por">
              <ul>
                {options.map(([sort, label]) => (
                  <li key={label}>
                    <Link href={href({ ...state, sort_by: sort, page: 1 })} aria-current={sort === state.sort_by ? 'true' : undefined}>
                      {label}
                      <Icon name="check" />
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
        )}
      </div>

      <div className="lst-body">
        <Filters
          facets={facets}
          state={state}
          base={base}
          extra={extra}
          total={total}
          open={settings.filters_open === 'all' ? undefined : Number(settings.filters_open)}
          exclusive={settings.filters_exclusive}
          labels={FILTER_LABELS}
        />
        <div className="lst-main">
          {products.length > 0 ? (
            <Grid products={products} options={cardOptions(model)} sizes={GRID_SIZES} eager={4} columns={settings.columns} lines={settings.grid_style === 'lines'} />
          ) : (
            <p className="empty">{empty || 'Nenhum produto encontrado.'}</p>
          )}
          {pages > 1 && <Pagination page={state.page} pages={pages} href={(page) => href({ ...state, page })} />}
          {after}
        </div>
      </div>

      {settings.show_description && listing.description && state.page === 1 && <section className="prose lst-about" dangerouslySetInnerHTML={{ __html: prose(listing.description, 2) }} />}
    </div>
  )
}
