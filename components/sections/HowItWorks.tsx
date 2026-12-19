'use client'

import { motion } from 'framer-motion'
import GlassCard from '@/components/ui/GlassCard'
import SectionHeading from '@/components/ui/SectionHeading'
import { Search, CalendarCheck, Plane } from 'lucide-react'

const steps = [
  {
    icon: Search,
    title: 'Find Your Trip',
    description: 'Browse our curated packages or tell us your dream destination — we\'ll find the perfect match.',
    color: 'text-accent-blue',
    bg: 'bg-accent-blue/10',
  },
  {
    icon: CalendarCheck,
    title: 'Confirm Booking',
    description: 'Pick your dates, group size, and preferences. We handle all the logistics and arrangements.',
    color: 'text-accent-teal',
    bg: 'bg-accent-teal/10',
  },
  {
    icon: Plane,
    title: 'Travel & Explore',
    description: 'Pack your bags and go! With 24/7 on-trip support, all you need to do is enjoy the journey.',
    color: 'text-accent-purple',
    bg: 'bg-accent-purple/10',
  },
]

export default function HowItWorks() {
  return (
    <section className="py-20 relative" id="how-it-works">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          badge="How It Works"
          title="Three Steps to Your Dream Trip"
          subtitle="Planning your next adventure has never been easier."
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {steps.map((step, i) => (
            <GlassCard key={step.title} delay={i * 0.15} className="p-8 text-center">
              {/* Step number */}
              <div className="w-8 h-8 rounded-full bg-accent-blue/20 text-accent-blue text-sm font-bold flex items-center justify-center mx-auto mb-4">
                {i + 1}
              </div>

              <div className={`w-16 h-16 rounded-2xl ${step.bg} flex items-center justify-center mx-auto mb-5`}>
                <step.icon className={`w-8 h-8 ${step.color}`} />
              </div>

              <h3 className="text-slate-900 font-semibold text-xl mb-3">{step.title}</h3>
              <p className="text-text-secondary text-sm leading-relaxed">{step.description}</p>

              {/* Connector arrow (only between steps, desktop) */}
              {i < steps.length - 1 && (
                <div className="hidden md:block absolute top-1/2 -right-3 transform -translate-y-1/2 text-white/10">
                  →
                </div>
              )}
            </GlassCard>
          ))}
        </div>
      </div>
    </section>
  )
}
