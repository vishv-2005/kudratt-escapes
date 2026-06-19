'use client'

import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { Package, Smile, Users, Award } from 'lucide-react'

const stats = [
  { icon: Package, label: 'Packages', target: 42, suffix: '' },
  { icon: Smile, label: 'Happy Journeys', target: 1126, suffix: '+' },
  { icon: Users, label: 'Happy Clients', target: 11000, suffix: '+' },
  { icon: Award, label: 'Awards', target: 21, suffix: '' },
]

function CountUp({ target, suffix }: { target: number; suffix: string }) {
  const [count, setCount] = useState(0)
  const ref = useRef<HTMLSpanElement>(null)
  const hasAnimated = useRef(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimated.current) {
          hasAnimated.current = true
          const duration = 2000
          const steps = 60
          const increment = target / steps
          let current = 0
          const timer = setInterval(() => {
            current += increment
            if (current >= target) {
              setCount(target)
              clearInterval(timer)
            } else {
              setCount(Math.floor(current))
            }
          }, duration / steps)
        }
      },
      { threshold: 0.3 }
    )

    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [target])

  const formatted = target >= 10000 ? `${(count / 1000).toFixed(count >= target ? 0 : 1)}K` : count.toLocaleString()

  return (
    <span ref={ref} className="gradient-text text-4xl md:text-5xl font-bold font-display">
      {formatted}{suffix}
    </span>
  )
}

export default function StatsCounter() {
  return (
    <section className="py-20 relative" id="stats-counter">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              className="text-center"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
            >
              <div className="w-14 h-14 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center mx-auto mb-4">
                <stat.icon className="w-6 h-6 text-accent-blue" />
              </div>
              <CountUp target={stat.target} suffix={stat.suffix} />
              <p className="text-text-secondary text-sm mt-2">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
