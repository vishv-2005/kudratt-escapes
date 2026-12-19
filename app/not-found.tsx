import Link from 'next/link'
export default function NotFound() {
  return <section className="wrap section"><p className="eyebrow">404</p><h1>Page unavailable</h1><p className="lead">This page may have moved or is no longer published.</p><Link className="button" href="/tours">Browse current trips</Link></section>
}
