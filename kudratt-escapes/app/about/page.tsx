import { Metadata } from 'next'
import StatsCounter from '@/components/sections/StatsCounter'
import InstagramFeed from '@/components/sections/InstagramFeed'
import GlassCard from '@/components/ui/GlassCard'
import SectionHeading from '@/components/ui/SectionHeading'
import { Quote, Shield, Award, Heart } from 'lucide-react'

export const metadata: Metadata = {
  title: 'About Us',
  description: 'Learn about Kudratt Escapes — your trusted travel partner for unforgettable journeys across India. Our story, mission, and team.',
}

const trustBadges = [
  { icon: Shield, label: 'Verified & Insured' },
  { icon: Award, label: 'Award-Winning Service' },
  { icon: Heart, label: 'Trusted by 11K+ Clients' },
]

export default function AboutPage() {
  return (
    <div className="pt-24 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Hero */}
        <SectionHeading
          badge="About Us"
          title="Who We Are"
          subtitle="Kudratt Escapes is a trusted travel and pilgrimage tour company based in India, dedicated to crafting unforgettable journeys."
        />

        {/* Brand Story */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 mb-20">
          <GlassCard className="p-8" hover={false}>
            <h3 className="text-2xl font-bold text-white font-display mb-4">Our Story</h3>
            <div className="space-y-4 text-text-secondary leading-relaxed">
              <p>
                Founded with a passion for making travel accessible and memorable, Kudratt Escapes has grown from a small team of travel enthusiasts into one of India&apos;s most trusted tour operators.
              </p>
              <p>
                We specialize in curating journeys that go beyond the ordinary — from sacred pilgrimage routes through the Himalayas to thrilling adventure expeditions in Spiti Valley and serene getaways in Kashmir.
              </p>
              <p>
                What sets us apart is our deep understanding of every destination we offer. We don&apos;t just plan trips — we design experiences that touch the soul, create lasting memories, and build connections with the world around you.
              </p>
            </div>
          </GlassCard>

          <GlassCard className="p-8" hover={false}>
            <h3 className="text-2xl font-bold text-white font-display mb-4">Our Team</h3>
            <div className="text-center py-8">
              {/* Placeholder for founder photo */}
              <div className="w-32 h-32 rounded-full bg-white/10 border-2 border-white/20 mx-auto mb-6 flex items-center justify-center">
                <span className="text-text-muted text-sm">Photo coming soon</span>
              </div>
              <h4 className="text-white font-semibold text-lg">Founder & CEO</h4>
              <p className="text-text-secondary text-sm mt-1">Kudratt Escapes</p>
              <p className="text-text-muted text-sm mt-4 max-w-sm mx-auto">
                Founder bio and team information will be updated soon. We are a passionate team dedicated to creating memorable travel experiences.
              </p>
            </div>
          </GlassCard>
        </div>

        {/* Trust Badges */}
        <div className="flex flex-wrap justify-center gap-4 mb-20">
          {trustBadges.map((badge) => (
            <div
              key={badge.label}
              className="flex items-center gap-3 px-6 py-3 rounded-xl bg-white/[0.06] border border-white/10"
            >
              <badge.icon className="w-5 h-5 text-accent-teal" />
              <span className="text-white text-sm font-medium">{badge.label}</span>
            </div>
          ))}
        </div>

        {/* Mission Quote */}
        <GlassCard className="p-10 md:p-14 text-center max-w-3xl mx-auto mb-20" hover={false}>
          <Quote className="w-10 h-10 text-accent-blue/30 mx-auto mb-6" />
          <p className="text-xl md:text-2xl text-white font-display leading-relaxed italic">
            &ldquo;We believe that travel is not just about visiting places — it&apos;s about discovering yourself, connecting with nature, and creating stories that last a lifetime.&rdquo;
          </p>
          <p className="text-accent-blue text-sm font-medium mt-6">— Kudratt Escapes</p>
        </GlassCard>
      </div>

      {/* Stats */}
      <StatsCounter />

      {/* Instagram */}
      <InstagramFeed />
    </div>
  )
}
