import Link from 'next/link'
import { Brand } from './Navbar'

export default function Footer() {
  return <footer className="foot"><div className="wrap foot-inner">
    <div><Brand/><p>Independent travel & pilgrimage across India.</p></div>
    <div><h3>Talk to us</h3><a href="tel:+919653386936">+91 96533 86936</a><a href="mailto:kudratttravels@gmail.com">kudratttravels@gmail.com</a><a href="https://wa.me/919653386936">WhatsApp ↗</a></div>
    <div><h3>Explore</h3><Link href="/tours">Trip collection</Link><Link href="/about">About the agency</Link><a href="https://www.instagram.com/kudratt_escapes/">Instagram ↗</a></div>
  </div><div className="wrap foot-base"><span>Kudratt Escapes</span><Link href="/privacy">Privacy</Link><Link href="/terms">Booking terms</Link><a href="/travel/credits.txt">Photo credits</a><Link href="/owner">Owner sign-in</Link></div></footer>
}
