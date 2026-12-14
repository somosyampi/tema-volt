import type { Banner } from '@useyampi/store-components/lib/home'
import { toRoute } from '@useyampi/store-components/lib/routes'
import type { Store } from '@useyampi/storefront-core/model'
import type { SectionProps } from '@useyampi/storefront-core/sections'
import type { CSSProperties, ReactNode } from 'react'
import { Icon } from './icons'
import { getImageProps } from './shims/image'
import Link from './shims/link'

export type Settings = Record<string, any>
export type Props = SectionProps<Settings>

export const EXAMPLE_IMAGE = '/_yampi/tema/placeholder.svg'
export const exampleBanner = (id: number): Banner => ({ id, name: '', link: null, image_url: EXAMPLE_IMAGE, mobile_image_url: null, dimensions: null })

export function Hint({ children }: { children: ReactNode }) {
  return <p className="hint">{children}</p>
}

export const cta = (settings: Settings, storeUrl: string, prefix = 'cta') =>
  settings[`${prefix}_label`] ? { label: settings[`${prefix}_label`] as string, href: toRoute((settings[`${prefix}_link`] as string | null) || '/', storeUrl) } : null

export function payment({ payment_methods }: Store) {
  const pix = payment_methods.find((method) => method.type === 'pix')?.discount_percent
  const installments = payment_methods.find((method) => method.type === 'credit_card')?.installments?.interest_free
  return [pix ? `${pix}% off no Pix` : null, installments && installments > 1 ? `Até ${installments}x sem juros` : null].filter(Boolean)
}

type SectionAttrs = { settings: Settings; className: string; children: ReactNode; label?: string; style?: CSSProperties; under?: boolean }

export function Section({ settings, className, children, label, style, under }: SectionAttrs) {
  const colors = { '--s-bg': settings.background ?? undefined, '--s-text': settings.text_color ?? undefined, ...style } as CSSProperties

  return (
    <section className={`s ${className}`} data-pad={settings.padding ?? undefined} data-tone={settings.background || settings.text_color ? '' : undefined} data-under={under || undefined} style={colors} aria-label={label}>
      {children}
    </section>
  )
}

type HeadProps = { kicker?: string | null; title?: string | null; text?: string | null; link?: { label: string; href: string } | null; align?: string }

export function Head({ kicker, title, text, link, align }: HeadProps) {
  if (!kicker && !title && !text && !link) return null

  return (
    <header className="head" data-align={align}>
      <div>
        {kicker && <p className="kicker">{kicker}</p>}
        {title && <h2>{title}</h2>}
        {text && <p className="head-text">{text}</p>}
      </div>
      {link && <More href={link.href} label={link.label} />}
    </header>
  )
}

function More({ href, label }: { href: string; label: string }) {
  return (
    <Link href={href} className="more">
      {label}
      <Icon name="arrow" />
    </Link>
  )
}

export function Button({ href, children, ghost = false }: { href: string; children: ReactNode; ghost?: boolean }) {
  return (
    <Link href={href} className={ghost ? 'button button-ghost' : 'button'}>
      {children}
    </Link>
  )
}

const PORTRAIT = { width: 800, height: 1000 }
const WIDE = { width: 1440, height: 560 }

const bannerSize = (banner: Banner, art: 'desktop' | 'mobile' = 'desktop', fallback = PORTRAIT) => ({
  width: Math.round(Number(banner.dimensions?.[art].width)) || fallback.width,
  height: Math.round(Number(banner.dimensions?.[art].height)) || fallback.height,
})

type ArtProps = { banner: Banner; storeUrl: string; sizes: string; priority?: boolean; className?: string }

export function Art({ banner, storeUrl, sizes, priority = false, className }: ArtProps) {
  const common = { alt: banner.name, sizes, loading: priority ? 'eager' : 'lazy', fetchPriority: priority ? 'high' : undefined } as const
  const desktop = getImageProps({ ...common, src: banner.image_url, ...bannerSize(banner, 'desktop', WIDE) }).props
  const mobile = banner.mobile_image_url && getImageProps({ ...common, src: banner.mobile_image_url, ...bannerSize(banner, 'mobile') }).props

  const picture = (
    <picture className={className}>
      {mobile && <source media="(max-width: 699px)" srcSet={mobile.srcSet ?? mobile.src} sizes={sizes} width={mobile.width} height={mobile.height} />}
      <img {...desktop} />
    </picture>
  )

  return banner.link ? (
    <Link href={toRoute(banner.link, storeUrl)} className="art-link">
      {picture}
    </Link>
  ) : (
    picture
  )
}
