'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Star, ChevronLeft, ChevronRight, Quote } from 'lucide-react'
import SectionHeading from '@/components/ui/SectionHeading'

const testimonials = [
  {
    name: 'Traveller Review',
    rating: 5,
    tour: 'Kedarnath Trek',
    text: 'An incredible spiritual journey! The team at Kudratt Escapes made every detail seamless — from accommodations to trek guides. Highly recommended for anyone seeking a meaningful pilgrimage experience.',
    placeholder: true,
  },
  {
    name: 'Traveller Review',
    rating: 5,
    tour: 'Spiti Valley Stargazing',
    text: 'The stargazing expedition was beyond anything I imagined. Seeing the Milky Way from Chandratal Lake is a memory I\'ll cherish forever. The guides were knowledgeable and the camping was top-notch.',
    placeholder: true,
  },
  {
    name: 'Traveller Review',
    rating: 4.5,
    tour: 'Kashmir Getaway',
    text: 'Kashmir truly is paradise on earth, and Kudratt Escapes showed us the very best of it. The houseboat stay on Dal Lake was magical, and the Gulmarg Gondola ride was breathtaking.',
    placeholder: true,
  },
  {
    name: 'Traveller Review',
    rating: 5,
    tour: 'Manali – Kullu – Kasol',
    text: 'Perfect trip for our friend group! River rafting in Kullu, café-hopping in Kasol, and the bonfire nights made this the best vacation we\'ve ever had. Great value for money too.',
    placeholder: true,
  },
]

export default function Testimonials() {
  const [current, setCurrent] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % testimonials.length)
    }, 5000)
    return () => clearInterval(timer)
  }, [])

  const prev = () => setCurrent((c) => (c - 1 + testimonials.length) % testimonials.length)
  const next = () => setCurrent((c) => (c + 1) % testimonials.length)

  return (
    <section className="py-20 relative" id="testimonials">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          badge="Testimonials"
          title="What Our Travellers Say"
          subtitle="Real experiences from real travellers who chose Kudratt Escapes for their journeys."
        />

        <div className="max-w-3xl mx-auto relative">
          <div className="relative rounded-2xl border border-white/10 bg-white/[0.06] backdrop-blur-xl overflow-hidden min-h-[280px]">
            <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent" />

            <AnimatePresence mode="wait">
              <motion.div
                key={current}
                className="p-8 md:p-12"
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -50 }}
                transition={{ duration: 0.4 }}
              >
                <Quote className="w-10 h-10 text-accent-blue/30 mb-4" />

                <p className="text-text-secondary text-lg leading-relaxed mb-6">
                  &ldquo;{testimonials[current].text}&rdquo;
                </p>

                <div className="flex items-center justify-between flex-wrap gap-4">
                  <div>
                    <h4 className="text-white font-semibold">
                      {testimonials[current].name}
                      {testimonials[current].placeholder && (
                        <span className="text-text-muted text-xs font-normal ml-2">(Sample review)</span>
                      )}
                    </h4>
                    <p className="text-accent-teal text-sm mt-0.5">
                      {testimonials[current].tour}
                    </p>
                  </div>
                  <div className="flex gap-0.5">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star
                        key={i}
                        className={`w-4 h-4 ${
                          i < Math.floor(testimonials[current].rating)
                            ? 'text-accent-amber fill-accent-amber'
                            : i < testimonials[current].rating
                            ? 'text-accent-amber fill-accent-amber/50'
                            : 'text-white/20'
                        }`}
                      />
                    ))}
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Navigation */}
          <div className="flex items-center justify-center gap-4 mt-6">
            <button
              onClick={prev}
              className="p-2 rounded-xl bg-white/5 border border-white/10 text-text-secondary hover:text-white hover:bg-white/10 transition-colors"
              aria-label="Previous testimonial"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <div className="flex gap-2">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrent(i)}
                  className={`w-2 h-2 rounded-full transition-all duration-300 ${
                    i === current ? 'bg-accent-blue w-6' : 'bg-white/20 hover:bg-white/40'
                  }`}
                  aria-label={`Go to testimonial ${i + 1}`}
                />
              ))}
            </div>
            <button
              onClick={next}
              className="p-2 rounded-xl bg-white/5 border border-white/10 text-text-secondary hover:text-white hover:bg-white/10 transition-colors"
              aria-label="Next testimonial"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
