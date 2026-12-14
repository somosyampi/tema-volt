import { JsonLd } from '@useyampi/store-components/json-ld'
import Link from './shims/link'

type Crumb = { name: string; href: string }

export function Crumbs({ trail, current, siteUrl }: { trail: Crumb[]; current: string; siteUrl: string }) {
  const steps = [{ name: 'Início', href: '/' }, ...trail]

  return (
    <nav aria-label="Você está em" className="crumbs">
      <JsonLd
        data={{
          '@type': 'BreadcrumbList',
          itemListElement: [...steps.map((step) => ({ name: step.name, item: siteUrl + step.href })), { name: current }].map((item, index) => ({ '@type': 'ListItem', position: index + 1, ...item })),
        }}
      />
      <ol>
        {steps.map((step) => (
          <li key={step.href}>
            <Link href={step.href}>{step.name}</Link>
          </li>
        ))}
        <li aria-current="page">{current}</li>
      </ol>
    </nav>
  )
}
