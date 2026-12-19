import Link from 'next/link'

export default function Page() {
  return <section className="wrap section reading">
    <h1>Privacy information</h1>
    <p className="mt-5 text-text-secondary">For questions about your inquiry or newsletter subscription, contact our team. Our full privacy notice is pending publication.</p>
    <Link href="/contact" className="inline-block mt-6 text-accent-blue underline">Contact Kudratt Escapes</Link>
  </section>
}
