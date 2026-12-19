import Link from 'next/link'
import { Map, MessagesSquare, CalendarCheck } from 'lucide-react'

export default function HowItWorks() {
  return <section className="booking-guide"><div className="wrap section">
    <div className="section-head"><h2>How booking works</h2><Link href="/contact" className="text-link">Ask the agency ↗</Link></div>
    <ol>
      <li><Map aria-hidden="true"/><h3>Choose a route</h3><p>Open a trip to check the daily itinerary, inclusions and price.</p></li>
      <li><MessagesSquare aria-hidden="true"/><h3>Share your dates</h3><p>Use the trip’s booking inquiry or WhatsApp link to tell us when you’d like to go and how many are travelling.</p></li>
      <li><CalendarCheck aria-hidden="true"/><h3>Confirm with the team</h3><p>The agency checks availability and shares the final quote and booking terms with you.</p></li>
    </ol>
  </div></section>
}
