import TourCard from '@/components/ui/TourCard'
import SectionHeading from '@/components/ui/SectionHeading'
import { getPilgrimageTours } from '@/lib/tourData'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Pilgrimage Packages — Sacred Journeys Across India',
  description: 'Discover our curated pilgrimage tour packages — Char Dham Yatra, Kedarnath, Badrinath, Dwarka-Somnath and more. Spiritual journeys crafted with devotion.',
}

export default function PilgrimagePage() {
  const pilgrimages = getPilgrimageTours()

  return (
    <div className="pt-24 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Hero */}
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-1.5 mb-6 text-xs font-medium tracking-widest uppercase rounded-full bg-accent-amber/10 text-accent-amber border border-accent-amber/20">
            ✦ Sacred Journeys
          </span>
          <h1 className="text-4xl md:text-5xl font-bold font-display text-white leading-tight">
            Pilgrimage Packages
          </h1>
          <p className="mt-4 text-text-secondary text-lg max-w-2xl mx-auto">
            Embark on transformative spiritual journeys to the most sacred destinations in India. Each package is crafted with reverence, comfort, and care.
          </p>
        </div>

        {/* Tour grid */}
        {pilgrimages.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {pilgrimages.map((tour, i) => (
              <TourCard key={tour.slug} tour={tour} index={i} />
            ))}
          </div>
        ) : (
          <div className="text-center py-20">
            <p className="text-text-secondary text-lg">Pilgrimage packages coming soon.</p>
          </div>
        )}
      </div>
    </div>
  )
}
