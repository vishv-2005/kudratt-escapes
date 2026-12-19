import Link from 'next/link'

export default function Page() {
  return <section className="wrap hero founder-hero"><div><p className="eyebrow">About Kudratt Escapes</p>
    <h1>Meet the <em>owner.</em></h1>
    <p className="lead">Kudratt Escapes is a Gen Z–run travel agency with a love for India’s mountain roads, temple towns and lakeside stays.</p>
    <p>From Gujarat to the high valleys of Spiti and the lakes of Kashmir, we help you choose a route and work out the details. Have somewhere in mind? Tell us about it.</p>
    <div className="actions"><Link href="/contact" className="button">Talk to the agency ↗</Link><Link href="/tours">Browse trips</Link></div></div>
    <figure><img src="/travel/agency-owner.webp" alt="The owner of Kudratt Escapes standing above a mountain village" width="1122" height="1402" fetchPriority="high"/><figcaption>Owner, Kudratt Escapes</figcaption></figure>
  </section>
}
