'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { Phone, Mail, MapPin, MessageCircle, Send, CheckCircle } from 'lucide-react'
import { InstagramIcon, LinkedinIcon } from '@/components/ui/Icons'
import SectionHeading from '@/components/ui/SectionHeading'
import GlassCard from '@/components/ui/GlassCard'
import { destinations } from '@/lib/tourData'

const contactSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Please enter a valid email'),
  phone: z.string().min(10, 'Please enter a valid phone number'),
  destination: z.string().optional(),
  travelDates: z.string().optional(),
  groupSize: z.string().optional(),
  message: z.string().min(10, 'Please provide more details'),
})

type ContactFormData = z.infer<typeof contactSchema>

const contactInfo = [
  { icon: Phone, label: 'Phone', value: '+91 96533 86936', href: 'tel:+919653386936' },
  { icon: Phone, label: 'Phone 2', value: '+91 98163 84897', href: 'tel:+919816384897' },
  { icon: Mail, label: 'Email', value: 'kudratttravels@gmail.com', href: 'mailto:kudratttravels@gmail.com' },
  { icon: InstagramIcon, label: 'Instagram', value: '@kudratt_escapes', href: 'https://www.instagram.com/kudratt_escapes/' },
  { icon: LinkedinIcon, label: 'LinkedIn', value: 'Kudratt Escapes', href: 'https://www.linkedin.com/in/kudratt-escapes-tours-4764823a0/' },
]

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false)
  const [submitting, setSubmitting] = useState(false)

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
  })

  const onSubmit = async (data: ContactFormData) => {
    setSubmitting(true)
    try {
      await fetch('/api/booking', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: data.name,
          email: data.email,
          phone: data.phone,
          tourName: data.destination,
          travelDate: data.travelDates,
          groupSize: data.groupSize,
          specialRequests: data.message,
        }),
      })
      setSubmitted(true)
      reset()
    } catch {
      setSubmitted(true)
      reset()
    } finally {
      setSubmitting(false)
    }
  }

  const inputClass =
    'w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-white/30 text-sm focus:outline-none focus:border-accent-blue/50 focus:ring-1 focus:ring-accent-blue/25 transition-all'

  return (
    <div className="pt-24 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          badge="Contact"
          title="Get In Touch"
          subtitle="Have a question or ready to book your next adventure? We'd love to hear from you."
        />

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-10">
          {/* Left — Contact Info */}
          <div className="lg:col-span-2 space-y-6">
            <GlassCard className="p-6" hover={false}>
              <h3 className="text-white font-semibold text-lg mb-5">Contact Information</h3>
              <div className="space-y-5">
                {contactInfo.map((item) => (
                  <a
                    key={item.label}
                    href={item.href}
                    target={item.href.startsWith('http') ? '_blank' : undefined}
                    rel={item.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                    className="flex items-center gap-4 group"
                  >
                    <div className="w-10 h-10 rounded-xl bg-accent-blue/10 flex items-center justify-center shrink-0">
                      <item.icon className="w-4 h-4 text-accent-blue" />
                    </div>
                    <div>
                      <p className="text-text-muted text-xs uppercase tracking-wider">{item.label}</p>
                      <p className="text-white text-sm group-hover:text-accent-blue transition-colors">{item.value}</p>
                    </div>
                  </a>
                ))}
              </div>
            </GlassCard>

            {/* WhatsApp CTA */}
            <GlassCard className="p-6" hover={false}>
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-[#25D366]/10 flex items-center justify-center shrink-0">
                  <MessageCircle className="w-6 h-6 text-[#25D366]" />
                </div>
                <div>
                  <h3 className="text-white font-semibold mb-1">Prefer to Chat?</h3>
                  <p className="text-text-secondary text-sm mb-3">
                    Message us directly on WhatsApp for quick responses.
                  </p>
                  <a
                    href="https://wa.me/919653386936"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#25D366]/10 text-[#25D366] border border-[#25D366]/20 text-sm font-medium hover:bg-[#25D366]/20 transition-colors"
                  >
                    <MessageCircle className="w-4 h-4" />
                    Chat on WhatsApp
                  </a>
                </div>
              </div>
            </GlassCard>

            {/* Map Placeholder */}
            <GlassCard className="h-64 flex items-center justify-center" hover={false}>
              <div className="text-center">
                <MapPin className="w-8 h-8 text-accent-blue/30 mx-auto mb-2" />
                <p className="text-text-muted text-sm">Map embed coming soon</p>
              </div>
            </GlassCard>
          </div>

          {/* Right — Form */}
          <div className="lg:col-span-3">
            <GlassCard className="p-8" hover={false}>
              {submitted ? (
                <motion.div
                  className="text-center py-12"
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                >
                  <div className="w-16 h-16 rounded-full bg-accent-teal/10 flex items-center justify-center mx-auto mb-4">
                    <CheckCircle className="w-8 h-8 text-accent-teal" />
                  </div>
                  <h3 className="text-xl font-bold text-white font-display mb-2">Message Sent!</h3>
                  <p className="text-text-secondary text-sm mb-6">
                    We&apos;ll get back to you within 24 hours. Thank you for reaching out!
                  </p>
                  <button
                    onClick={() => setSubmitted(false)}
                    className="text-accent-blue text-sm font-medium hover:underline"
                  >
                    Send another message
                  </button>
                </motion.div>
              ) : (
                <>
                  <h3 className="text-xl font-bold text-white font-display mb-6">Send Us a Message</h3>
                  <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="text-text-muted text-xs uppercase tracking-wider mb-2 block">Name *</label>
                        <input {...register('name')} placeholder="Your full name" className={inputClass} id="contact-name" />
                        {errors.name && <p className="mt-1 text-xs text-red-400">{errors.name.message}</p>}
                      </div>
                      <div>
                        <label className="text-text-muted text-xs uppercase tracking-wider mb-2 block">Email *</label>
                        <input {...register('email')} type="email" placeholder="your@email.com" className={inputClass} id="contact-email" />
                        {errors.email && <p className="mt-1 text-xs text-red-400">{errors.email.message}</p>}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="text-text-muted text-xs uppercase tracking-wider mb-2 block">Phone *</label>
                        <input {...register('phone')} type="tel" placeholder="+91 XXXXX XXXXX" className={inputClass} id="contact-phone" />
                        {errors.phone && <p className="mt-1 text-xs text-red-400">{errors.phone.message}</p>}
                      </div>
                      <div>
                        <label className="text-text-muted text-xs uppercase tracking-wider mb-2 block">Destination</label>
                        <select {...register('destination')} className={inputClass} id="contact-destination">
                          <option value="">Select destination</option>
                          {destinations.map((d) => (
                            <option key={d.slug} value={d.name}>{d.name}</option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="text-text-muted text-xs uppercase tracking-wider mb-2 block">Travel Dates</label>
                        <input {...register('travelDates')} type="date" className={inputClass} id="contact-dates" />
                      </div>
                      <div>
                        <label className="text-text-muted text-xs uppercase tracking-wider mb-2 block">Group Size</label>
                        <select {...register('groupSize')} className={inputClass} id="contact-group">
                          <option value="">Select</option>
                          <option value="1">Solo</option>
                          <option value="2">2 People</option>
                          <option value="3-5">3–5 People</option>
                          <option value="6-10">6–10 People</option>
                          <option value="10+">10+ People</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="text-text-muted text-xs uppercase tracking-wider mb-2 block">Message *</label>
                      <textarea
                        {...register('message')}
                        rows={4}
                        placeholder="Tell us about your travel plans, preferences, or any questions..."
                        className={inputClass}
                        id="contact-message"
                      />
                      {errors.message && <p className="mt-1 text-xs text-red-400">{errors.message.message}</p>}
                    </div>

                    <button
                      type="submit"
                      disabled={submitting}
                      className="w-full py-3.5 rounded-xl bg-accent-blue text-white font-medium text-sm hover:bg-accent-blue-hover transition-all duration-300 flex items-center justify-center gap-2 disabled:opacity-50"
                      id="contact-submit"
                    >
                      {submitting ? (
                        <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      ) : (
                        <>
                          <Send className="w-4 h-4" />
                          Send Message
                        </>
                      )}
                    </button>
                  </form>
                </>
              )}
            </GlassCard>
          </div>
        </div>
      </div>
    </div>
  )
}
