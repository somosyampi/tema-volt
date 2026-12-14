import { RichText } from '@useyampi/store-components/rich-text'
import { Button, cta, Section, type Props } from '../../src/shared'

export default function Text({ settings, store }: Props) {
  const action = cta(settings, store.base_url)

  return (
    <Section settings={settings} className="text">
      <div className="wrap text-in" data-align={settings.align} data-width={settings.width} data-framed={settings.framed || undefined}>
        {settings.kicker && <p className="kicker">{settings.kicker}</p>}
        {settings.title && <h2>{settings.title}</h2>}
        <RichText value={settings.text} />
        {action && <Button href={action.href}>{action.label}</Button>}
      </div>
    </Section>
  )
}
