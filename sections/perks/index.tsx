import type { CSSProperties } from 'react'
import { Icon } from '../../src/icons'
import { Section, type Props, type Settings } from '../../src/shared'

export default function Perks({ settings }: Props) {
  const items = (settings.items as Settings[]).filter((item) => item.title || item.text)
  if (!items.length) return null

  return (
    <Section settings={settings} className="perks" style={{ '--perk-icon': settings.icon_color ?? undefined } as CSSProperties}>
      <ul className="wrap perks-list" data-layout={settings.layout}>
        {items.map((item, index) => (
          <li key={index}>
            <span className="perk-icon">
              <Icon name={item.icon ?? 'shield'} />
            </span>
            <p>
              {item.title && <strong>{item.title}</strong>}
              {item.text && <span>{item.text}</span>}
            </p>
          </li>
        ))}
      </ul>
    </Section>
  )
}
