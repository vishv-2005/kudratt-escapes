'use client'

import { useState } from 'react'
import { useParams } from 'next/navigation'
import { motion, AnimatePresence } from 'framer-motion'
import { getTourBySlug } from '@/lib/tourData'
import { MapPin, Clock, Users, Calendar, ChevronDown, Check, X as XIcon } from 'lucide-react'
import GlassButton from '@/components/ui/GlassButton'
import BookingModal from '@/components/layout/BookingModal'
import Link from 'next/link'

type TabKey = 'overview' | 'itinerary' | 'inclusions' | 'gallery'

export default function TourDetailPage() {
  const params = useParams()
  const slug = params.slug as string
  const tour = getTourBySlug(slug)

  const [activeTab, setActiveTab] = useState<TabKey>('overview')
  const [expandedDay, setExpandedDay] = useState<number | null>(null)
  const [bookingOpen, setBookingOpen] = useState(false)

  if (!tour) {
    return (
      <div className="pt-32 pb-20 text-center">
        <h1 className="text-3xl font-bold text-white font-display">Tour Not Found</h1>
        <p className="text-text-secondary mt-4">The tour you&apos;re looking for doesn&apos;t exist.</p>
        <GlassButton href="/tours" className="mt-8">
          ← Back to Tours
        </GlassButton>
      </div>
    )
  }

  const tabs: { key: TabKey; label: string }[] = [
    { key: 'overview', label: 'Overview' },
    { key: 'itinerary', label: 'Itinerary' },
    { key: 'inclusions', label: 'Inclusions & Exclusions' },
    { key: 'gallery', label: 'Gallery' },
  ]

  const typeColors: Record<string, string> = {
    pilgrimage: 'bg-accent-amber/20 text-accent-amber',
    adventure: 'bg-accent-teal/20 text-accent-teal',
    leisure: 'bg-accent-blue/20 text-accent-blue',
    cultural: 'bg-accent-purple/20 text-accent-purple',
  }

  return (
    <>
      {/* Hero */}
      <section className="relative h-[50vh] min-h-[400px] overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${tour.heroImage})` }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-bg-base via-bg-base/60 to-transparent" />

        <div className="absolute bottom-0 left-0 right-0 z-10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-10">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <div className="flex items-center gap-3 mb-3">
                <span className={`px-3 py-1 rounded-md text-xs font-medium capitalize ${typeColors[tour.type]}`}>
                  {tour.type}
                </span>
                <span className="text-text-secondary text-sm flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5" /> {tour.destination}
                </span>
              </div>
              <h1 className="text-3xl md:text-5xl font-bold text-white font-display mb-2">
                {tour.name}
              </h1>
              <p className="text-2xl font-bold text-accent-blue">
                {tour.price ? `₹${tour.price.toLocaleString('en-IN')}` : 'Price on request'}
                {tour.price && <span className="text-text-muted text-sm font-normal ml-2">per person</span>}
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Quick Info Bar */}
      <div className="border-y border-white/10 bg-white/[0.03] backdrop-blur-xl">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex flex-wrap gap-6 text-sm text-text-secondary">
            {tour.duration && tour.duration !== 'TBD' && (
              <span className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-accent-purple" />
                {tour.duration}
              </span>
            )}
            <span className="flex items-center gap-2">
              <Users className="w-4 h-4 text-accent-teal" />
              {tour.seatsAvailable} seats available
            </span>
            {tour.departureDate && (
              <span className="flex items-center gap-2">
                <Calendar className="w-4 h-4 text-accent-amber" />
                Departure: {new Date(tour.departureDate).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}
              </span>
            )}
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          {/* Left — Tabs Content */}
          <div className="lg:col-span-2">
            {/* Tabs */}
            <div className="flex gap-1 p-1 rounded-xl bg-white/5 border border-white/10 mb-8 overflow-x-auto no-scrollbar">
              {tabs.map((tab) => (
                <button
                  key={tab.key}
                  onClick={() => setActiveTab(tab.key)}
                  className={`px-4 py-2.5 rounded-lg text-sm font-medium transition-all whitespace-nowrap ${
                    activeTab === tab.key
                      ? 'bg-accent-blue text-white'
                      : 'text-text-secondary hover:text-white hover:bg-white/5'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3 }}
              >
                {/* Overview */}
                {activeTab === 'overview' && (
                  <div className="prose prose-invert max-w-none">
                    <p className="text-text-secondary leading-relaxed text-base whitespace-pre-line">
                      {tour.fullDescription}
                    </p>
                  </div>
                )}

                {/* Itinerary */}
                {activeTab === 'itinerary' && (
                  <div className="space-y-3">
                    {tour.itinerary.length > 0 ? (
                      tour.itinerary.map((day) => (
                        <div
                          key={day.day}
                          className="rounded-xl border border-white/10 bg-white/[0.04] overflow-hidden"
                        >
                          <button
                            className="w-full flex items-center justify-between p-4 text-left"
                            onClick={() => setExpandedDay(expandedDay === day.day ? null : day.day)}
                          >
                            <div className="flex items-center gap-3">
                              <span className="w-10 h-10 rounded-lg bg-accent-blue/10 text-accent-blue text-sm font-bold flex items-center justify-center shrink-0">
                                D{day.day}
                              </span>
                              <span className="text-white font-medium text-sm">{day.title}</span>
                            </div>
                            <ChevronDown
                              className={`w-5 h-5 text-text-muted transition-transform ${
                                expandedDay === day.day ? 'rotate-180' : ''
                              }`}
                            />
                          </button>
                          <AnimatePresence>
                            {expandedDay === day.day && (
                              <motion.div
                                initial={{ height: 0, opacity: 0 }}
                                animate={{ height: 'auto', opacity: 1 }}
                                exit={{ height: 0, opacity: 0 }}
                                transition={{ duration: 0.3 }}
                                className="overflow-hidden"
                              >
                                <p className="px-4 pb-4 text-text-secondary text-sm leading-relaxed ml-[52px]">
                                  {day.description}
                                </p>
                              </motion.div>
                            )}
                          </AnimatePresence>
                        </div>
                      ))
                    ) : (
                      <p className="text-text-muted text-center py-8">
                        Detailed itinerary coming soon. Contact us for more information.
                      </p>
                    )}
                  </div>
                )}

                {/* Inclusions & Exclusions */}
                {activeTab === 'inclusions' && (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="rounded-xl border border-white/10 bg-white/[0.04] p-6">
                      <h3 className="text-white font-semibold mb-4 flex items-center gap-2">
                        <Check className="w-5 h-5 text-accent-teal" />
                        Inclusions
                      </h3>
                      <ul className="space-y-2.5">
                        {tour.inclusions.map((item, i) => (
                          <li key={i} className="flex items-start gap-2 text-text-secondary text-sm">
                            <Check className="w-4 h-4 text-accent-teal shrink-0 mt-0.5" />
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div className="rounded-xl border border-white/10 bg-white/[0.04] p-6">
                      <h3 className="text-white font-semibold mb-4 flex items-center gap-2">
                        <XIcon className="w-5 h-5 text-red-400" />
                        Exclusions
                      </h3>
                      <ul className="space-y-2.5">
                        {tour.exclusions.map((item, i) => (
                          <li key={i} className="flex items-start gap-2 text-text-secondary text-sm">
                            <XIcon className="w-4 h-4 text-red-400 shrink-0 mt-0.5" />
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                )}

                {/* Gallery */}
                {activeTab === 'gallery' && (
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                    {tour.gallery.map((img, i) => (
                      <div key={i} className="aspect-[4/3] rounded-xl overflow-hidden">
                        <img
                          src={img}
                          alt={`${tour.name} gallery image ${i + 1}`}
                          className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                        />
                      </div>
                    ))}
                    {tour.gallery.length === 0 && (
                      <p className="text-text-muted col-span-full text-center py-8">
                        Photo gallery coming soon.
                      </p>
                    )}
                  </div>
                )}
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Right — Sidebar */}
          <div className="lg:col-span-1">
            <div className="sticky top-24">
              <div className="rounded-2xl border border-white/10 bg-white/[0.06] backdrop-blur-xl overflow-hidden">
                <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent" />
                <div className="p-6">
                  <div className="text-center mb-6">
                    <p className="text-text-muted text-sm">Starting from</p>
                    <p className="text-3xl font-bold text-white mt-1">
                      {tour.price ? `₹${tour.price.toLocaleString('en-IN')}` : 'Contact us'}
                    </p>
                    {tour.price && <p className="text-text-muted text-xs mt-1">per person</p>}
                  </div>

                  <div className="space-y-3 mb-6">
                    {tour.duration && tour.duration !== 'TBD' && (
                      <div className="flex justify-between text-sm">
                        <span className="text-text-secondary">Duration</span>
                        <span className="text-white">{tour.duration}</span>
                      </div>
                    )}
                    <div className="flex justify-between text-sm">
                      <span className="text-text-secondary">Group Size</span>
                      <span className="text-white">{tour.seatsAvailable} seats</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-text-secondary">Type</span>
                      <span className="text-white capitalize">{tour.type}</span>
                    </div>
                  </div>

                  <button
                    onClick={() => setBookingOpen(true)}
                    className="w-full py-3.5 rounded-xl bg-accent-blue text-white font-medium text-sm hover:bg-accent-blue-hover transition-colors"
                    id="tour-detail-book"
                  >
                    Send Inquiry
                  </button>

                  <a
                    href="https://wa.me/919653386936"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full mt-3 py-3 rounded-xl bg-[#25D366]/10 text-[#25D366] border border-[#25D366]/20 font-medium text-sm hover:bg-[#25D366]/20 transition-colors flex items-center justify-center gap-2"
                  >
                    💬 WhatsApp Us
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Fixed Bottom CTA */}
      <div className="fixed bottom-0 left-0 right-0 z-30 lg:hidden p-4 bg-bg-base/90 backdrop-blur-xl border-t border-white/10">
        <button
          onClick={() => setBookingOpen(true)}
          className="w-full py-3.5 rounded-xl bg-accent-blue text-white font-medium text-sm hover:bg-accent-blue-hover transition-colors"
        >
          Book This Tour →
        </button>
      </div>

      <BookingModal
        isOpen={bookingOpen}
        onClose={() => setBookingOpen(false)}
        tourName={tour.name}
      />
    </>
  )
}
