import { createClient } from '@supabase/supabase-js'
import { z } from 'zod'
import { saveLocally } from '@/lib/local-submissions'

export async function POST(request: Request) {
  const body = await request.json().catch(() => null)
  const result = z.string().trim().toLowerCase().email().max(254).safeParse(body?.email)
  if (!result.success) return Response.json({ error: 'Enter a valid email.' }, { status: 400 })
  const record = { email: result.data, subscribed_at: new Date().toISOString() }
  try {
    if (process.env.NEXT_PUBLIC_SUPABASE_URL && process.env.SUPABASE_SERVICE_ROLE_KEY) {
      const db = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL, process.env.SUPABASE_SERVICE_ROLE_KEY)
      const { error } = await db.from('newsletter_subscribers').insert(record)
      if (!error || error.code === '23505') return Response.json({ success: true })
    } else if (await saveLocally('newsletter', record)) return Response.json({ success: true })
  } catch { /* Report delivery failure. */ }
  return Response.json({ error: 'Subscription unavailable.' }, { status: 503 })
}
