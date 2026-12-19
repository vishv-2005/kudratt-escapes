import { z } from 'zod'
import { Resend } from 'resend'
import { createClient } from '@supabase/supabase-js'
import { saveLocally } from '@/lib/local-submissions'

const optional = z.string().trim().max(5000).optional()
const inquiry = z.object({
  name: z.string().trim().min(2).max(150), phone: z.string().trim().min(10).max(40),
  email: z.string().trim().email().max(254), tourName: optional, travelDate: optional,
  groupSize: optional, specialRequests: optional,
})
const fail = (error: string, status: number) => Response.json({ error }, { status })

export async function POST(request: Request) {
  if (!request.headers.get('content-type')?.includes('application/json')) return fail('Send a booking inquiry as JSON.', 415)
  const result = inquiry.safeParse(await request.json().catch(() => null))
  if (!result.success) return fail('Check your contact details and shorten long entries.', 400)
  const data = result.data
  let delivered = false
  try {
    if (process.env.RESEND_API_KEY) {
      const response = await new Resend(process.env.RESEND_API_KEY).emails.send({
        from: process.env.INQUIRY_FROM || 'bookings@kudrattescapes.com',
        to: process.env.INQUIRY_TO || 'kudratttravels@gmail.com', replyTo: data.email,
        subject: 'Trip inquiry — ' + data.name,
        text: Object.entries(data).map(([key, value]) => key + ': ' + value).join('\n'),
      })
      delivered = !response.error
    }
    if (process.env.NEXT_PUBLIC_SUPABASE_URL && process.env.SUPABASE_SERVICE_ROLE_KEY) {
      const db = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL, process.env.SUPABASE_SERVICE_ROLE_KEY)
      const { error } = await db.from('bookings').insert({ name: data.name, email: data.email, phone: data.phone,
        tour_name: data.tourName || null, travel_date: data.travelDate || null, group_size: data.groupSize || null,
        special_requests: data.specialRequests || null, created_at: new Date().toISOString() })
      delivered ||= !error
    }
    if (!delivered) delivered = await saveLocally('inquiries', { ...data, received: new Date().toISOString() })
  } catch { /* Return the confirmed delivery state below. */ }
  return delivered ? Response.json({ success: true }) : fail('Inquiry delivery is unavailable. Please contact us directly.', 503)
}
