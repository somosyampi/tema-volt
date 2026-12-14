import { RichText } from '@useyampi/store-components/rich-text'
import { Icon } from '../../src/icons'
import { Button, cta, Section, type Props, type Settings } from '../../src/shared'

export default function Faq({ id, settings, store }: Props) {
  const items = (settings.items as Settings[]).filter((item) => item.question)
  if (!items.length) return null
  const action = cta(settings, store.base_url)

  return (
    <Section settings={settings} className="faq">
      <div className="wrap faq-in" data-layout={settings.layout}>
        <div className="faq-head">
          {settings.kicker && <p className="kicker">{settings.kicker}</p>}
          {settings.title && <h2>{settings.title}</h2>}
          {settings.text && <p className="head-text">{settings.text}</p>}
          {action && (
            <Button href={action.href} ghost>
              {action.label}
            </Button>
          )}
        </div>
        <div className="faq-list">
          {items.map((item, index) => (
            // `name` agrupa as perguntas: abrir uma fecha a outra, sem JavaScript.
            <details key={index} name={`faq-${id}`} open={settings.first_open && index === 0}>
              <summary>
                {item.question}
                <Icon name="chevron" />
              </summary>
              {item.answer?.length > 0 && <RichText value={item.answer} />}
            </details>
          ))}
        </div>
      </div>
    </Section>
  )
}
