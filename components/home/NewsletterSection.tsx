'use client'

import { useState } from 'react'
import { Mail, ArrowRight, CheckCircle } from 'lucide-react'
import { toast } from '@/components/ui/Toaster'

export function NewsletterSection() {
  const [email, setEmail] = useState('')
  const [loading, setLoading] = useState(false)
  const [done, setDone] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!email) return
    setLoading(true)
    try {
      const res = await fetch('/api/newsletter', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      })
      const data = await res.json()
      if (res.ok) {
        setDone(true)
        toast('You\'re subscribed! Welcome to HER Circle.', 'success')
      } else {
        toast(data.error ?? 'Something went wrong', 'error')
      }
    } catch {
      toast('Network error. Please try again.', 'error')
    } finally {
      setLoading(false)
    }
  }

  return (
    <section className="py-20 relative overflow-hidden" aria-label="Newsletter signup">
      <div className="absolute inset-0 bg-gradient-to-r from-purple-900/20 via-[#0a0015] to-purple-900/20" aria-hidden="true" />

      <div className="container-custom relative z-10 max-w-2xl mx-auto text-center">
        <div className="w-14 h-14 rounded-full bg-purple-800/50 flex items-center justify-center mx-auto mb-6">
          <Mail className="w-7 h-7 text-gold-400" aria-hidden="true" />
        </div>
        <h2 className="font-display font-bold text-3xl md:text-4xl text-white mb-4">
          Stay in the Loop
        </h2>
        <p className="text-white/50 mb-8">
          Get inspiring stories, event invitations, and opportunities delivered to your inbox.
        </p>

        {done ? (
          <div className="inline-flex items-center gap-3 px-8 py-4 rounded-full glass border border-green-500/30 text-green-400 font-medium">
            <CheckCircle className="w-5 h-5" aria-hidden="true" />
            You&apos;re subscribed! Check your inbox.
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
            <label htmlFor="newsletter-email" className="sr-only">Email address</label>
            <input
              id="newsletter-email"
              type="email"
              value={email}
              onChange={e => setEmail(e.target.value)}
              placeholder="Enter your email address"
              className="flex-1 px-5 py-3.5 rounded-full glass border border-white/20 text-white placeholder:text-white/40 focus:outline-none focus:ring-2 focus:ring-gold-400/50 focus:border-gold-400/40 transition-all text-sm"
              required
              aria-label="Email address for newsletter"
            />
            <button
              type="submit"
              disabled={loading}
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full font-semibold text-purple-950 bg-gradient-to-r from-gold-400 to-gold-300 hover:shadow-glow-gold hover:-translate-y-0.5 transition-all duration-300 text-sm disabled:opacity-50 shrink-0"
            >
              {loading ? (
                <span className="w-4 h-4 border-2 border-purple-950 border-t-transparent rounded-full animate-spin" aria-hidden="true" />
              ) : (
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              )}
              Subscribe
            </button>
          </form>
        )}

        <p className="text-white/30 text-xs mt-4">No spam, ever. Unsubscribe at any time.</p>
      </div>
    </section>
  )
}
