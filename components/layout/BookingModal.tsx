'use client'

import { sendInquiry } from '@/lib/sendInquiry'
import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, Send, CheckCircle } from 'lucide-react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'

const bookingSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Please enter a valid email'),
  phone: z.string().min(10, 'Please enter a valid phone number'),
  tourName: z.string().optional(),
  travelDate: z.string().optional(),
  groupSize: z.string().optional(),
  specialRequests: z.string().optional(),
})

type BookingFormData = z.infer<typeof bookingSchema>

interface BookingModalProps {
  isOpen: boolean
  onClose: () => void
  tourName?: string
}

export default function BookingModal({ isOpen, onClose, tourName }: BookingModalProps) {
  const [error, setError] = useState('')
  const [submitted, setSubmitted] = useState(false)
  const [submitting, setSubmitting] = useState(false)

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<BookingFormData>({
    resolver: zodResolver(bookingSchema),
    defaultValues: {
      tourName: tourName || '',
    },
  })

  const onSubmit = async (data: BookingFormData) => {
    setSubmitting(true)
    setError('')
    try {
      await sendInquiry(data)
      setSubmitted(true)
      reset()
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : 'Please try again.')
    } finally {
      setSubmitting(false)
    }
  }

  const handleClose = () => {
    setSubmitted(false)
    onClose()
  }

  const inputClass =
    'w-full px-4 py-3 rounded-xl bg-white/5 border border-slate-200 text-slate-900 placeholder-slate-500 text-sm focus:outline-none focus:border-accent-blue/50 focus:ring-1 focus:ring-accent-blue/25 transition-all'

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleClose}
          />

          {/* Modal */}
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              className="relative w-full max-w-lg rounded-2xl border border-slate-200 bg-bg-base/95 backdrop-blur-2xl shadow-2xl max-h-[90dvh] overflow-y-auto"
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              transition={{ type: 'spring', damping: 25, stiffness: 300 }}
              onClick={(e) => e.stopPropagation()}
            >
              {/* Top shimmer */}
              <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-accent-blue/40 to-transparent" />

              {/* Close */}
              <button
                onClick={handleClose}
                className="absolute top-4 right-4 p-2 rounded-lg text-text-muted hover:text-slate-900 hover:bg-white/10 transition-colors z-10"
                aria-label="Close booking modal"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="p-6 sm:p-8">
                {submitted ? (
                  /* Success State */
                  <motion.div
                    className="text-center py-8"
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                  >
                    <div className="w-16 h-16 rounded-full bg-accent-teal/10 flex items-center justify-center mx-auto mb-4">
                      <CheckCircle className="w-8 h-8 text-accent-teal" />
                    </div>
                    <h3 className="text-xl font-bold text-slate-900 font-display mb-2">
                      Inquiry Sent!
                    </h3>
                    <p className="text-text-secondary text-sm mb-6">
                      Thank you! Our team will contact you to finalize your trip.
                    </p>
                    <button
                      onClick={handleClose}
                      className="px-6 py-2.5 rounded-xl bg-accent-blue text-white text-sm font-medium hover:bg-accent-blue-hover transition-colors"
                    >
                      Done
                    </button>
                  </motion.div>
                ) : (
                  /* Form */
                  <>
                    <h3 className="text-xl font-bold text-slate-900 font-display mb-1">
                      Book Your Trip
                    </h3>
                    <p className="text-text-secondary text-sm mb-6">
                      Fill in your details and we&apos;ll get back to you.
                    </p>

                    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <input
                            {...register('name')}
                            placeholder="Your Name *"
                            className={inputClass}
                            id="booking-name"
                          />
                          {errors.name && (
                            <p className="mt-1 text-xs text-red-700">{errors.name.message}</p>
                          )}
                        </div>
                        <div>
                          <input
                            {...register('email')}
                            type="email"
                            placeholder="Email Address *"
                            className={inputClass}
                            id="booking-email"
                          />
                          {errors.email && (
                            <p className="mt-1 text-xs text-red-700">{errors.email.message}</p>
                          )}
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <input
                            {...register('phone')}
                            type="tel"
                            placeholder="Phone Number *"
                            className={inputClass}
                            id="booking-phone"
                          />
                          {errors.phone && (
                            <p className="mt-1 text-xs text-red-700">{errors.phone.message}</p>
                          )}
                        </div>
                        <input
                          {...register('tourName')}
                          placeholder="Tour Name"
                          className={inputClass}
                          id="booking-tour"
                        />
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <input
                          {...register('travelDate')}
                          type="date"
                          placeholder="Travel Date"
                          className={inputClass}
                          id="booking-date"
                        />
                        <select
                          {...register('groupSize')}
                          className={inputClass}
                          id="booking-group"
                        >
                          <option value="">Group Size</option>
                          <option value="1">Solo</option>
                          <option value="2">2 People</option>
                          <option value="3-5">3–5 People</option>
                          <option value="6-10">6–10 People</option>
                          <option value="10+">10+ People</option>
                        </select>
                      </div>

                      <textarea
                        {...register('specialRequests')}
                        placeholder="Where would you like to go? Add dates, budget or requests."
                        rows={3}
                        className={inputClass}
                        id="booking-requests"
                      />

                      {error && <p role="alert" className="text-sm text-red-700">{error}</p>}
                      <button
                        type="submit"
                        disabled={submitting}
                        className="w-full py-3.5 rounded-xl bg-accent-blue text-white font-medium text-sm hover:bg-accent-blue-hover transition-all duration-300 flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                        id="booking-submit"
                      >
                        {submitting ? (
                          <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                        ) : (
                          <>
                            <Send className="w-4 h-4" />
                            Send Inquiry
                          </>
                        )}
                      </button>
                    </form>
                  </>
                )}
              </div>
            </motion.div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}
