import { Video } from '@useyampi/store-components/video'
import { EXAMPLE_IMAGE, Head, Hint, Section, type Props } from '../../src/shared'

export default function VideoSection({ settings, preview }: Props) {
  if (!settings.url && !preview) return null

  return (
    <Section settings={settings} className="film">
      <div className="wrap film-in" data-layout={settings.layout}>
        <Head kicker={settings.kicker} title={settings.title} text={settings.text} />
        {settings.url ? (
          <Video url={settings.url} title={settings.title ?? ''} sizes={settings.layout === 'side' ? '(min-width: 900px) 60vw, 100vw' : '(min-width: 1320px) 1240px, 100vw'} />
        ) : (
          <div className="video-example">
            <img src={EXAMPLE_IMAGE} alt="" />
            <Hint>Cole o endereço de um vídeo do YouTube no campo da seção.</Hint>
          </div>
        )}
      </div>
    </Section>
  )
}
