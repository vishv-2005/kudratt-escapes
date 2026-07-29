'use client'

import { motion } from 'framer-motion'
import { ReactNode, ButtonHTMLAttributes } from 'react'

interface GlassButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode
  variant?: 'primary' | 'ghost' | 'outline' | 'navy' | 'emerald'
  size?: 'sm' | 'md' | 'lg'
  href?: string
  className?: string
}

export default function GlassButton({
  children,
  variant = 'primary',
  size = 'md',
  href,
  className = '',
  ...props
}: GlassButtonProps) {
  const baseStyles = 'relative inline-flex items-center justify-center font-bold rounded-xl transition-all duration-300 cursor-pointer overflow-hidden tracking-wide'

  const sizeStyles = {
    sm: 'px-4 py-2 text-xs sm:text-sm gap-1.5',
    md: 'px-6 py-3 text-sm gap-2',
    lg: 'px-8 py-3.5 text-base gap-2.5',
  }

  const variantStyles = {
    primary:
      'bg-gradient-to-r from-[#ea580c] via-[#f97316] to-[#e11d48] text-white hover:brightness-110 shadow-lg shadow-[#ea580c]/25 hover:shadow-xl hover:shadow-[#ea580c]/35 border border-white/20',
    navy:
      'bg-[#0a192f] text-white hover:bg-[#0f291e] shadow-lg shadow-[#0a192f]/20 hover:shadow-xl border border-slate-700/50',
    emerald:
      'bg-emerald-600 text-white hover:bg-emerald-700 shadow-lg shadow-emerald-600/20 border border-emerald-500/30',
    ghost:
      'bg-transparent text-slate-800 border border-slate-200 hover:bg-slate-100 hover:text-slate-900',
    outline:
      'bg-white text-slate-800 border border-slate-200 hover:bg-slate-50 hover:border-slate-300 shadow-sm hover:shadow-md',
  }

  const combinedClassName = `${baseStyles} ${sizeStyles[size]} ${variantStyles[variant]} ${className}`

  const motionProps = {
    whileHover: { scale: 1.025 },
    whileTap: { scale: 0.975 },
    transition: { duration: 0.15 },
  }

  const ShimmerOverlay = () => (
    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/25 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-in-out pointer-events-none" />
  )

  if (href) {
    return (
      <motion.a
        href={href}
        className={`${combinedClassName} group`}
        {...motionProps}
      >
        <ShimmerOverlay />
        <span className="relative z-10 flex items-center gap-2">{children}</span>
      </motion.a>
    )
  }

  return (
    <motion.button
      className={`${combinedClassName} group`}
      {...motionProps}
      {...(props as Record<string, unknown>)}
    >
      <ShimmerOverlay />
      <span className="relative z-10 flex items-center gap-2">{children}</span>
    </motion.button>
  )
}
