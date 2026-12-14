import { toRoute } from '@useyampi/store-components/lib/routes'
import type { CSSProperties } from 'react'
import { payment, type Props, type Settings } from '../../src/shared'
import Link from '../../src/shims/link'

export default function Announcement({ settings, store, model }: Props) {
  if (settings.only_home && model.page !== 'home') return null
  const own = (settings.messages as Settings[]).filter((message) => message.text)
  const messages: Settings[] = own.length ? own : payment(store).map((text) => ({ text, link: null }))
  if (!messages.length) return null

  return (
    <div className="notice" style={{ '--notice-bg': settings.background ?? undefined, '--notice-fg': settings.text_color ?? undefined } as CSSProperties}>
      <ul className="notice-list">
        {messages.map((message, index) => (
          <li key={index}>{message.link ? <Link href={toRoute(message.link, store.base_url)}>{message.text}</Link> : message.text}</li>
        ))}
      </ul>
    </div>
  )
}
