import type { CSSProperties, ReactNode } from 'react'

type Props = { label: string; items: ReactNode[]; perView?: number; perViewMobile?: number; ratio?: string; className?: string }

// ponytail: setas e marcadores são os ::scroll-button e ::scroll-marker do CSS, sem JavaScript; no navegador que ainda não os
// tem, o carrossel rola com o dedo, o trackpad ou a barra de rolagem. Para setas em todos, uma ilha com scrollBy.
export function Slides({ label, items, perView = 1, perViewMobile = 1, ratio = 'auto', className = '' }: Props) {
  return (
    <div className={`slides ${className}`}>
      <div className="slides-track" role="region" aria-roledescription="carrossel" aria-label={label} tabIndex={0} style={{ '--per': perView, '--per-m': perViewMobile, '--ratio': ratio } as CSSProperties}>
        {items.map((item, index) => (
          <div key={index} className="slide" role="group" aria-roledescription="slide" aria-label={`${index + 1} de ${items.length}`}>
            {item}
          </div>
        ))}
      </div>
    </div>
  )
}
