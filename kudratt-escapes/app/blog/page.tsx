import { Metadata } from 'next'
import SectionHeading from '@/components/ui/SectionHeading'
import { PenLine } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Blog — Travel Stories & Tips',
  description: 'Read travel stories, destination guides, and insider tips from the Kudratt Escapes team. Coming soon!',
}

export default function BlogPage() {
  return (
    <div className="pt-24 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          badge="Blog"
          title="Travel Stories & Tips"
          subtitle="Destination guides, travel tips, and behind-the-scenes stories from our journeys."
        />

        {/* Empty State */}
        <div className="max-w-md mx-auto text-center py-20">
          <div className="w-20 h-20 rounded-2xl bg-accent-blue/10 flex items-center justify-center mx-auto mb-6">
            <PenLine className="w-10 h-10 text-accent-blue/50" />
          </div>
          <h3 className="text-xl font-semibold text-white font-display mb-3">
            Stories Coming Soon
          </h3>
          <p className="text-text-secondary leading-relaxed">
            We&apos;re crafting inspiring travel stories and destination guides. Check back soon for articles about our best tours, travel tips, and behind-the-scenes adventures.
          </p>
          <a
            href="https://www.instagram.com/kudratt_escapes/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 mt-6 text-accent-blue text-sm font-medium hover:gap-3 transition-all"
          >
            Follow us on Instagram for updates →
          </a>
        </div>
      </div>
    </div>
  )
}
