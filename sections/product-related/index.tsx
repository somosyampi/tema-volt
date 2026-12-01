import { cardOptions, Grid } from '../../src/card'
import { Head, Hint, Section, type Props } from '../../src/shared'

export default function ProductRelated({ settings, model, preview }: Props) {
  if (model.page !== 'product') return null
  if (!model.product.similars.length) return preview && <Hint>Este produto não tem produtos relacionados. A seção aparece nos que têm.</Hint>

  return (
    <Section settings={settings} className="related">
      <div className="wrap">
        <Head kicker={settings.kicker} title={settings.title} />
        <Grid products={model.product.similars} options={cardOptions(model)} layout={settings.layout} columns={4} />
      </div>
    </Section>
  )
}
