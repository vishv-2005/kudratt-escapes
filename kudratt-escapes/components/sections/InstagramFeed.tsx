'use client'

import { motion } from 'framer-motion'
import SectionHeading from '@/components/ui/SectionHeading'
import { InstagramIcon } from '@/components/ui/Icons'

const posts = [
  { id: 1, image: 'https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?w=400&h=400&fit=crop', caption: 'Kedarnath Temple at sunrise 🙏' },
  { id: 2, image: 'https://images.unsplash.com/photo-1585516482738-c55cf93da393?w=400&h=400&fit=crop', caption: 'Spiti Valley — where the road meets the sky 🏔️' },
  { id: 3, image: 'https://images.unsplash.com/photo-1597074866923-dc0589150458?w=400&h=400&fit=crop', caption: 'Shikara ride on Dal Lake, Kashmir 🛶' },
  { id: 4, image: 'https://images.unsplash.com/photo-1524492412937-b28074a5d7da?w=400&h=400&fit=crop', caption: 'Golden Temple, Amritsar ✨' },
  { id: 5, image: 'https://images.unsplash.com/photo-1599661046289-e31897846e41?w=400&h=400&fit=crop', caption: 'City Palace, Udaipur 🏰' },
  { id: 6, image: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=400&h=400&fit=crop', caption: 'Bali vibes 🌴' },
]

export default function InstagramFeed() {
  return (
    <section className="py-20 relative" id="instagram-feed">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          badge="Instagram"
          title="Follow Our Adventures"
          subtitle="Join us on Instagram for daily travel inspiration, behind-the-scenes stories, and exclusive offers."
        />

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-3">
          {posts.map((post, i) => (
            <motion.a
              key={post.id}
              href="https://www.instagram.com/kudratt_escapes/"
              target="_blank"
              rel="noopener noreferrer"
              className="group relative aspect-square rounded-xl overflow-hidden"
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.05 }}
            >
              <div
                className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-110"
                style={{ backgroundImage: `url(${post.image})` }}
              />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/50 transition-colors duration-300 flex items-center justify-center">
                <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 text-center p-2">
                  <InstagramIcon className="w-6 h-6 text-white mx-auto mb-2" />
                  <p className="text-white text-xs line-clamp-2">{post.caption}</p>
                </div>
              </div>
            </motion.a>
          ))}
        </div>

        <div className="text-center mt-8">
          <a
            href="https://www.instagram.com/kudratt_escapes/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-accent-blue text-sm font-medium hover:gap-3 transition-all"
          >
            <InstagramIcon className="w-4 h-4" />
            Follow @kudratt_escapes →
          </a>
        </div>
      </div>
    </section>
  )
}
