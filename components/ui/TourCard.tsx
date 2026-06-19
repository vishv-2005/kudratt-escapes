'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { MapPin, Clock, Users } from 'lucide-react'

export interface TourCardData {
  slug: string
  name: string
  destination: string
  type: 'pilgrimage' | 'adventure' | 'leisure' | 'cultural'
  duration: string
  price: number | null
  seatsAvailable: number
  heroImage: string
  shortDescription: string
  isFeatured?: boolean
  isPilgrimage?: boolean
}

interface TourCardProps {
  tour: TourCardData
  index?: number
}

const typeColors: Record<string, string> = {
  pilgrimage: 'bg-accent-amber/20 text-accent-amber',
  adventure: 'bg-accent-teal/20 text-accent-teal',
  leisure: 'bg-accent-blue/20 text-accent-blue',
  cultural: 'bg-accent-purple/20 text-accent-purple',
}

export default function TourCard({ tour, index = 0 }: TourCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-30px' }}
      transition={{ duration: 0.5, delay: index * 0.1, ease: 'easeOut' }}
    >
      <Link href={`/tours/${tour.slug}`} className="group block">
        <div className="relative rounded-2xl border border-white/10 bg-white/[0.06] backdrop-blur-xl overflow-hidden transition-all duration-300 hover:border-white/20 hover:-translate-y-1 hover:shadow-xl hover:shadow-accent-blue/5">
          {/* Top shimmer */}
          <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent z-10" />

          {/* Image */}
          <div className="relative h-52 overflow-hidden">
            <div
              className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-105"
              style={{ backgroundImage: `url(${tour.heroImage})` }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0a0e1a] via-transparent to-transparent" />

            {/* Price badge */}
            <div className="absolute top-3 left-3 z-10">
              <div className="px-3 py-1.5 rounded-lg bg-black/50 backdrop-blur-md border border-white/10 text-white font-semibold text-sm">
                {tour.price ? `₹${tour.price.toLocaleString('en-IN')}` : 'Price on request'}
              </div>
            </div>

            {/* Type badge */}
            <div className="absolute top-3 right-3 z-10">
              <div className={`px-2.5 py-1 rounded-md text-xs font-medium capitalize ${typeColors[tour.type] || typeColors.leisure}`}>
                {tour.type}
              </div>
            </div>
          </div>

          {/* Content */}
          <div className="p-5">
            <h3 className="text-lg font-semibold text-white group-hover:text-accent-blue transition-colors duration-300 line-clamp-1">
              {tour.name}
            </h3>

            <div className="flex flex-wrap items-center gap-4 mt-3 text-sm text-text-secondary">
              <span className="flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-accent-teal" />
                {tour.destination}
              </span>
              {tour.duration && (
                <span className="flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5 text-accent-purple" />
                  {tour.duration}
                </span>
              )}
              <span className="flex items-center gap-1.5">
                <Users className="w-3.5 h-3.5 text-accent-amber" />
                {tour.seatsAvailable} seats
              </span>
            </div>

            <p className="text-text-muted text-sm mt-3 line-clamp-2">
              {tour.shortDescription}
            </p>

            <div className="mt-4 flex items-center text-accent-blue text-sm font-medium group-hover:gap-2 transition-all duration-300">
              View Details
              <svg className="w-4 h-4 ml-1 transition-transform duration-300 group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  )
}
