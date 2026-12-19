import TripCollection from '@/components/TripCollection'
import { publishedTours } from '@/lib/publishedTours'
export default async function Page() {
  const tours = await publishedTours()
  return <section className="wrap section"><p className="eyebrow">Sacred journeys</p><h1>Pilgrimage trips</h1><p className="lead">Explore temple towns and mountain shrines, from Dwarka to the Char Dham route.</p><TripCollection tours={tours.filter(t => t.isPilgrimage)} /></section>
}
