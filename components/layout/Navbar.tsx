'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X, Compass, Sparkles, Phone } from 'lucide-react'
import GlassButton from '@/components/ui/GlassButton'

const navLinks = [
  { label: 'Home', href: '/' },
  { label: 'Tours', href: '/tours' },
  { label: 'Pilgrimage', href: '/pilgrimage' },
  { label: 'Destinations', href: '/destinations' },
  { label: 'About', href: '/about' },
  { label: 'Blog', href: '/blog' },
  { label: 'Contact', href: '/contact' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const pathname = usePathname()

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
    return () => { document.body.style.overflow = '' }
  }, [mobileOpen])

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? 'bg-white/90 backdrop-blur-xl border-b border-slate-200/80 shadow-md shadow-slate-900/5 py-3'
            : 'bg-gradient-to-b from-white/95 via-white/80 to-transparent backdrop-blur-sm py-4 md:py-5'
        }`}
      >
        <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {/* Logo Mark */}
            <Link href="/" className="flex items-center gap-2.5 group">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#ea580c] via-[#f97316] to-[#059669] p-0.5 shadow-md shadow-orange-500/20 transition-transform group-hover:scale-105">
                <div className="w-full h-full bg-white rounded-[10px] flex items-center justify-center">
                  <Compass className="w-5 h-5 text-[#ea580c] group-hover:rotate-45 transition-transform duration-500" />
                </div>
              </div>
              <div className="flex flex-col">
                <span className="text-xl md:text-2xl font-bold font-display text-slate-900 tracking-tight">
                  Kudratt <span className="gradient-text font-extrabold">Escapes</span>
                </span>
                <span className="text-[10px] tracking-widest text-emerald-700 font-bold uppercase -mt-1">
                  Luxury Travel & Escapes
                </span>
              </div>
            </Link>

            {/* Desktop Nav */}
            <div className="hidden lg:flex items-center gap-1 bg-slate-100/80 p-1.5 rounded-full border border-slate-200 backdrop-blur-md shadow-inner">
              {navLinks.map((link) => {
                const isActive = pathname === link.href || (link.href !== '/' && pathname?.startsWith(link.href))
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={`relative px-4 py-1.5 text-sm font-semibold transition-all duration-300 rounded-full ${
                      isActive
                        ? 'text-white bg-gradient-to-r from-[#ea580c] to-[#f97316] shadow-sm shadow-orange-500/20'
                        : 'text-slate-600 hover:text-slate-900 hover:bg-white/80'
                    }`}
                  >
                    {link.label}
                  </Link>
                )
              })}
            </div>

            {/* Desktop CTA & Phone */}
            <div className="hidden lg:flex items-center gap-4">
              <a
                href="tel:+919653386936"
                className="flex items-center gap-2 text-xs font-bold text-slate-700 hover:text-[#ea580c] transition-colors"
              >
                <Phone className="w-4 h-4 text-[#ea580c]" />
                +91 96533 86936
              </a>
              <GlassButton href="/contact" size="sm" variant="primary">
                <Sparkles className="w-3.5 h-3.5 text-white" />
                Book My Escape
              </GlassButton>
            </div>

            {/* Mobile Hamburger */}
            <button
              className="lg:hidden p-2.5 text-slate-800 rounded-xl bg-white border border-slate-200 hover:bg-slate-50 transition-colors shadow-sm"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
              id="mobile-menu-toggle"
            >
              {mobileOpen ? <X className="w-6 h-6 text-[#ea580c]" /> : <Menu className="w-6 h-6 text-slate-800" />}
            </button>
          </div>
        </nav>
      </header>

      {/* Mobile Menu Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-40 lg:hidden"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileOpen(false)}
            />

            {/* Drawer */}
            <motion.div
              className="fixed top-0 right-0 bottom-0 w-80 max-w-[85vw] z-50 lg:hidden bg-white shadow-2xl border-l border-slate-200"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            >
              <div className="flex flex-col h-full p-6">
                {/* Header */}
                <div className="flex justify-between items-center mb-6 pb-4 border-b border-slate-100">
                  <div className="flex items-center gap-2">
                    <Compass className="w-5 h-5 text-[#ea580c]" />
                    <span className="text-lg font-bold font-display text-slate-900">
                      Kudratt <span className="text-[#ea580c]">Escapes</span>
                    </span>
                  </div>
                  <button
                    onClick={() => setMobileOpen(false)}
                    className="p-2 text-slate-500 rounded-lg hover:bg-slate-100 hover:text-slate-900"
                    aria-label="Close menu"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                {/* Nav Links */}
                <div className="flex flex-col gap-1.5 flex-1 overflow-y-auto">
                  {navLinks.map((link, i) => {
                    const isActive = pathname === link.href || (link.href !== '/' && pathname?.startsWith(link.href))
                    return (
                      <motion.div
                        key={link.href}
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: i * 0.04 }}
                      >
                        <Link
                          href={link.href}
                          className={`block px-4 py-3 text-base rounded-xl font-medium transition-all ${
                            isActive
                              ? 'text-white bg-gradient-to-r from-[#ea580c] to-[#f97316] font-bold shadow-md shadow-orange-500/20'
                              : 'text-slate-700 hover:text-slate-900 hover:bg-slate-100'
                          }`}
                          onClick={() => setMobileOpen(false)}
                        >
                          {link.label}
                        </Link>
                      </motion.div>
                    )
                  })}
                </div>

                {/* Mobile Drawer CTA */}
                <div className="mt-auto pt-6 border-t border-slate-100">
                  <GlassButton href="/contact" size="lg" className="w-full">
                    Book My Escape
                  </GlassButton>
                  <p className="text-slate-500 text-xs text-center mt-4 flex items-center justify-center gap-2 font-medium">
                    <span>📞</span> +91 96533 86936
                  </p>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  )
}
