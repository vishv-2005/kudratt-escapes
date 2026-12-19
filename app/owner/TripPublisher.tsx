'use client'
import { useState, type FormEvent } from 'react'
import type { TourPackage } from '@/lib/tourData'

type Props = {password:string;trip?:TourPackage;onSaved:(slug:string)=>void;onCancel:()=>void}
export default function TripPublisher({password,trip,onSaved,onCancel}:Props){
  const [days,setDays]=useState(trip?.itinerary || [])
  const [busy,setBusy]=useState(false)
  const [error,setError]=useState('')
  async function submit(event:FormEvent<HTMLFormElement>){
    event.preventDefault()
    const data=new FormData(event.currentTarget)
    data.set('days',JSON.stringify(days))
    data.set('itinerary','')
    if(trip) data.set('slug',trip.slug)
    setBusy(true);setError('')
    try{
      const res=await fetch('/api/owner/trips',{method:trip?'PUT':'POST',headers:{'x-owner-password':password},body:data})
      const body=await res.json().catch(()=>({}))
      if(!res.ok) throw Error(body.error || 'Upload failed. Check your connection and file sizes.')
      onSaved(body.slug)
    }catch(e){setError(e instanceof Error?e.message:'Could not save trip.')}
    finally{setBusy(false)}
  }
  return <form className="panel inquiry editor" onSubmit={submit}>
    <div className="section-head"><h2>{trip?'Edit trip':'New trip'}</h2><button type="button" onClick={onCancel} disabled={busy}>Back to trips</button></div>
    <label>Trip name<input name="name" defaultValue={trip?.name} required minLength={2} maxLength={140}/></label>
    <div className="pair"><label>Destination<input name="destination" defaultValue={trip?.destination} required minLength={2} maxLength={100}/></label>
    <label>Travel style<select name="type" defaultValue={trip?.type}>{['adventure','leisure','pilgrimage','cultural'].map(v=><option key={v}>{v}</option>)}</select></label></div>
    <label>Card summary<textarea name="summary" defaultValue={trip?.shortDescription} rows={2} maxLength={1200}/></label>
    <label>Full description<textarea name="description" defaultValue={trip?.fullDescription} rows={4} required minLength={5} maxLength={10000}/></label>
    <div className="pair"><label>Duration<input name="duration" defaultValue={trip?.duration} placeholder="5 days, 4 nights"/></label><label>Price per person (₹)<input type="number" step="0.01" min="0.01" name="price" defaultValue={trip?.price ?? ''} placeholder="On request"/></label>
    <label>Seats available<input type="number" name="seats" min="0" defaultValue={trip?.seatsAvailable ?? ''}/></label><label>Departure date<input type="date" name="departure" defaultValue={trip?.departureDate || ''}/></label></div>
    <fieldset className="inquiry"><legend>Day-by-day itinerary</legend>
      {days.map((day,i)=><div className="day-editor inquiry" key={i}><label>Day {day.day} title<input value={day.title} required onChange={e=>setDays(days.map((d,j)=>j===i?{...d,title:e.target.value}:d))}/></label>
        <label>Day details<textarea value={day.description || ''} onChange={e=>setDays(days.map((d,j)=>j===i?{...d,description:e.target.value}:d))}/></label>
        <button type="button" onClick={()=>setDays(days.filter((_,j)=>j!==i).map((d,j)=>({...d,day:j+1})))}>Remove day</button></div>)}
      <button type="button" className="minor" onClick={()=>setDays([...days,{day:(days.at(-1)?.day || 0)+1,title:'',description:''}])}>+ Add itinerary day</button>
    </fieldset>
    <div className="pair"><label>Inclusions (one per line)<textarea name="inclusions" defaultValue={trip?.inclusions.join('\n')}/></label><label>Exclusions (one per line)<textarea name="exclusions" defaultValue={trip?.exclusions.join('\n')}/></label></div>
    <label>{trip?'Replace trip photos':'Trip photos'}<input type="file" name="photos" multiple accept="image/jpeg,image/png,image/webp"/></label>
    <small>Up to 8 photos. The first is the cover. Each file up to 5 MB, total under 24 MB.</small>
    <label>{trip?.itineraryUrl?'Replace itinerary PDF':'Itinerary PDF'}<input type="file" name="pdf" accept="application/pdf"/></label>
    {trip && <small>Leave uploads empty to keep the current photos and PDF.</small>}
    <label className="inline-check"><input type="checkbox" name="featured" defaultChecked={trip?.isFeatured ?? true}/> Feature on the home page</label>
    <button disabled={busy} className="button">{busy?'Saving…':trip?'Save changes':'Publish trip'}</button>
    {error && <p role="alert">{error}</p>}
  </form>
}
