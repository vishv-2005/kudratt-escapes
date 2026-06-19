'use client'

import { motion } from 'framer-motion'
import GlassCard from '@/components/ui/GlassCard'
import SectionHeading from '@/components/ui/SectionHeading'
import { Zap, Plane, DollarSign, Shield } from 'lucide-react'

const features = [
  {
    icon: Zap,
    title: 'Flash & Good Tours',
    description: 'Quick-turnaround, well-organized itineraries that maximize every moment of your journey.',
    color: 'text-accent-teal',
    bg: 'bg-accent-teal/10',
  },
  {
    icon: Plane,
    title: 'Airline Booking',
    description: 'Hassle-free flight bookings included with all packages — we handle everything for you.',
    color: 'text-accent-blue',
    bg: 'bg-accent-blue/10',
  },
  {
    icon: DollarSign,
    title: 'Best Value Pricing',
    description: 'Competitive, transparent pricing with no hidden charges — premium trips at affordable rates.',
    color: 'text-accent-purple',
    bg: 'bg-accent-purple/10',
  },
  {
    icon: Shield,
    title: '100% Secure',
    description: 'Fully insured and verified travel plans with 24/7 on-trip support and safe accommodations.',
    color: 'text-accent-amber',
    bg: 'bg-accent-amber/10',
  },
]

export default function WhyChooseUs() {
  return (
    <section className="py-20 relative" id="why-choose-us">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          badge="Why Us"
          title="Why Kudratt Escapes?"
          subtitle="We're not just another travel agency — we craft experiences that feel personal, premium, and unforgettable."
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, i) => (
            <GlassCard key={feature.title} delay={i * 0.1} className="p-6">
              <div className={`w-12 h-12 rounded-xl ${feature.bg} flex items-center justify-center mb-4`}>
                <feature.icon className={`w-6 h-6 ${feature.color}`} />
              </div>
              <h3 className="text-white font-semibold text-lg mb-2">{feature.title}</h3>
              <p className="text-text-secondary text-sm leading-relaxed">{feature.description}</p>
            </GlassCard>
          ))}
        </div>
      </div>
    </section>
  )
}
