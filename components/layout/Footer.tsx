import Link from 'next/link'
import { Mail, Phone, Compass } from 'lucide-react'
import { InstagramIcon, LinkedinIcon } from '@/components/ui/Icons'

const quickLinks = [
  { label: 'Tours & Packages', href: '/tours' },
  { label: 'Sacred Pilgrimage', href: '/pilgrimage' },
  { label: 'Destinations', href: '/destinations' },
  { label: 'About Kudratt', href: '/about' },
  { label: 'Travel Blog', href: '/blog' },
  { label: 'Contact Us', href: '/contact' },
]

const popularPackages = [
  { label: 'Char Dham Yatra 2026', href: '/tours/char-dham-yatra' },
  { label: 'Spiti Valley Stargazing', href: '/tours/spiti-valley-stargazing' },
  { label: 'Kashmir Paradise Getaway', href: '/tours/kashmir-getaway' },
  { label: 'Kedarnath & Tungnath Trek', href: '/tours/kedarnath-tungnath-dham' },
  { label: 'Dwarka & Somnath Circuit', href: '/tours/dwarka-somnath' },
]

const socialLinks = [
  { icon: InstagramIcon, href: 'https://www.instagram.com/kudratt_escapes/', label: 'Instagram' },
  { icon: LinkedinIcon, href: 'https://www.linkedin.com/in/kudratt-escapes-tours-4764823a0/', label: 'LinkedIn' },
]

export default function Footer() {
  return (
    <footer className="relative border-t border-slate-800 bg-[#0a192f] text-slate-300 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand Column */}
          <div className="lg:col-span-1">
            <Link href="/" className="flex items-center gap-2.5 group inline-block">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#ea580c] via-[#f97316] to-[#059669] p-0.5 shadow-md">
                <div className="w-full h-full bg-[#0a192f] rounded-[10px] flex items-center justify-center">
                  <Compass className="w-5 h-5 text-orange-400" />
                </div>
              </div>
              <span className="text-2xl font-bold font-display text-white">
                Kudratt <span className="gradient-text font-extrabold">Escapes</span>
              </span>
            </Link>

            <p className="mt-4 text-slate-400 text-sm leading-relaxed font-normal">
              Your premier luxury travel partner for unforgettable mountain adventures and sacred pilgrimages across India and beyond.
            </p>

            <div className="flex gap-3 mt-6">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-xl bg-slate-800/80 border border-slate-700/80 flex items-center justify-center text-slate-300 hover:text-white hover:bg-orange-600 hover:border-orange-500 transition-all duration-300 shadow-sm"
                  aria-label={social.label}
                >
                  <social.icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-xs font-extrabold text-orange-400 uppercase tracking-widest mb-4">
              Quick Navigation
            </h3>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-slate-400 text-sm hover:text-white transition-colors duration-200 flex items-center gap-1.5 font-medium"
                  >
                    <span className="text-orange-500 text-xs">›</span>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Popular Packages */}
          <div>
            <h3 className="text-xs font-extrabold text-emerald-400 uppercase tracking-widest mb-4">
              Featured Escapes
            </h3>
            <ul className="space-y-3">
              {popularPackages.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-slate-400 text-sm hover:text-white transition-colors duration-200 flex items-center gap-1.5 font-medium"
                  >
                    <span className="text-emerald-500 text-xs">›</span>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Details */}
          <div>
            <h3 className="text-xs font-extrabold text-sky-400 uppercase tracking-widest mb-4">
              Contact & Bookings
            </h3>
            <div className="space-y-3">
              <a href="tel:+919653386936" className="flex items-center gap-3 p-3 rounded-xl bg-slate-800/60 border border-slate-700/60 text-slate-200 text-sm hover:text-white hover:border-orange-500 transition-colors font-medium">
                <Phone className="w-4 h-4 text-emerald-400 shrink-0" />
                +91 96533 86936
              </a>
              <a href="tel:+919816384897" className="flex items-center gap-3 p-3 rounded-xl bg-slate-800/60 border border-slate-700/60 text-slate-200 text-sm hover:text-white hover:border-orange-500 transition-colors font-medium">
                <Phone className="w-4 h-4 text-emerald-400 shrink-0" />
                +91 98163 84897
              </a>
              <a href="mailto:kudratttravels@gmail.com" className="flex items-center gap-3 p-3 rounded-xl bg-slate-800/60 border border-slate-700/60 text-slate-200 text-sm hover:text-white hover:border-orange-500 transition-colors font-medium">
                <Mail className="w-4 h-4 text-orange-400 shrink-0" />
                kudratttravels@gmail.com
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-14 pt-8 border-t border-slate-800 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-slate-400">
          <p>© 2026 Kudratt Escapes. Built for Exceptional Travel Experiences.</p>
          <div className="flex gap-6">
            <Link href="/privacy" className="hover:text-white transition-colors">
              Privacy Policy
            </Link>
            <Link href="/terms" className="hover:text-white transition-colors">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
