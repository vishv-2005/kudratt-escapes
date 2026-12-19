import Link from 'next/link'
import { ArrowUpRight, MapPin } from 'lucide-react'
import { publishedTours } from '@/lib/publishedTours'
import FeaturedCollection from '@/components/FeaturedCollection'
import NewsletterSignup from '@/components/sections/NewsletterSignup'

import { tripRegions } from '@/lib/tripRegions'
import RegionGrid from '@/components/RegionGrid'
import HowItWorks from '@/components/sections/HowItWorks'

export default async function HomePage() {
  const tours = await publishedTours()
  const featured = tours.filter(t => t.isFeatured)
  const regions = tripRegions(tours)
  const styles = [...new Set(tours.map(t => t.type))].sort()
  return <>
    <section className="cover wrap">
      <img className="cover-image" src="/travel/spiti.webp" alt="Spiti River winding between Himalayan peaks" width="960" height="640" fetchPriority="high"/>
      <div className="cover-copy"><h1>Take the<br/><em>scenic route.</em></h1>
        <p>Mountain escapes, lakeside stays and sacred journeys across India. Find your next trip with Kudratt.</p>
        <Link href="/tours" className="button sun">Explore trips <ArrowUpRight size={19}/></Link>
      </div>
      <a className="photo-location" href="/tours?destination=himachal-pradesh"><MapPin size={15}/> Spiti Valley, Himachal Pradesh</a>
    </section>
    {!!tours.length && <form className="wrap trip-finder" action="/tours" aria-label="Find a trip">
      <h2>Find your trip</h2>
      <label>Destination<select name="destination"><option value="">All destinations</option>
        {regions.map(r => <option key={r.slug} value={r.slug}>{r.name}</option>)}</select></label>
      <label>Travel style<select name="type"><option value="">Any style</option>
        {styles.map(style => <option key={style} value={style}>{style[0].toUpperCase()+style.slice(1)}</option>)}</select></label>
      <button className="button">Search trips <ArrowUpRight size={17}/></button>
    </form>}
    <FeaturedCollection tours={featured.length ? featured : tours}/>
    {!!regions.length && <section className="wrap region-preview">
      <div className="section-head"><h2>Explore by region</h2><Link href="/destinations" className="text-link">All destinations <ArrowUpRight size={15}/></Link></div>
      <RegionGrid regions={[...regions].sort((a,b)=>b.count-a.count).slice(0,3)}/>
    </section>}
    <HowItWorks/>
    <NewsletterSignup />
  </>
}
