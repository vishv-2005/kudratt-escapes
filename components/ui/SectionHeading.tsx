'use client'

import { motion } from 'framer-motion'
import { ReactNode } from 'react'

interface SectionHeadingProps {
  title: string
  subtitle?: string
  badge?: string
  children?: ReactNode
  align?: 'left' | 'center'
}

export default function SectionHeading({ title, subtitle, badge, children, align = 'center' }: SectionHeadingProps) {
  return (
    <motion.div
      className={`max-w-2xl ${align === 'center' ? 'mx-auto text-center' : ''} mb-12`}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
    >
      {badge && (
        <span className="inline-block px-3 py-1 mb-4 text-xs font-medium tracking-widest uppercase rounded-full bg-accent-blue/10 text-accent-blue border border-accent-blue/20">
          {badge}
        </span>
      )}
      <h2 className="text-3xl md:text-4xl font-bold text-white font-display leading-tight">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-4 text-text-secondary text-base md:text-lg leading-relaxed">
          {subtitle}
        </p>
      )}
      {children}
    </motion.div>
  )
}
