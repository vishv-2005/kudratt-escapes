'use client'

import { useState } from 'react'

export default function NewsletterSignup() {
  const [email, setEmail] = useState('')
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!email) return

    setStatus('loading')
    try {
      const res = await fetch('/api/newsletter', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      })
      if (res.ok) {
        setStatus('success')
        setEmail('')
      } else {
        setStatus('error')
      }
    } catch {
      setStatus('error')
    }
  }

  return <section className="wrap section"><div className="newsletter panel"><div><h2>Trip updates</h2><p>Get new packages and departures by email.</p></div>
    {status === 'success' ? <p role="status">You’re subscribed.</p> :
      <form onSubmit={handleSubmit}><label>Email address<input type="email" required value={email} autoComplete="email" onChange={e=>setEmail(e.target.value)} /></label>
      <button className="button" disabled={status==='loading'}>{status==='loading'?'Subscribing…':'Subscribe'}</button>
      {status==='error' && <p role="alert">Subscription unavailable. Please try again later.</p>}</form>}
    </div></section>
}
