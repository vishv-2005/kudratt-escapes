import RegionGrid from '@/components/RegionGrid'
import { publishedTours } from '@/lib/publishedTours'
import { tripRegions } from '@/lib/tripRegions'

export default async function Page() {
  const regions = tripRegions(await publishedTours())
  return <section className="wrap section"><p className="eyebrow">Browse by region</p><h1>Destinations</h1>
    {regions.length ? <RegionGrid regions={regions}/> : <p>Contact us for available destinations.</p>}
  </section>
}
