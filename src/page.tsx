import { CartProvider } from '@useyampi/store-components/cart'
import { CookieNotice } from '@useyampi/store-components/cookie-notice'
import type { Model, SectionModel } from '@useyampi/storefront-core/model'
import { sections as registry } from '@useyampi/storefront-core/sections'
import type { GroupKind } from '@useyampi/storefront-core/theme'

const CART_LABELS = { title: 'Carrinho', close: 'Fechar carrinho', empty: 'Seu carrinho está vazio.', failed: 'Não foi possível atualizar o carrinho. Tente novamente.' }

const cartOptions = (settings: Model['settings']) => ({
  variant: settings.cart_layout as string,
  savings: { items: settings.cart_item_savings === true, total: settings.cart_savings === true },
  empty: {
    text: settings.cart_empty_text as never,
    action: settings.cart_empty_button ? { label: settings.cart_empty_button as string, href: (settings.cart_empty_link as string | null) || '/' } : undefined,
  },
})

function Section({ section, model }: { section: SectionModel; model: Model }) {
  const Own = registry[section.type]
  return Own ? <Own id={section.id} settings={section.settings} store={model.store} model={model} preview={model.preview === true} /> : null
}

function Sections({ model, sections = model.sections, group }: { model: Model; sections?: SectionModel[]; group?: GroupKind }) {
  return sections.map((section) => (
    // @ts-expect-error
    <yampi-section key={section.id} data-id={section.id} data-type={section.type} data-group={group}>
      <Section section={section} model={model} />
    </yampi-section>
  ))
}

export function PageSections({ model }: { model: Model }) {
  return (
    <CartProvider checkout={model.store.checkout} labels={CART_LABELS} {...cartOptions(model.settings)}>
      <Sections model={model} />
    </CartProvider>
  )
}

function Content({ model }: { model: Model }) {
  if (model.page === 'home')
    return (
      <>
        <h1 className="sr-only">{model.store.name}</h1>
        <Sections model={model} />
      </>
    )
  if (model.page !== 'not-found') return <Sections model={model} />

  return (
    <div className="page not-found">
      <p className="kicker">Erro 404</p>
      <h1>Página não encontrada</h1>
      <p>O endereço pode ter mudado ou o produto saiu de linha. Use a busca ou volte para o início.</p>
      <a href="/" className="button">
        Voltar para a loja
      </a>
    </div>
  )
}

export function Page({ model }: { model: Model }) {
  const { store } = model

  return (
    <>
      <a className="skip" href="#conteudo">
        Pular para o conteúdo
      </a>
      <CartProvider checkout={store.checkout} labels={CART_LABELS} {...cartOptions(model.settings)}>
        <Sections model={model} sections={model.groups?.header ?? []} group="header" />
        <main id="conteudo" data-width={model.settings.page_layout === 'full' ? 'full' : undefined}>
          <Content model={model} />
        </main>
        <Sections model={model} sections={model.groups?.footer ?? []} group="footer" />
      </CartProvider>
      {store.cookies && <CookieNotice href={`/atendimento/${store.cookies.slug}`} />}
      <script type="module" src={__CLIENT_SCRIPT__} />
    </>
  )
}

declare const __CLIENT_SCRIPT__: string
