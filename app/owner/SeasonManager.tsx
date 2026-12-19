'use client'
import {useState} from 'react'
const labels=['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec']
export default function SeasonManager({password,trip,onSaved,onCancel}:{password:string;trip:{slug:string;name:string;months:number[]};onSaved:()=>void;onCancel:()=>void}){
  const [months,setMonths]=useState(trip.months)
  const [message,setMessage]=useState('')
  const [busy,setBusy]=useState(false)
  async function save(){
    setBusy(true);setMessage('')
    try{
      const res=await fetch('/api/owner/visibility',{method:'PUT',headers:{'x-owner-password':password,'Content-Type':'application/json'},body:JSON.stringify({slug:trip.slug,months})})
      if(!res.ok)throw Error((await res.json()).error || 'Could not save availability.')
      onSaved()
    }catch(e){setMessage(e instanceof Error?e.message:'Please try again.')}
    finally{setBusy(false)}
  }
  return <section className="panel inquiry"><div className="section-head"><h2>Seasonal availability</h2><button onClick={onCancel}>Back to trips</button></div><h3>{trip.name}</h3>
    <p>Select the months visitors can see this trip. The schedule repeats every year in India time.</p>
    <div className="style-filters">{labels.map((label,i)=><button key={label} aria-pressed={months.includes(i+1)} onClick={()=>setMonths(months.includes(i+1)?months.filter(m=>m!==i+1):[...months,i+1])}>{label}</button>)}</div>
    <div className="actions"><button onClick={()=>setMonths(labels.map((_,i)=>i+1))}>Select all months</button><button onClick={()=>setMonths([])}>Pause trip</button></div>
    <p>{months.length?labels.filter((_,i)=>months.includes(i+1)).join(', '):'Hidden all year'}</p>
    <button className="button" disabled={busy} onClick={save}>{busy?'Saving…':'Save availability'}</button>{message && <p role="alert">{message}</p>}</section>
}
