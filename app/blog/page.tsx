import Link from 'next/link'

export default function Page() {
  return <section className="wrap hero"><div><p className="eyebrow">Travel journal</p><h1>Stories from the road</h1><p className="lead">Our destination guides are being prepared. Browse the published itineraries for day-by-day routes and trip details.</p><div className="actions"><Link className="button" href="/tours">Browse itineraries</Link><a href="https://www.instagram.com/kudratt_escapes/">Visit Instagram →</a></div></div>
  <figure><img src="/travel/somnath.webp" alt="Somnath temple in Gujarat" width="960" height="640"/><figcaption>Somnath, Gujarat</figcaption></figure></section>
}
