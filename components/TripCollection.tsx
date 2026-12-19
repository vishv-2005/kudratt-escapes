import TourCard from './ui/TourCard'
import type { TourPackage } from '@/lib/tourData'

export default function TripCollection({ tours }: { tours: TourPackage[] }) {
  return tours.length ? <div className="trip-grid">{tours.map(tour => <TourCard key={tour.slug} tour={tour} />)}</div> :
    <p className="panel">No trips match this selection. <a href="/contact">Ask the agency about a custom trip.</a></p>
}
