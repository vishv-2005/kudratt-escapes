'use client'
import { useState, type FormEvent } from 'react'
import { ArrowUpRight, CalendarDays, LockKeyhole, Pencil, Plus, Search } from 'lucide-react'
import type { TourPackage } from '@/lib/tourData'
import SeasonManager from './SeasonManager'
import TripPublisher from './TripPublisher'

type Entry = TourPackage & {months:number[]}
type View = 'catalog'|'create'|'edit'|'season'

export default function Workspace(){
  const [password,setPassword]=useState('')
  const [entries,setEntries]=useState<Entry[] | null>(null)
  const [view,setView]=useState<View>('catalog')
  const [selected,setSelected]=useState('')
  const [search,setSearch]=useState('')
  const [notice,setNotice]=useState('')
  const [error,setError]=useState('')
  const [busy,setBusy]=useState(false)
  const current=entries?.find(t=>t.slug===selected)
  async function load(){
    setBusy(true);setError('')
    try{
      const res=await fetch('/api/owner/trips',{headers:{'x-owner-password':password},cache:'no-store'})
      const body=await res.json()
      if(!res.ok)throw Error(body.error || 'Could not load trips.')
      setEntries(body)
    }catch(e){setError(e instanceof Error?e.message:'Could not load trips.')}
    finally{setBusy(false)}
  }
  function login(event:FormEvent){event.preventDefault();void load()}
  function open(next:View,slug=''){setSelected(slug);setView(next);setNotice('');setError('')}
  function saved(message:string){open('catalog');setNotice(message);void load()}
  function logout(){setEntries(null);setPassword('');setSearch('');open('catalog')}
  if(!entries) return <section className="wrap workspace-login"><div className="login-landscape"><div><p>Kudratt Escapes</p><h1>Owner workspace</h1></div></div>
    <form className="inquiry login-form" onSubmit={login}><LockKeyhole size={25}/><h2>Welcome back.</h2><p>Sign in to edit your trips, publish new itineraries and set the travel season.</p>
      <label>Owner password<input type="password" autoComplete="current-password" value={password} required onChange={e=>setPassword(e.target.value)}/></label>
      <button className="button" disabled={busy}>{busy?'Opening workspace…':'Open workspace'} <ArrowUpRight size={16}/></button>
      {error && <p role="alert">{error}</p>}</form></section>
  const visible=entries.filter(t=>(t.name+' '+t.destination).toLowerCase().includes(search.toLowerCase()))
  return <section className="wrap section workspace" id="availability">
    <header className="workspace-head"><div><p className="eyebrow">Owner workspace</p><h1>Trip library</h1></div>
      <div className="actions"><button className="minor" onClick={logout}>Sign out</button><button className="button sun" onClick={()=>open('create')}><Plus size={17}/> New trip</button></div></header>
    {notice && <p role="status" className="workspace-notice">{notice}</p>}
    {error && <p role="alert">{error} <button onClick={load}>Retry</button></p>}
    {view==='catalog' && <div className="workspace-library"><div className="library-toolbar"><h2>All trips <small>{entries.length}</small></h2>
      <label className="library-search"><Search size={16}/><input aria-label="Search trips" type="search" value={search} placeholder="Search trips or destinations" onChange={e=>setSearch(e.target.value)}/></label></div>
      {visible.map(trip=><article key={trip.slug} className="library-row">
        {trip.heroImage?<img src={trip.heroImage} alt="" width="96" height="68"/>:<div className="library-placeholder"/>}
        <div><p className="eyebrow">{trip.destination} · {trip.type}</p><h3>{trip.name}</h3><small>{trip.months.length===12?'Year-round':trip.months.length===0?'Paused':'Seasonal'}</small></div>
        <div className="library-tools"><button className="minor" onClick={()=>open('edit',trip.slug)}><Pencil size={15}/> Edit trip</button>
        <button className="minor" onClick={()=>open('season',trip.slug)}><CalendarDays size={15}/> Season</button></div>
      </article>)}{!visible.length && <p className="panel">{entries.length?'No matching trips.':'Your first trip will appear here.'}</p>}</div>}
    {(view==='edit'||view==='create') && <TripPublisher key={selected||'create'} trip={view==='edit'?current:undefined} password={password} onCancel={()=>open('catalog')} onSaved={()=>saved(view==='edit'?'Trip changes saved.':'Trip published.')}/>}
    {view==='season' && current && <SeasonManager password={password} trip={current} onSaved={()=>saved('Season saved.')} onCancel={()=>open('catalog')}/>}
  </section>
}
