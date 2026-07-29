'use client'

import { motion } from 'framer-motion'
import SectionHeading from '@/components/ui/SectionHeading'
import { Compass, Headset, DollarSign, ShieldCheck } from 'lucide-react'

const features = [
  {
    icon: Compass,
    title: 'Curated Itineraries',
    description: 'Bespoke, hand-crafted itineraries designed to maximize every breathtaking moment of your journey.',
    color: 'text-[#ea580c]',
    bg: 'bg-orange-50',
    border: 'border-orange-200',
  },
  {
    icon: Headset,
    title: '24/7 On-Trip Support',
    description: 'Round-the-clock assistance from experienced local experts and mountain leads throughout your tour.',
    color: 'text-emerald-600',
    bg: 'bg-emerald-50',
    border: 'border-emerald-200',
  },
  {
    icon: DollarSign,
    title: 'Transparent Pricing',
    description: 'Competitive, honest pricing with zero hidden fees — premium luxury experiences at accessible rates.',
    color: 'text-sky-600',
    bg: 'bg-sky-50',
    border: 'border-sky-200',
  },
  {
    icon: ShieldCheck,
    title: '100% Safe & Certified',
    description: 'Fully verified travel arrangements, handpicked boutique hotels, and licensed mountain drivers.',
    color: 'text-rose-600',
    bg: 'bg-rose-50',
    border: 'border-rose-200',
  },
]

export default function WhyChooseUs() {
  return (
    <section className="py-24 relative z-10 bg-slate-50/60" id="why-choose-us">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          badge="The Kudratt Advantage"
          title="Why Travel With Kudratt?"
          subtitle="We don't just book tours — we craft deeply personal, authentic, and unforgettable mountain & sacred experiences."
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, i) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.5, delay: i * 0.1, ease: 'easeOut' }}
              className="p-7 rounded-2xl bg-white border border-slate-200/90 shadow-lg shadow-slate-900/5 hover:border-orange-300 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl flex flex-col group"
            >
              <div className={`w-13 h-13 rounded-2xl ${feature.bg} border ${feature.border} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 shadow-sm`}>
                <feature.icon className={`w-6 h-6 ${feature.color}`} />
              </div>
              <h3 className="text-slate-900 font-bold font-display text-xl mb-2 group-hover:text-[#ea580c] transition-colors">
                {feature.title}
              </h3>
              <p className="text-slate-600 text-sm leading-relaxed font-normal">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
