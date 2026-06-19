import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Blog Post',
  description: 'Read travel stories and destination guides from Kudratt Escapes.',
}

export default function BlogPostPage() {
  return (
    <div className="pt-24 pb-20">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center py-20">
        <h1 className="text-3xl font-bold text-white font-display">Coming Soon</h1>
        <p className="text-text-secondary mt-4">
          This blog post is being prepared. Check back soon!
        </p>
        <a
          href="/blog"
          className="inline-block mt-8 text-accent-blue text-sm font-medium hover:underline"
        >
          ← Back to Blog
        </a>
      </div>
    </div>
  )
}
