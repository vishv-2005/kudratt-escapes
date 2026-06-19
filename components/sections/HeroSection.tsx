'use client'

import { motion } from 'framer-motion'
import GlassButton from '@/components/ui/GlassButton'
import { MapPin, Users, Star } from 'lucide-react'

const stats = [
  { icon: Users, label: 'Happy Travellers', value: '500+' },
  { icon: MapPin, label: 'Destinations', value: '30+' },
  { icon: Star, label: 'Rating', value: '4.9★' },
]

export default function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20" id="hero">
      {/* Content */}
      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center py-20">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
        >
          <span className="inline-block px-4 py-1.5 mb-6 text-xs font-medium tracking-widest uppercase rounded-full bg-accent-blue/10 text-accent-blue border border-accent-blue/20">
            ✦ Your Journey Begins Here
          </span>
        </motion.div>

        <motion.h1
          className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold font-display leading-tight"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1, ease: 'easeOut' }}
        >
          Explore the World
          <br />
          <span className="gradient-text">with Kudratt Escapes</span>
        </motion.h1>

        <motion.p
          className="mt-6 text-lg sm:text-xl text-text-secondary max-w-2xl mx-auto leading-relaxed"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2, ease: 'easeOut' }}
        >
          From sacred pilgrimages in the Himalayas to thrilling adventures in Spiti Valley — discover handcrafted journeys that create memories for a lifetime.
        </motion.p>

        <motion.div
          className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3, ease: 'easeOut' }}
        >
          <GlassButton href="/tours" size="lg">
            Explore Tours →
          </GlassButton>
          <GlassButton href="/about" variant="ghost" size="lg">
            Watch Our Story ▶
          </GlassButton>
        </motion.div>

        {/* Stat Pills */}
        <motion.div
          className="mt-16 flex flex-wrap items-center justify-center gap-4 sm:gap-6"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.5, ease: 'easeOut' }}
        >
          {stats.map((stat, i) => (
            <div
              key={stat.label}
              className="flex items-center gap-2.5 px-5 py-2.5 rounded-full bg-white/[0.06] border border-white/10 backdrop-blur-md"
            >
              <stat.icon className="w-4 h-4 text-accent-teal" />
              <span className="text-white font-semibold text-sm">{stat.value}</span>
              <span className="text-text-muted text-xs hidden sm:inline">{stat.label}</span>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Bottom gradient fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-bg-base to-transparent z-10" />
    </section>
  )
}
