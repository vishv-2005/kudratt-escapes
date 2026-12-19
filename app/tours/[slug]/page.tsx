import { notFound } from 'next/navigation'
import Link from 'next/link'
import { publishedTours } from '@/lib/publishedTours'

export default async function Page({ params }: { params: Promise<{slug:string}> }) {
  const {slug} = await params
  const trip = (await publishedTours()).find(t=>t.slug===slug)
  if (!trip) notFound()
  return <article className="wrap section">
    <Link href="/tours">← All trips</Link>
    <div className="hero detail"><div><p className="eyebrow">{trip.destination} · {trip.type}</p><h1>{trip.name}</h1><p className="lead">{trip.shortDescription}</p>
    <p><strong>{trip.price == null ? 'Price on request' : 'From ₹'+trip.price.toLocaleString('en-IN')+' per person'}</strong>
    {trip.duration && trip.duration!=='TBD' && ' · '+trip.duration}</p>
    {trip.departureDate && <p>Departure · {trip.departureDate}</p>}{trip.seatsAvailable != null && <p>Available seats · {trip.seatsAvailable}</p>}
    <div className="actions"><Link className="button" href={'/contact?trip='+encodeURIComponent(trip.name)}>Booking inquiry</Link>
    <a href={'https://wa.me/919653386936?text='+encodeURIComponent('I would like to book '+trip.name)}>WhatsApp the agency</a></div></div>
    {trip.heroImage && <figure><img src={trip.heroImage} alt={trip.destination} width="960" height="640" /></figure>}</div>
    <div className="reading"><h2>About this trip</h2><p className="whitespace-pre-line">{trip.fullDescription || trip.shortDescription}</p>
    <h2>Itinerary</h2>{trip.itineraryUrl && <a href={trip.itineraryUrl}>Open itinerary PDF</a>}
    {trip.itinerary.map((day,i)=><details key={i}><summary>Day {day.day} · {day.title}</summary><p>{day.description}</p></details>)}
    {!trip.itinerary.length && !trip.itineraryUrl && <p>Ask the agency for the day-by-day itinerary.</p>}
    {[['Inclusions',trip.inclusions],['Exclusions',trip.exclusions]].map(([title,items])=><section key={String(title)}><h2>{title}</h2>{(items as string[]).length ? <ul>{(items as string[]).map((v,i)=><li key={i}>{v}</li>)}</ul>:<p>Details available on request.</p>}</section>)}</div>
    {!!trip.gallery.length && <section className="section"><h2>Trip gallery</h2><div className="trip-grid">{trip.gallery.map((url,i)=><a key={i} href={url}><img className="gallery-photo" src={url} alt={trip.name+' · photo '+(i+1)} width="640" height="420" /></a>)}</div></section>}
  </article>
}
