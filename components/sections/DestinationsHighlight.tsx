'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import SectionHeading from '@/components/ui/SectionHeading'
import { useDestinations } from '@/components/TourCatalog'

export default function DestinationsHighlight() {
  const destinations = useDestinations()
  const featured = destinations.slice(0, 6)

  return (
    <section className="py-24 relative z-10 bg-white" id="destinations-highlight">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          badge="Breathtaking Regions"
          title="Where Will You Escape Next?"
          subtitle="Discover handpicked regions across the majestic Himalayas, sacred river valleys, and starlit mountain valleys."
        />

        {/* Bento Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-5">
          {featured.map((dest, i) => (
            <motion.div
              key={dest.slug}
              initial={false}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
            >
              <Link
                href={`/tours?destination=${dest.slug}`}
                className={`group relative block overflow-hidden rounded-3xl ${
                  i === 0 ? 'md:row-span-2 md:h-full min-h-[320px]' : 'h-[230px] md:h-[250px]'
                }`}
              >
                <div
                  className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
                  style={{ backgroundImage: `url(${dest.image})` }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/20 to-transparent" />
                <div className="absolute inset-0 border border-slate-200/20 rounded-3xl group-hover:border-orange-400/60 transition-colors duration-300" />

                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <h3 className="text-white text-2xl font-bold font-display group-hover:text-orange-400 transition-colors">
                    {dest.name}
                  </h3>
                  {dest.count > 0 && (
                    <p className="text-white/90 text-xs font-bold mt-1.5 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/20 backdrop-blur-md border border-white/20">
                      {dest.count} package{dest.count > 1 ? 's' : ''} available
                    </p>
                  )}
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
