import { ListingView } from '../../src/listing'
import type { Props } from '../../src/shared'

export default function ListingMain({ settings, store, model }: Props) {
  if (model.page !== 'listing') return null
  return <ListingView listing={model.listing} store={store} model={model} settings={settings} title={model.listing.title} />
}
