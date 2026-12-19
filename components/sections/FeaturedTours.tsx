'use client'

import { useState } from 'react'
import TourCard from '@/components/ui/TourCard'
import SectionHeading from '@/components/ui/SectionHeading'
import GlassButton from '@/components/ui/GlassButton'
import { useTours } from '@/components/TourCatalog'
import { motion, AnimatePresence } from 'framer-motion'

const filterCategories = [
  { id: 'all', label: '✨ All Experiences' },
  { id: 'pilgrimage', label: '🛕 Sacred Pilgrimages' },
  { id: 'adventure', label: '🏔️ Mountain Treks' },
  { id: 'leisure', label: '🌿 Luxury Escapes' },
  { id: 'cultural', label: '🎨 Cultural Trails' },
]

export default function FeaturedTours() {
  const allFeatured = useTours().filter(t => t.isFeatured)
  const [activeCategory, setActiveCategory] = useState('all')

  const filteredTours = activeCategory === 'all'
    ? allFeatured
    : allFeatured.filter((tour) => tour.type === activeCategory)

  return (
    <section className="py-12 sm:py-16 relative z-10 bg-slate-50/50" id="featured-tours">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          badge="Curated Collections"
          title="Handcrafted Tour Packages"
          subtitle="Explore our top-rated tour packages thoughtfully designed for authentic Himalayan discovery and soul enrichment."
        />

        {/* Category Pills */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
          {filterCategories.map((cat) => {
            const isActive = activeCategory === cat.id
            return (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`px-5 py-2.5 rounded-full text-xs sm:text-sm font-bold transition-all duration-300 cursor-pointer ${
                  isActive
                    ? 'bg-slate-900 text-white shadow-md shadow-slate-900/10 scale-105'
                    : 'bg-white text-slate-600 border border-slate-200 hover:border-slate-300 hover:text-slate-900 hover:bg-slate-50'
                }`}
              >
                {cat.label}
              </button>
            )
          })}
        </div>

        {/* Tour Cards Grid */}
        <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          <AnimatePresence mode="popLayout">
            {filteredTours.map((tour, i) => (
              <motion.div
                key={tour.slug}
                layout
                initial={false}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3 }}
              >
                <TourCard tour={tour} index={i} />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {filteredTours.length === 0 && (
          <div className="text-center py-12 text-slate-500 font-medium">
            No tours found in this category. Browse all tours below!
          </div>
        )}

        {/* View All CTA */}
        <div className="text-center mt-14">
          <GlassButton href="/tours" variant="navy" size="lg">
            Explore All Tour Packages →
          </GlassButton>
        </div>
      </div>
    </section>
  )
}
