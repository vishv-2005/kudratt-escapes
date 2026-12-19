'use client'
import { useState, type FormEvent } from 'react'
import { sendInquiry } from '@/lib/sendInquiry'

export default function InquiryForm({trip}: {trip:string}) {
  const [status,setStatus] = useState<'ready'|'sending'|'sent'>('ready')
  const [error,setError] = useState('')
  async function submit(event:FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    setStatus('sending')
    setError('')
    try {
      await sendInquiry(Object.fromEntries([...data].map(([key,value])=>[key,String(value)])))
      setStatus('sent')
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : 'Please try again or call the agency.')
      setStatus('ready')
    }
  }
  if(status==='sent') return <div className="panel" role="status"><h2>Inquiry received</h2><p>The agency will follow up using your contact details.</p><button className="button" onClick={()=>setStatus('ready')}>Send another inquiry</button></div>
  return <form className="panel inquiry" onSubmit={submit}><h2>Booking inquiry</h2>
    <label>Your name<input name="name" required minLength={2} autoComplete="name" /></label>
    <label>Email<input name="email" type="email" required autoComplete="email" /></label>
    <label>Phone number<input name="phone" type="tel" minLength={10} required autoComplete="tel" /></label>
    <label>Trip or destination<input name="tourName" defaultValue={trip} /></label>
    <div className="pair"><label>Travel date<input type="date" name="travelDate" /></label><label>Group size<input name="groupSize" min="1" type="number" /></label></div>
    <label>Message<textarea name="specialRequests" rows={4} /></label>
    {error && <p role="alert">{error}</p>}<button className="button" disabled={status==='sending'}>{status==='sending'?'Sending…':'Send inquiry'}</button>
  </form>
}
