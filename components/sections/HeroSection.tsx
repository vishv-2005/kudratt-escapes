'use client'

import { useTours, useDestinations } from '@/components/TourCatalog'
import { useState } from 'react'
import { motion } from 'framer-motion'
import GlassButton from '@/components/ui/GlassButton'
import { MapPin, Users, Star, ChevronDown, Search, Filter, Sparkles, Flame, ShieldCheck } from 'lucide-react'
import { useRouter } from 'next/navigation'

const stats = [
  { icon: Users, label: 'Happy Travellers', value: '1,200+' },
  { icon: MapPin, label: 'Handcrafted Destinations', value: '30+' },
  { icon: Star, label: '5-Star Experience', value: '4.9/5' },
]

export default function HeroSection() {
  const regions = useDestinations()
  const quickTags = useTours().slice(0, 4).map(t => ({ label: t.name, href: `/tours/${t.slug}` }))
  const router = useRouter()
  const [destination, setDestination] = useState('')
  const [tourType, setTourType] = useState('')
  const [activeTab, setActiveTab] = useState('all')

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    let query = '/tours'
    const params = new URLSearchParams()
    if (destination) params.append('destination', destination)
    if (tourType || activeTab !== 'all') params.append('type', tourType || activeTab)
    if (params.toString()) query += `?${params.toString()}`
    router.push(query)
  }

  return (
    <section className="relative isolate flex items-center justify-center overflow-hidden pt-28 pb-10 sm:pt-32 bg-slate-900" id="hero">
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-cover bg-center" style={{ backgroundImage: "linear-gradient(180deg,rgba(7,21,37,.64),rgba(7,21,37,.77)),url('/travel/spiti.webp')" }} />
      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Social Proof Badge */}
        <motion.div
          initial={false}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
        >
          <span className="inline-flex items-center gap-2 px-4 py-1.5 mb-6 text-xs font-bold tracking-wide rounded-full bg-orange-100/80 text-[#ea580c] border border-orange-200 shadow-sm backdrop-blur-md">
            <Sparkles className="w-3.5 h-3.5 text-emerald-600 animate-pulse" />
            Top Rated Himalayan & Pilgrimage Escapes
          </span>
        </motion.div>

        {/* Headline */}
        <motion.h1
          className="text-4xl sm:text-6xl md:text-7xl lg:text-7xl font-bold font-display leading-[1.1] tracking-tight text-white"
          initial={false}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1, ease: 'easeOut' }}
        >
          Unforgettable Journeys
          <br />
          <span className="text-orange-200">Crafted for the Soul</span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          className="mt-6 text-base sm:text-xl text-slate-100 max-w-3xl mx-auto leading-relaxed font-normal"
          initial={false}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2, ease: 'easeOut' }}
        >
          Discover sacred pilgrimages, high-altitude starlit treks, and luxury mountain getaways — with itineraries tailored by Kudratt Escapes.
        </motion.p>

        {/* Interactive Search Container */}
        <motion.div
          className="mt-10 max-w-4xl mx-auto"
          initial={false}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3, ease: 'easeOut' }}
        >
          <div className="bg-white p-4 sm:p-5 rounded-3xl border border-slate-200/90 shadow-2xl shadow-slate-900/10 backdrop-blur-xl">
            {/* Search Category Tabs */}
            <div className="flex items-center justify-center gap-2 mb-4 border-b border-slate-100 pb-3 overflow-x-auto no-scrollbar">
              {[
                { id: 'all', label: 'All Escapes' },
                { id: 'pilgrimage', label: '🛕 Pilgrimages' },
                { id: 'adventure', label: '🏔️ Mountain Treks' },
                { id: 'leisure', label: '🌿 Luxury Getaways' },
              ].map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`px-4 py-1.5 rounded-full text-xs font-bold transition-all ${
                    activeTab === tab.id
                      ? 'bg-slate-900 text-white shadow-sm'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200 hover:text-slate-900'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            {/* Form Fields */}
            <form onSubmit={handleSearch} className="flex flex-col sm:flex-row items-center gap-3">
              {/* Destination Picker */}
              <div className="flex-1 w-full sm:w-auto px-4 py-3 rounded-2xl bg-slate-50 border border-slate-200 hover:border-orange-400 transition-colors flex items-center gap-3 text-left">
                <MapPin className="w-5 h-5 text-[#ea580c] shrink-0" />
                <div className="flex-1 min-w-0">
                  <label className="block text-[10px] font-extrabold uppercase tracking-wider text-slate-500">Destination</label>
                  <select
                    value={destination}
                    onChange={(e) => setDestination(e.target.value)}
                    className="w-full bg-transparent text-sm font-bold text-slate-900 focus:outline-none cursor-pointer"
                  >
                    <option value="">Where do you want to go?</option>
                    {regions.map(region => <option key={region.slug} value={region.slug}>{region.name}</option>)}
                  </select>
                </div>
              </div>

              {/* Experience Type Picker */}
              <div className="flex-1 w-full sm:w-auto px-4 py-3 rounded-2xl bg-slate-50 border border-slate-200 hover:border-orange-400 transition-colors flex items-center gap-3 text-left">
                <Filter className="w-5 h-5 text-emerald-600 shrink-0" />
                <div className="flex-1 min-w-0">
                  <label className="block text-[10px] font-extrabold uppercase tracking-wider text-slate-500">Travel Style</label>
                  <select
                    value={tourType}
                    onChange={(e) => setTourType(e.target.value)}
                    className="w-full bg-transparent text-sm font-bold text-slate-900 focus:outline-none cursor-pointer"
                  >
                    <option value="">Any Travel Style</option>
                    <option value="pilgrimage">Sacred Pilgrimage</option>
                    <option value="adventure">High Altitude Trekking</option>
                    <option value="leisure">Luxury Resort Stay</option>
                    <option value="cultural">Cultural Heritage</option>
                  </select>
                </div>
              </div>

              {/* Search Submit Button */}
              <button
                type="submit"
                className="w-full sm:w-auto px-8 py-4 rounded-2xl bg-gradient-to-r from-[#ea580c] via-[#f97316] to-[#e11d48] text-white font-bold text-sm flex items-center justify-center gap-2 hover:brightness-110 shadow-lg shadow-orange-500/25 transition-all duration-300 cursor-pointer"
              >
                <Search className="w-4 h-4 stroke-[2.5]" />
                Search Escapes
              </button>
            </form>
          </div>
        </motion.div>

        {/* Quick Trending Tags */}
        <motion.div
          className="mt-5 flex flex-wrap items-center justify-center gap-2"
          initial={false}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4, ease: 'easeOut' }}
        >
          <span className="text-xs font-semibold text-white flex items-center gap-1">
            <Flame className="w-3.5 h-3.5 text-orange-500" /> Trending Now:
          </span>
          {quickTags.map((tag) => (
            <a
              key={tag.label}
              href={tag.href}
              className="px-3 py-1 rounded-full text-xs font-semibold bg-white border border-slate-200 text-slate-700 hover:border-orange-500 hover:text-orange-600 transition-colors shadow-2xs"
            >
              {tag.label}
            </a>
          ))}
        </motion.div>

        {/* Stat Pills */}
        <motion.div
          className="mt-7 flex flex-wrap items-center justify-center gap-4 sm:gap-8"
          initial={false}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5, ease: 'easeOut' }}
        >
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="flex items-center gap-3 px-5 py-2.5 rounded-full bg-white border border-slate-200/80 shadow-md shadow-slate-900/5 transition-all hover:border-slate-300"
            >
              <stat.icon className="w-4 h-4 text-[#ea580c]" />
              <span className="text-slate-900 font-extrabold text-sm">{stat.value}</span>
              <span className="text-slate-500 text-xs font-medium">{stat.label}</span>
            </div>
          ))}
        </motion.div>

        {/* Scroll Indicator */}
        <motion.div
          className="mt-10 flex justify-center"
          initial={false}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
        >
          <a
            href="#featured-tours"
            className="p-2.5 rounded-full border border-slate-200 bg-white text-slate-400 hover:text-slate-900 hover:border-slate-300 transition-colors animate-bounce shadow-sm"
            aria-label="Scroll to featured tours"
          >
            <ChevronDown className="w-5 h-5" />
          </a>
        </motion.div>
      </div>
    </section>
  )
}
