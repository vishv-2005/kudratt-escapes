'use client'

import { useState, useMemo } from 'react'
import { motion } from 'framer-motion'
import TourCard from '@/components/ui/TourCard'
import SectionHeading from '@/components/ui/SectionHeading'
import { tourPackages, getUniqueDestinations, getUniqueTypes } from '@/lib/tourData'
import { SlidersHorizontal, X } from 'lucide-react'


export default function ToursPage() {
  const [destination, setDestination] = useState('')
  const [type, setType] = useState('')
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 50000])
  const [showFilters, setShowFilters] = useState(false)

  const destinations = getUniqueDestinations()
  const types = getUniqueTypes()

  const filtered = useMemo(() => {
    return tourPackages.filter((tour) => {
      if (destination && tour.destination.toLowerCase() !== destination.toLowerCase()) return false
      if (type && tour.type !== type) return false
      if (tour.price && (tour.price < priceRange[0] || tour.price > priceRange[1])) return false
      return true
    })
  }, [destination, type, priceRange])

  const hasFilters = destination || type || priceRange[0] > 0 || priceRange[1] < 50000

  const clearFilters = () => {
    setDestination('')
    setType('')
    setPriceRange([0, 50000])
  }

  const selectClass =
    'w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white text-sm focus:outline-none focus:border-accent-blue/50 transition-all appearance-none cursor-pointer'

  return (
    <div className="pt-24 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          badge="Tour Packages"
          title="Explore All Packages"
          subtitle="Find the perfect trip — from sacred pilgrimages to adventure expeditions across India and beyond."
        />

        {/* Filter Bar */}
        <motion.div
          className="relative rounded-2xl border border-white/10 bg-white/[0.06] backdrop-blur-xl overflow-hidden p-6 mb-10"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent" />

          {/* Mobile toggle */}
          <button
            className="flex items-center gap-2 text-white text-sm font-medium mb-4 lg:hidden"
            onClick={() => setShowFilters(!showFilters)}
          >
            <SlidersHorizontal className="w-4 h-4" />
            {showFilters ? 'Hide Filters' : 'Show Filters'}
          </button>

          <div className={`grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 ${showFilters ? '' : 'hidden lg:grid'}`}>
            <div>
              <label className="text-text-muted text-xs uppercase tracking-wider mb-2 block">Destination</label>
              <select
                value={destination}
                onChange={(e) => setDestination(e.target.value)}
                className={selectClass}
                id="filter-destination"
              >
                <option value="">All Destinations</option>
                {destinations.map((d) => (
                  <option key={d} value={d}>{d}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="text-text-muted text-xs uppercase tracking-wider mb-2 block">Tour Type</label>
              <select
                value={type}
                onChange={(e) => setType(e.target.value)}
                className={selectClass}
                id="filter-type"
              >
                <option value="">All Types</option>
                {types.map((t) => (
                  <option key={t} value={t} className="capitalize">{t.charAt(0).toUpperCase() + t.slice(1)}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="text-text-muted text-xs uppercase tracking-wider mb-2 block">
                Max Price: ₹{priceRange[1].toLocaleString('en-IN')}
              </label>
              <input
                type="range"
                min={0}
                max={50000}
                step={1000}
                value={priceRange[1]}
                onChange={(e) => setPriceRange([0, parseInt(e.target.value)])}
                className="w-full accent-accent-blue"
                id="filter-price"
              />
            </div>

            <div className="flex items-end">
              {hasFilters && (
                <button
                  onClick={clearFilters}
                  className="flex items-center gap-1.5 px-4 py-3 text-sm text-text-secondary hover:text-white transition-colors"
                >
                  <X className="w-4 h-4" />
                  Clear Filters
                </button>
              )}
            </div>
          </div>
        </motion.div>

        {/* Results */}
        <div className="flex items-center justify-between mb-6">
          <p className="text-text-secondary text-sm">
            Showing <span className="text-white font-medium">{filtered.length}</span> package{filtered.length !== 1 ? 's' : ''}
          </p>
        </div>

        {filtered.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((tour, i) => (
              <TourCard key={tour.slug} tour={tour} index={i} />
            ))}
          </div>
        ) : (
          <div className="text-center py-20">
            <p className="text-text-secondary text-lg">No packages match your filters.</p>
            <button
              onClick={clearFilters}
              className="mt-4 text-accent-blue text-sm hover:underline"
            >
              Clear all filters
            </button>
          </div>
        )}
      </div>
    </div>
  )
}
