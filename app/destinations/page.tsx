import Link from 'next/link'
import { publishedTours } from '@/lib/publishedTours'

export default async function Page() {
  const tours = await publishedTours()
  const regions = [...new Set(tours.map(t => t.destination))]
  return <section className="wrap section"><p className="eyebrow">Browse by region</p><h1>Destinations</h1><div className="trip-grid">{regions.map(region => {
    const group = tours.filter(t => t.destination === region)
    return <Link key={region} className="trip-card region-card" href={'/tours?destination='+encodeURIComponent(region.toLowerCase().trim().replace(/\s+/g,'-'))}>
      <div className="card-photo">{group[0].heroImage && <img src={group[0].heroImage} alt="" width="640" height="420" />}</div>
      <div className="card-body"><h3>{region}</h3><p>{group.length} {group.length === 1 ? 'trip' : 'trips'} →</p></div></Link>
  })}</div>{!regions.length && <p>Contact us for available destinations.</p>}</section>
}
