import { Rating } from '@useyampi/store-components/rating'
import type { ReviewValue } from '@useyampi/storefront-core/model'
import type { CSSProperties } from 'react'
import { Head, Section, type Props } from '../../src/shared'
import Link from '../../src/shims/link'

const EXAMPLES: ReviewValue[] = [1, 2, 3].map((id) => ({
  id: -id,
  rating: 5,
  name: 'Nome do cliente',
  message: 'O depoimento de quem comprou aparece aqui, com a nota que deu ao produto.',
  created_at: { date: '' },
  product: null,
}))

export default function Testimonials({ settings, preview }: Props) {
  const reviews: ReviewValue[] = settings.reviews.length || !preview ? settings.reviews : EXAMPLES
  if (!reviews.length) return null

  return (
    <Section settings={settings} className="reviews-s">
      <div className="wrap">
        <Head kicker={settings.kicker} title={settings.title} />
        <ul className="quotes" style={{ '--visible': settings.visible } as CSSProperties}>
          {reviews.map((review) => (
            <li key={review.id} className="quote">
              <Rating value={review.rating} />
              <blockquote>{review.message}</blockquote>
              <p className="quote-by">
                <strong>{review.name}</strong>
                {review.product && <Link href={`/produto/${review.product.slug}`}>{review.product.name}</Link>}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  )
}
