import Link from 'next/link'
import { Mail, Phone } from 'lucide-react'
import { InstagramIcon, LinkedinIcon } from '@/components/ui/Icons'

const quickLinks = [
  { label: 'Tours', href: '/tours' },
  { label: 'Pilgrimage', href: '/pilgrimage' },
  { label: 'Destinations', href: '/destinations' },
  { label: 'About Us', href: '/about' },
  { label: 'Blog', href: '/blog' },
  { label: 'Contact', href: '/contact' },
]

const socialLinks = [
  { icon: InstagramIcon, href: 'https://www.instagram.com/kudratt_escapes/', label: 'Instagram' },
  { icon: LinkedinIcon, href: 'https://www.linkedin.com/in/kudratt-escapes-tours-4764823a0/', label: 'LinkedIn' },
]

export default function Footer() {
  return (
    <footer className="relative border-t border-white/10 bg-bg-base/80 backdrop-blur-xl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Link href="/" className="inline-block">
              <span className="text-2xl font-bold font-display text-white">
                Kudratt <span className="text-accent-blue">Escapes</span>
              </span>
            </Link>
            <p className="mt-4 text-text-secondary text-sm leading-relaxed">
              Your trusted travel partner for unforgettable journeys across India and beyond. From sacred pilgrimages to thrilling adventures — we craft experiences that last a lifetime.
            </p>
            <div className="flex gap-3 mt-6">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-text-secondary hover:text-white hover:bg-white/10 hover:border-white/20 transition-all duration-300"
                  aria-label={social.label}
                >
                  <social.icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">
              Quick Links
            </h3>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-text-secondary text-sm hover:text-accent-blue transition-colors duration-200"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Popular Packages */}
          <div>
            <h3 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">
              Popular Packages
            </h3>
            <ul className="space-y-3">
              {[
                { label: 'Char Dham Yatra', href: '/tours/char-dham-yatra' },
                { label: 'Spiti Valley Stargazing', href: '/tours/spiti-valley-stargazing' },
                { label: 'Kashmir Getaway', href: '/tours/kashmir-getaway' },
                { label: 'Kedarnath Trek', href: '/tours/kedarnath-tungnath-dham' },
                { label: 'Dwarka Somnath', href: '/tours/dwarka-somnath' },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-text-secondary text-sm hover:text-accent-blue transition-colors duration-200"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">
              Get In Touch
            </h3>
            <div className="space-y-4">
              <a href="tel:+919653386936" className="flex items-center gap-3 text-text-secondary text-sm hover:text-white transition-colors">
                <Phone className="w-4 h-4 text-accent-teal shrink-0" />
                +91 96533 86936
              </a>
              <a href="tel:+919816384897" className="flex items-center gap-3 text-text-secondary text-sm hover:text-white transition-colors">
                <Phone className="w-4 h-4 text-accent-teal shrink-0" />
                +91 98163 84897
              </a>
              <a href="mailto:kudratttravels@gmail.com" className="flex items-center gap-3 text-text-secondary text-sm hover:text-white transition-colors">
                <Mail className="w-4 h-4 text-accent-blue shrink-0" />
                kudratttravels@gmail.com
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-white/10 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-text-muted text-sm">
            © 2026 Kudratt Escapes. All rights reserved.
          </p>
          <div className="flex gap-6">
            <Link href="/privacy" className="text-text-muted text-sm hover:text-white transition-colors">
              Privacy Policy
            </Link>
            <Link href="/terms" className="text-text-muted text-sm hover:text-white transition-colors">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
