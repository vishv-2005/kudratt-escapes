import { NextResponse } from 'next/server'

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const { name, email, phone, tourName, travelDate, groupSize, specialRequests } = body

    // Validate required fields
    if (!name || !email || !phone) {
      return NextResponse.json({ error: 'Name, email, and phone are required' }, { status: 400 })
    }

    // Log the booking inquiry (always works)
    console.log('📩 New Booking Inquiry:', { name, email, phone, tourName, travelDate, groupSize, specialRequests, timestamp: new Date().toISOString() })

    // Try Supabase if configured
    const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
    const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY

    if (supabaseUrl && supabaseKey) {
      try {
        const { createClient } = await import('@supabase/supabase-js')
        const supabase = createClient(supabaseUrl, supabaseKey)

        await supabase.from('bookings').insert({
          name,
          email,
          phone,
          tour_name: tourName || null,
          travel_date: travelDate || null,
          group_size: groupSize || null,
          special_requests: specialRequests || null,
          created_at: new Date().toISOString(),
        })
      } catch (dbError) {
        console.warn('Supabase insert failed (continuing):', dbError)
      }
    }

    // Try Resend email if configured
    const resendKey = process.env.RESEND_API_KEY
    if (resendKey) {
      try {
        const { Resend } = await import('resend')
        const resend = new Resend(resendKey)

        await resend.emails.send({
          from: 'Kudratt Escapes <bookings@kudrattescapes.com>',
          to: 'kudratttravels@gmail.com',
          subject: `New Booking Inquiry: ${tourName || 'General Inquiry'} — ${name}`,
          html: `
            <h2>New Booking Inquiry</h2>
            <table style="border-collapse: collapse; width: 100%;">
              <tr><td style="padding: 8px; border: 1px solid #ddd;"><strong>Name</strong></td><td style="padding: 8px; border: 1px solid #ddd;">${name}</td></tr>
              <tr><td style="padding: 8px; border: 1px solid #ddd;"><strong>Email</strong></td><td style="padding: 8px; border: 1px solid #ddd;">${email}</td></tr>
              <tr><td style="padding: 8px; border: 1px solid #ddd;"><strong>Phone</strong></td><td style="padding: 8px; border: 1px solid #ddd;">${phone}</td></tr>
              <tr><td style="padding: 8px; border: 1px solid #ddd;"><strong>Tour</strong></td><td style="padding: 8px; border: 1px solid #ddd;">${tourName || 'Not specified'}</td></tr>
              <tr><td style="padding: 8px; border: 1px solid #ddd;"><strong>Travel Date</strong></td><td style="padding: 8px; border: 1px solid #ddd;">${travelDate || 'Not specified'}</td></tr>
              <tr><td style="padding: 8px; border: 1px solid #ddd;"><strong>Group Size</strong></td><td style="padding: 8px; border: 1px solid #ddd;">${groupSize || 'Not specified'}</td></tr>
              <tr><td style="padding: 8px; border: 1px solid #ddd;"><strong>Special Requests</strong></td><td style="padding: 8px; border: 1px solid #ddd;">${specialRequests || 'None'}</td></tr>
            </table>
          `,
        })
      } catch (emailError) {
        console.warn('Resend email failed (continuing):', emailError)
      }
    }

    return NextResponse.json({ success: true, message: 'Inquiry received' })
  } catch (error) {
    console.error('Booking API error:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}
