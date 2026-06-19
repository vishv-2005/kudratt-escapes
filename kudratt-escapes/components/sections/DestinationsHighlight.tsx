'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import SectionHeading from '@/components/ui/SectionHeading'
import { destinations } from '@/lib/tourData'

export default function DestinationsHighlight() {
  const featured = destinations.slice(0, 6)

  return (
    <section className="py-20 relative" id="destinations-highlight">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          badge="Destinations"
          title="Where Will You Go Next?"
          subtitle="Explore our most popular destinations across India and beyond."
        />

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {featured.map((dest, i) => (
            <motion.div
              key={dest.slug}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
            >
              <Link
                href={`/tours?destination=${dest.slug}`}
                className={`group relative block overflow-hidden rounded-2xl ${
                  i === 0 ? 'md:row-span-2 md:h-full min-h-[280px]' : 'h-[200px] md:h-[220px]'
                }`}
              >
                <div
                  className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
                  style={{ backgroundImage: `url(${dest.image})` }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
                <div className="absolute inset-0 border border-white/10 rounded-2xl group-hover:border-white/20 transition-colors" />

                <div className="absolute bottom-0 left-0 right-0 p-4 sm:p-5">
                  <h3 className="text-white text-lg font-semibold group-hover:text-accent-blue transition-colors">
                    {dest.name}
                  </h3>
                  {dest.count > 0 && (
                    <p className="text-text-secondary text-sm mt-1">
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
