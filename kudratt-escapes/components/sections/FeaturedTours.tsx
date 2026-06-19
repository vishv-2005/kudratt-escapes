'use client'

import TourCard from '@/components/ui/TourCard'
import SectionHeading from '@/components/ui/SectionHeading'
import GlassButton from '@/components/ui/GlassButton'
import { getFeaturedTours } from '@/lib/tourData'

export default function FeaturedTours() {
  const featured = getFeaturedTours()

  return (
    <section className="py-20 relative" id="featured-tours">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          badge="Top Picks"
          title="Our Best Packages"
          subtitle="Carefully curated tour packages that offer the perfect blend of adventure, spirituality, and relaxation."
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {featured.slice(0, 6).map((tour, i) => (
            <TourCard key={tour.slug} tour={tour} index={i} />
          ))}
        </div>

        <div className="text-center mt-12">
          <GlassButton href="/tours" variant="outline" size="lg">
            View All Packages →
          </GlassButton>
        </div>
      </div>
    </section>
  )
}
