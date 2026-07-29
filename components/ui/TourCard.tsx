'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import Link from 'next/link'
import { MapPin, Clock, Users, Star, ArrowRight, Heart } from 'lucide-react'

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
  rating?: number
  reviewCount?: number
}

interface TourCardProps {
  tour: TourCardData
  index?: number
}

const typeStyles: Record<string, { bg: string; text: string; border: string }> = {
  pilgrimage: {
    bg: 'bg-amber-50',
    text: 'text-amber-700',
    border: 'border-amber-200',
  },
  adventure: {
    bg: 'bg-emerald-50',
    text: 'text-emerald-700',
    border: 'border-emerald-200',
  },
  leisure: {
    bg: 'bg-sky-50',
    text: 'text-sky-700',
    border: 'border-sky-200',
  },
  cultural: {
    bg: 'bg-orange-50',
    text: 'text-orange-700',
    border: 'border-orange-200',
  },
}

export default function TourCard({ tour, index = 0 }: TourCardProps) {
  const [liked, setLiked] = useState(false)
  const badgeStyle = typeStyles[tour.type] || typeStyles.leisure
  const ratingVal = tour.rating || 4.9
  const reviewsVal = tour.reviewCount || Math.floor(28 + (index * 9) % 45)

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-30px' }}
      transition={{ duration: 0.5, delay: index * 0.08, ease: 'easeOut' }}
    >
      <div className="group relative rounded-2xl border border-slate-200/90 bg-white overflow-hidden transition-all duration-300 hover:border-orange-300 hover:-translate-y-1.5 hover:shadow-2xl hover:shadow-slate-900/10 flex flex-col h-full">
        {/* Wishlist Toggle Button */}
        <button
          onClick={(e) => {
            e.preventDefault()
            e.stopPropagation()
            setLiked(!liked)
          }}
          className="absolute top-3 right-3 z-20 w-9 h-9 rounded-full bg-white/90 backdrop-blur-md border border-slate-200 flex items-center justify-center text-slate-400 hover:text-rose-500 hover:bg-white transition-all shadow-sm cursor-pointer"
          aria-label="Add to wishlist"
        >
          <Heart className={`w-4 h-4 ${liked ? 'fill-rose-500 text-rose-500' : ''}`} />
        </button>

        <Link href={`/tours/${tour.slug}`} className="flex flex-col flex-1">
          {/* Card Image Header */}
          <div className="relative h-56 overflow-hidden bg-slate-100">
            <div
              className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
              style={{ backgroundImage: `url(${tour.heroImage})` }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent" />

            {/* Category Pill */}
            <div className="absolute top-3 left-3 z-10">
              <div className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider border ${badgeStyle.bg} ${badgeStyle.text} ${badgeStyle.border} shadow-sm`}>
                {tour.type}
              </div>
            </div>

            {/* Rating Pill */}
            <div className="absolute bottom-3 left-3 z-10 flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-white/90 backdrop-blur-md border border-slate-200 text-slate-900 text-xs font-bold shadow-sm">
              <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
              <span>{ratingVal}</span>
              <span className="text-slate-500 font-normal">({reviewsVal})</span>
            </div>
          </div>

          {/* Card Body */}
          <div className="p-5 flex flex-col flex-1">
            <h3 className="text-xl font-bold font-display text-slate-900 group-hover:text-[#ea580c] transition-colors duration-300 line-clamp-1">
              {tour.name}
            </h3>

            {/* Meta Tags */}
            <div className="flex flex-wrap items-center gap-x-4 gap-y-2 mt-3 text-xs font-semibold text-slate-600">
              <span className="flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-[#ea580c]" />
                {tour.destination}
              </span>
              {tour.duration && (
                <span className="flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5 text-emerald-600" />
                  {tour.duration}
                </span>
              )}
              <span className="flex items-center gap-1.5">
                <Users className="w-3.5 h-3.5 text-sky-600" />
                {tour.seatsAvailable} seats left
              </span>
            </div>

            {/* Description */}
            <p className="text-slate-500 text-sm mt-3 line-clamp-2 leading-relaxed flex-1 font-normal">
              {tour.shortDescription}
            </p>

            {/* Price & CTA Footer */}
            <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between">
              <div>
                <span className="text-[10px] uppercase tracking-wider font-extrabold text-slate-400 block">Starting From</span>
                <span className="text-lg font-extrabold text-slate-900">
                  {tour.price ? `₹${tour.price.toLocaleString('en-IN')}` : 'On Request'}
                </span>
              </div>

              <span className="inline-flex items-center gap-1 text-[#ea580c] text-xs font-extrabold uppercase tracking-wider group-hover:gap-2 transition-all duration-300">
                Details
                <ArrowRight className="w-4 h-4 text-[#ea580c] transition-transform duration-300 group-hover:translate-x-1" />
              </span>
            </div>
          </div>
        </Link>
      </div>
    </motion.div>
  )
}
