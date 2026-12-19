import Link from 'next/link'
import { ArrowUpRight, MountainSnow } from 'lucide-react'

export function Brand() {
  return <Link className="wordmark" href="/" aria-label="Kudratt Escapes home"><MountainSnow aria-hidden="true" strokeWidth={2.2}/><span>Kudratt<span className="brand-end">Escapes</span></span></Link>
}

export default function Navbar() {
  return <header className="mast"><nav className="wrap mast-inner" aria-label="Main navigation">
    <Brand/>
    <div className="navlinks">{[['Trips','/tours'],['Destinations','/destinations'],['Pilgrimage','/pilgrimage'],['About','/about'],['Journal','/blog']].map(([name,url]) => <Link key={url} href={url}>{name}</Link>)}</div>
    <Link className="button nav-cta" href="/contact">Plan a trip <ArrowUpRight size={16}/></Link>
  </nav></header>
}
