import { ArrowUpRight, Clock3, MapPin } from 'lucide-react'
import Link from 'next/link'

export interface TourCardData {
  slug: string
  name: string
  destination: string
  type: 'pilgrimage' | 'adventure' | 'leisure' | 'cultural'
  duration: string
  price: number | null
  seatsAvailable: number | null
  heroImage: string
  shortDescription: string
  isFeatured?: boolean
  isPilgrimage?: boolean
  rating?: number
  reviewCount?: number
}

interface TourCardProps {
  tour: TourCardData
  index?: number
}

export default function TourCard({ tour }: TourCardProps) {
  return <Link href={`/tours/${tour.slug}`} className="trip-card">
    <div className="card-photo">{tour.heroImage && <img src={tour.heroImage} alt="" width="640" height="420" />}
      <span className="trip-type">{tour.type}</span>
    </div>
    <div className="card-body"><p className="trip-meta"><MapPin size={14}/>{tour.destination}
      {tour.duration && tour.duration !== 'TBD' && <><Clock3 size={14}/>{tour.duration}</>}</p>
      <h3>{tour.name}</h3><p className="card-description">{tour.shortDescription}</p>
      <div className="card-bottom"><strong>{tour.price == null ? 'Price on request' : 'From ₹' + tour.price.toLocaleString('en-IN')}</strong><span className="round-arrow" aria-hidden="true"><ArrowUpRight size={18}/></span></div>
    </div>
  </Link>
}
