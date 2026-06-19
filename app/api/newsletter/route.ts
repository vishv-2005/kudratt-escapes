import { NextResponse } from 'next/server'

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const { email } = body

    if (!email || !email.includes('@')) {
      return NextResponse.json({ error: 'Valid email is required' }, { status: 400 })
    }

    console.log('📧 Newsletter signup:', { email, timestamp: new Date().toISOString() })

    // Try Supabase if configured
    const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
    const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY

    if (supabaseUrl && supabaseKey) {
      try {
        const { createClient } = await import('@supabase/supabase-js')
        const supabase = createClient(supabaseUrl, supabaseKey)

        // Check for duplicate
        const { data: existing } = await supabase
          .from('newsletter_subscribers')
          .select('email')
          .eq('email', email)
          .single()

        if (existing) {
          return NextResponse.json({ success: true, message: 'Already subscribed' })
        }

        await supabase.from('newsletter_subscribers').insert({
          email,
          subscribed_at: new Date().toISOString(),
        })
      } catch (dbError) {
        console.warn('Supabase insert failed (continuing):', dbError)
      }
    }

    return NextResponse.json({ success: true, message: 'Subscribed successfully' })
  } catch (error) {
    console.error('Newsletter API error:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}
