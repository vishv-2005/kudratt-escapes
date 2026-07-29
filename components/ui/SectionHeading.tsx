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
      className={`max-w-3xl ${align === 'center' ? 'mx-auto text-center' : ''} mb-14`}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
    >
      {badge && (
        <span className="inline-flex items-center gap-1.5 px-4 py-1 mb-4 text-xs font-extrabold tracking-widest uppercase rounded-full bg-orange-100 text-[#ea580c] border border-orange-200 shadow-2xs">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-600" />
          {badge}
        </span>
      )}
      <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-slate-900 font-display leading-tight tracking-tight">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-4 text-slate-600 text-base sm:text-lg leading-relaxed font-normal">
          {subtitle}
        </p>
      )}
      {children}
    </motion.div>
  )
}
