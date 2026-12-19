import Link from 'next/link'

export default function Page() {
  return <section className="wrap section reading">
    <h1>Booking terms</h1>
    <p className="mt-5 text-text-secondary">Sending a trip inquiry requests a quote. Ask the team for written pricing, payment, cancellation and refund terms before making a booking.</p>
    <Link href="/contact" className="inline-block mt-6 text-accent-blue underline">Contact Kudratt Escapes</Link>
  </section>
}
