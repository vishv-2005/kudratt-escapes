import Link from 'next/link'
import type { tripRegions } from '@/lib/tripRegions'

export default function RegionGrid({ regions }: { regions: ReturnType<typeof tripRegions> }) {
  return <div className="trip-grid region-grid">{regions.map(region =>
    <Link key={region.slug} className="trip-card region-card" href={{pathname:'/tours', query:{destination:region.slug}}}>
      <div className="card-photo">{region.image && <img loading="lazy" src={region.image} alt="" width="640" height="420" />}</div>
      <div className="card-body"><h3>{region.name}</h3><p>{region.count} {region.count === 1 ? 'trip' : 'trips'} →</p></div>
    </Link>
  )}</div>
}
