'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import SectionHeading from '@/components/ui/SectionHeading'
import { destinations } from '@/lib/tourData'
import { MapPin } from 'lucide-react'

export default function DestinationsPage() {
  return (
    <div className="pt-24 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          badge="Destinations"
          title="Our Destinations"
          subtitle="From the snow-capped Himalayas to the sun-kissed beaches of Bali — explore where your next adventure awaits."
        />

        {/* Map Placeholder */}
        <motion.div
          className="rounded-2xl border border-white/10 bg-white/[0.06] backdrop-blur-xl overflow-hidden mb-12 h-[400px] flex items-center justify-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="text-center">
            <MapPin className="w-12 h-12 text-accent-blue/30 mx-auto mb-4" />
            <p className="text-text-secondary">
              Interactive map coming soon
            </p>
            <p className="text-text-muted text-sm mt-1">
              Google Maps integration requires API key configuration
            </p>
          </div>
        </motion.div>

        {/* Destination Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {destinations.map((dest, i) => (
            <motion.div
              key={dest.slug}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.05 }}
            >
              <Link
                href={`/tours?destination=${dest.slug}`}
                className="group block rounded-2xl border border-white/10 bg-white/[0.06] backdrop-blur-xl overflow-hidden hover:border-white/20 transition-all duration-300 hover:-translate-y-1"
              >
                <div className="relative h-48 overflow-hidden">
                  <div
                    className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-110"
                    style={{ backgroundImage: `url(${dest.image})` }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0a0e1a] to-transparent" />
                </div>
                <div className="p-5">
                  <h3 className="text-white font-semibold text-lg group-hover:text-accent-blue transition-colors">
                    {dest.name}
                  </h3>
                  <p className="text-text-secondary text-sm mt-1">
                    {dest.count > 0 ? `${dest.count} package${dest.count > 1 ? 's' : ''} available` : 'Coming soon'}
                  </p>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  )
}
