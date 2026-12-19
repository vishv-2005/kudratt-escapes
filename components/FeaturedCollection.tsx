'use client'
import { useState } from 'react'
import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import type {TourPackage} from '@/lib/tourData'
import TripCollection from './TripCollection'

export default function FeaturedCollection({tours}:{tours:TourPackage[]}) {
  const [style,setStyle]=useState('')
  const types=[...new Set(tours.map(t=>t.type))]
  const filtered=tours.filter(t=>!style || t.type===style)
  const seen=new Set<string>()
  const first=filtered.filter(t=>{if(seen.has(t.destination)) return false; seen.add(t.destination); return true})
  const picks=[...first,...filtered.filter(t=>!first.includes(t))]
  return <section className="wrap section" id="featured-tours">
    <div className="section-head"><h2>Featured trips</h2><Link className="text-link" href="/tours">All trips <ArrowUpRight size={15}/></Link></div>
    <div className="style-filters" aria-label="Filter featured trips">{['',...types].map(t=><button key={t} type="button" aria-pressed={style===t} onClick={()=>setStyle(t)}>{t || 'All trips'}</button>)}</div>
    <TripCollection tours={picks.slice(0,6)}/>
  </section>
}
