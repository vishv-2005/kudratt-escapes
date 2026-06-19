'use client'

import { motion } from 'framer-motion'
import { ReactNode, ButtonHTMLAttributes } from 'react'

interface GlassButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode
  variant?: 'primary' | 'ghost' | 'outline'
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
  const baseStyles = 'relative inline-flex items-center justify-center font-medium rounded-xl transition-all duration-300 cursor-pointer overflow-hidden'

  const sizeStyles = {
    sm: 'px-4 py-2 text-sm gap-1.5',
    md: 'px-6 py-3 text-sm gap-2',
    lg: 'px-8 py-4 text-base gap-2.5',
  }

  const variantStyles = {
    primary:
      'bg-accent-blue text-white hover:bg-accent-blue-hover shadow-lg shadow-accent-blue/25 hover:shadow-accent-blue/40',
    ghost:
      'bg-transparent text-white border border-white/20 hover:bg-white/10 hover:border-white/30',
    outline:
      'bg-white/5 text-white border border-white/15 hover:bg-white/10 hover:border-white/25 backdrop-blur-sm',
  }

  const combinedClassName = `${baseStyles} ${sizeStyles[size]} ${variantStyles[variant]} ${className}`

  const motionProps = {
    whileHover: { scale: 1.02 },
    whileTap: { scale: 0.98 },
    transition: { duration: 0.15 },
  }

  if (href) {
    return (
      <motion.a
        href={href}
        className={combinedClassName}
        {...motionProps}
      >
        {variant === 'primary' && (
          <div className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/10 to-white/0 translate-x-[-100%] hover:translate-x-[100%] transition-transform duration-700" />
        )}
        {children}
      </motion.a>
    )
  }

  return (
    <motion.button
      className={combinedClassName}
      {...motionProps}
      {...(props as Record<string, unknown>)}
    >
      {variant === 'primary' && (
        <div className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/10 to-white/0 translate-x-[-100%] hover:translate-x-[100%] transition-transform duration-700" />
      )}
      {children}
    </motion.button>
  )
}
