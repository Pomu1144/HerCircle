'use client'

import { useState } from 'react'
import { ArrowRight, CheckCircle } from 'lucide-react'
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
    <section className="bg-white py-32" aria-label="Newsletter signup">
      <div className="container-custom">
        <div className="bg-rose-50 rounded-3xl px-10 py-20 md:px-20 text-center max-w-3xl mx-auto">

          <p className="text-rose-700 font-semibold text-sm uppercase tracking-[0.2em] mb-6">Stay Connected</p>
          <h2 className="font-display font-bold text-gray-900 mb-4"
              style={{ fontSize: 'clamp(1.75rem, 3vw, 2.5rem)' }}>
            Stay in the Loop
          </h2>
          <p className="text-gray-500 text-lg mb-10">
            Get inspiring stories, event invitations, and opportunities delivered to your inbox.
          </p>

          {done ? (
            <div className="inline-flex items-center gap-3 px-8 py-4 rounded-full bg-white border border-green-200 text-green-700 font-medium">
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
                className="flex-1 px-6 py-4 rounded-full bg-white border border-gray-200 text-gray-900 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-rose-700/20 focus:border-rose-300 transition-all text-sm"
                required
                aria-label="Email address for newsletter"
              />
              <button
                type="submit"
                disabled={loading}
                className="inline-flex items-center gap-2 px-7 py-4 rounded-full font-semibold text-white bg-rose-700 hover:bg-rose-800 transition-colors text-sm disabled:opacity-50 shrink-0"
              >
                {loading
                  ? <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" aria-hidden="true" />
                  : <ArrowRight className="w-4 h-4" aria-hidden="true" />
                }
                Subscribe
              </button>
            </form>
          )}

          <p className="text-gray-400 text-xs mt-6">No spam, ever. Unsubscribe at any time.</p>
        </div>
      </div>
    </section>
  )
}
