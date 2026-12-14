import { Payments } from '@useyampi/store-components/payments'
import { whatsappUrl } from '@useyampi/store-components/topbar'
import type { Props } from '../../src/shared'
import Link from '../../src/shims/link'

const NETWORKS = [
  ['facebook', 'Facebook'],
  ['instagram', 'Instagram'],
  ['youtube', 'YouTube'],
  ['pinterest', 'Pinterest'],
  ['tiktok', 'TikTok'],
  ['twitter', 'X'],
]

const cnpj = (digits: string) => digits.replace(/^(\d{2})(\d{3})(\d{3})(\d{4})(\d{2})$/, '$1.$2.$3/$4-$5')

export default function Footer({ settings, store, model }: Props) {
  const { company } = store
  const layout = (model.settings.footer_layout as string) ?? 'columns'
  const about = settings.about || store.description
  const profiles = NETWORKS.filter(([network]) => settings[network] && company.social[`${network}_url`])
  const whatsapp = settings.whatsapp && company.whatsapp?.number ? company.whatsapp : null
  const phone = settings.phone && company.phone?.number ? company.phone : null
  const email = settings.email ? company.email : null
  const legal = [company.razao_social, company.cnpj && `CNPJ ${cnpj(company.cnpj)}`, company.address.full_address].filter(Boolean)

  return (
    <footer className="ft" data-layout={layout}>
      <div className="ft-in">
        <div className="ft-brand">
          {layout !== 'brand' && <p className="ft-name">{store.name}</p>}
          {about && <p className="ft-about">{about}</p>}
          {profiles.length > 0 && (
            <ul className="ft-social" aria-label="Redes sociais">
              {profiles.map(([network, label]) => (
                <li key={network}>
                  <a href={company.social[`${network}_url`]!} target="_blank" rel="noopener">
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          )}
        </div>

        {settings.show_categories && store.categories.length > 0 && (
          <nav aria-label="Categorias no rodapé">
            <h2>Categorias</h2>
            <ul>
              {store.categories.map((category) => (
                <li key={category.id}>
                  <Link href={`/${category.slug}`}>{category.name}</Link>
                </li>
              ))}
            </ul>
          </nav>
        )}

        {store.pages.length > 0 && (
          <nav aria-label="Atendimento">
            <h2>Atendimento</h2>
            <ul>
              {store.pages.map((page) => (
                <li key={page.slug}>
                  <Link href={`/atendimento/${page.slug}`}>{page.name}</Link>
                </li>
              ))}
            </ul>
          </nav>
        )}

        {(whatsapp || phone || email) && (
          <div>
            <h2>Fale com a loja</h2>
            <ul>
              {whatsapp && (
                <li>
                  <a href={whatsappUrl(whatsapp)} target="_blank" rel="noopener nofollow">
                    WhatsApp {whatsapp.formated_number}
                  </a>
                </li>
              )}
              {phone && (
                <li>
                  <a href={`tel:+55${phone.number.replace(/\D/g, '')}`}>{phone.formated_number}</a>
                </li>
              )}
              {email && (
                <li>
                  <a href={`mailto:${email}`}>{email}</a>
                </li>
              )}
            </ul>
          </div>
        )}
      </div>

      {layout === 'brand' && <p className="ft-mark">{store.name}</p>}

      <div className="ft-base">
        {settings.show_payments && store.payments.length > 0 && (
          <div className="ft-pay">
            <p className="sr-only">Formas de pagamento</p>
            <Payments payments={store.payments} />
          </div>
        )}
        <p className="ft-legal">
          © {new Date().getFullYear()} {store.name}
          {legal.map((item) => ` · ${item}`)}
        </p>
      </div>
    </footer>
  )
}
