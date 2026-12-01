import { ListingView } from '../../src/listing'
import type { Props } from '../../src/shared'

function Popular({ title, terms }: { title: string | null; terms: string[] }) {
  return (
    <nav className="popular" aria-label={title || 'Os mais buscados'}>
      {title && <p className="kicker">{title}</p>}
      <div className="chips">
        {terms.map((term) => (
          <a key={term} href={`/busca?q=${encodeURIComponent(term)}`}>
            {term}
          </a>
        ))}
      </div>
    </nav>
  )
}

export default function SearchMain({ settings, store, model }: Props) {
  const term = model.page === 'listing' ? (model.listing.extra?.q ?? '') : ''
  const fill = (text: string | null) => (text ?? '').replaceAll('{busca}', () => term)
  const terms = model.page === 'search-empty' ? model.popular : model.page === 'listing' ? model.listing.popular : undefined
  const popular = settings.show_popular && terms?.length ? <Popular title={settings.popular_title} terms={terms} /> : null

  if (model.page === 'search-empty')
    return (
      <div className="page search-empty">
        <p className="kicker">Busca</p>
        <h1>O que você procura?</h1>
        <p className="empty">{settings.short_text}</p>
        {popular}
      </div>
    )

  if (model.page !== 'listing') return null
  return <ListingView listing={model.listing} store={store} model={model} settings={settings} title={fill(settings.title) || model.listing.title} empty={fill(settings.empty_text)} after={model.listing.products.length ? null : popular} />
}
