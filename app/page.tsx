import Link from 'next/link'
import { ArrowUpRight, MapPin } from 'lucide-react'
import { publishedTours } from '@/lib/publishedTours'
import FeaturedCollection from '@/components/FeaturedCollection'
import NewsletterSignup from '@/components/sections/NewsletterSignup'

export default async function HomePage() {
  const tours = await publishedTours()
  const featured = tours.filter(t => t.isFeatured)
  return <>
    <section className="cover wrap">
      <img className="cover-image" src="/travel/spiti.webp" alt="Spiti River winding between Himalayan peaks" width="960" height="640" fetchPriority="high"/>
      <div className="cover-copy"><h1>Take the<br/><em>scenic route.</em></h1>
        <p>Mountain escapes, lakeside stays and sacred journeys across India. Find your next trip with Kudratt.</p>
        <Link href="/tours" className="button sun">Explore trips <ArrowUpRight size={19}/></Link>
      </div>
      <a className="photo-location" href="/tours?destination=himachal-pradesh"><MapPin size={15}/> Spiti Valley, Himachal Pradesh</a>
    </section>
    <FeaturedCollection tours={featured.length ? featured : tours}/>
    <NewsletterSignup />
  </>
}
