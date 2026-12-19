import Link from 'next/link'
import { publishedTours } from '@/lib/publishedTours'
import TripCollection from '@/components/TripCollection'

type Filters = { destination?: string; type?: string; budget?: string }
export default async function ToursPage({ searchParams }: { searchParams: Promise<Filters> }) {
  const [tours, query] = await Promise.all([publishedTours(), searchParams])
  const slug = (value: string) => value.toLowerCase().trim().replace(/\s+/g, '-')
  const destinations = [...new Set(tours.map(t => t.destination))].sort()
  const types = [...new Set(tours.map(t => t.type))].sort()
  const filtered = tours.filter(t => (!query.destination || slug(t.destination) === query.destination) &&
    (!query.type || t.type === query.type) && (!query.budget || (t.price != null && t.price <= Number(query.budget))))
  return <section className="wrap section"><p className="eyebrow">The collection</p><h1>Explore all trips</h1>
    <form action="/tours" className="filter panel" key={JSON.stringify(query)}>
      <label>Destination<select name="destination" defaultValue={query.destination}><option value="">All destinations</option>{destinations.map(d => <option key={d} value={slug(d)}>{d}</option>)}</select></label>
      <label>Travel style<select name="type" defaultValue={query.type}><option value="">All styles</option>{types.map(t => <option key={t} value={t}>{t}</option>)}</select></label>
      <label>Maximum price (₹)<input type="number" min="1" name="budget" defaultValue={query.budget} placeholder="Any budget" /></label>
      <button className="button">Apply filters</button><Link href="/tours">Reset</Link>
    </form><p className="count">{filtered.length} {filtered.length === 1 ? 'trip' : 'trips'}</p><TripCollection tours={filtered}/></section>
}
