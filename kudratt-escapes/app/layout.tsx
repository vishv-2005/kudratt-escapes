import type { Metadata } from 'next'
import './globals.css'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import WhatsAppButton from '@/components/layout/WhatsAppButton'
import CookieConsent from '@/components/layout/CookieConsent'
import AnimatedOrbs from '@/components/ui/AnimatedOrbs'

export const metadata: Metadata = {
  title: {
    default: 'Kudratt Escapes — Best Travel & Pilgrimage Packages in India',
    template: '%s | Kudratt Escapes',
  },
  description:
    'Discover handcrafted travel and pilgrimage tour packages across India — Kashmir, Char Dham, Spiti Valley, Rajasthan & more. Book with Kudratt Escapes for unforgettable journeys.',
  keywords: [
    'travel packages India',
    'pilgrimage tours',
    'Char Dham Yatra',
    'Kashmir tour',
    'Spiti Valley',
    'Kedarnath',
    'Himachal Pradesh tour',
    'Kudratt Escapes',
  ],
  openGraph: {
    title: 'Kudratt Escapes — Best Travel & Pilgrimage Packages in India',
    description:
      'Discover handcrafted travel and pilgrimage tour packages across India. Book with Kudratt Escapes.',
    url: 'https://kudrattescapes.com',
    siteName: 'Kudratt Escapes',
    locale: 'en_IN',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Kudratt Escapes — Travel & Pilgrimage Packages',
    description: 'Handcrafted tour packages across India — Kashmir, Char Dham, Spiti & more.',
  },
  robots: {
    index: true,
    follow: true,
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <head>
        <link rel="icon" href="/favicon.ico" />
        <meta name="theme-color" content="#0a0e1a" />
      </head>
      <body className="min-h-screen bg-bg-base text-text-primary font-body antialiased">
        <AnimatedOrbs />
        <Navbar />
        <main className="relative z-10">{children}</main>
        <Footer />
        <WhatsAppButton />
        <CookieConsent />
      </body>
    </html>
  )
}
