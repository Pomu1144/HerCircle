'use client'

import { useState, use } from 'react'
import { Calendar, MapPin, Clock, Users, ArrowLeft, CheckCircle, Send } from 'lucide-react'
import Link from 'next/link'
import { toast } from '@/components/ui/Toaster'

const sampleEvent = {
  id: 'e1',
  title: 'Women in Leadership Summit 2025',
  category: 'Leadership',
  description: 'Join us for an inspiring full-day summit bringing together women leaders, executives, and entrepreneurs from across the country. This event features powerful keynote speakers, interactive panel discussions, hands-on workshops, and premium networking opportunities.\n\nWhether you\'re an emerging leader or a seasoned executive, this summit is designed to sharpen your skills, expand your network, and ignite your ambition.',
  location: 'New York, NY — Marriott Marquis, Times Square',
  startDate: 'March 15, 2025 • 9:00 AM',
  endDate: 'March 15, 2025 • 6:00 PM',
  isVirtual: false,
  price: 0,
  capacity: 100,
  currentCount: 45,
  speakerName: 'Dr. Michelle Gates',
  speakerBio: 'CEO of Impact Ventures, Forbes 30 Under 30, and champion of women in leadership.',
  agenda: [
    { time: '9:00 AM', item: 'Registration & Welcome Breakfast' },
    { time: '10:00 AM', item: 'Opening Keynote: The Future of Women\'s Leadership' },
    { time: '11:30 AM', item: 'Panel: Breaking Barriers in Business' },
    { time: '1:00 PM', item: 'Networking Lunch' },
    { time: '2:30 PM', item: 'Workshop Sessions (x3 tracks)' },
    { time: '4:30 PM', item: 'Closing Keynote & Awards' },
    { time: '5:30 PM', item: 'Cocktail Reception & Networking' },
  ],
}

export default function EventDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params)
  const event = sampleEvent

  const [form, setForm] = useState({ firstName: '', lastName: '', email: '', phone: '', organization: '', notes: '' })
  const [loading, setLoading] = useState(false)
  const [registered, setRegistered] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    try {
      const res = await fetch('/api/registrations', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...form, eventId: id }),
      })
      const data = await res.json()
      if (res.ok) {
        setRegistered(true)
        toast('Successfully registered! Check your email for confirmation.', 'success')
      } else {
        toast(data.error ?? 'Registration failed. Please try again.', 'error')
      }
    } catch {
      toast('Network error. Please try again.', 'error')
    } finally {
      setLoading(false)
    }
  }

  const spotsLeft = event.capacity - event.currentCount
  const pct = (event.currentCount / event.capacity) * 100

  return (
    <div className="min-h-screen bg-[#0a0015] pt-20">
      <div className="container-custom py-12">
        <Link href="/events" className="inline-flex items-center gap-2 text-white/50 hover:text-white text-sm mb-8 transition-colors">
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          Back to Events
        </Link>

        <div className="grid lg:grid-cols-3 gap-10">
          {/* Main content */}
          <div className="lg:col-span-2 space-y-7">
            {/* Header */}
            <div className="glass rounded-2xl p-8 border border-white/10">
              <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold bg-purple-900/50 text-purple-300 border border-purple-500/30 mb-4">
                {event.category}
              </span>
              <h1 className="font-display font-bold text-3xl md:text-4xl text-white mb-5 leading-tight">{event.title}</h1>

              <div className="grid sm:grid-cols-2 gap-3">
                {[
                  { icon: Calendar, value: event.startDate },
                  { icon: Clock, value: event.endDate },
                  { icon: MapPin, value: event.location },
                  { icon: Users, value: `${event.currentCount} registered · ${spotsLeft} spots left` },
                ].map(({ icon: Icon, value }) => (
                  <div key={value} className="flex items-center gap-3 text-sm text-white/60">
                    <Icon className="w-4 h-4 text-gold-400 shrink-0" aria-hidden="true" />
                    {value}
                  </div>
                ))}
              </div>

              {/* Capacity bar */}
              <div className="mt-5">
                <div className="h-1.5 rounded-full bg-white/10 overflow-hidden">
                  <div className="h-full rounded-full bg-gradient-to-r from-purple-600 to-gold-400" style={{ width: `${Math.min(pct, 100)}%` }} aria-hidden="true" />
                </div>
                <p className="text-xs text-white/30 mt-1">{Math.round(pct)}% capacity filled</p>
              </div>
            </div>

            {/* Description */}
            <div className="glass rounded-2xl p-8 border border-white/10">
              <h2 className="font-semibold text-white text-xl mb-4">About This Event</h2>
              <div className="prose prose-invert prose-sm max-w-none">
                {event.description.split('\n\n').map((p, i) => (
                  <p key={i} className="text-white/60 leading-relaxed mb-3">{p}</p>
                ))}
              </div>
            </div>

            {/* Speaker */}
            {event.speakerName && (
              <div className="glass rounded-2xl p-8 border border-white/10">
                <h2 className="font-semibold text-white text-xl mb-5">Featured Speaker</h2>
                <div className="flex items-center gap-5">
                  <div className="w-16 h-16 rounded-full bg-gradient-to-br from-purple-600 to-gold-400 flex items-center justify-center text-white font-display font-bold text-xl shrink-0" aria-hidden="true">
                    {event.speakerName.split(' ').map(n => n[0]).join('')}
                  </div>
                  <div>
                    <h3 className="text-white font-semibold text-lg">{event.speakerName}</h3>
                    <p className="text-white/50 text-sm mt-1">{event.speakerBio}</p>
                  </div>
                </div>
              </div>
            )}

            {/* Agenda */}
            <div className="glass rounded-2xl p-8 border border-white/10">
              <h2 className="font-semibold text-white text-xl mb-5">Event Agenda</h2>
              <div className="space-y-3">
                {event.agenda.map(({ time, item }) => (
                  <div key={time} className="flex gap-4 text-sm">
                    <span className="text-gold-400 font-mono shrink-0 w-20">{time}</span>
                    <span className="text-white/70">{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Registration form */}
          <div className="lg:col-span-1">
            <div className="glass rounded-2xl p-7 border border-white/10 sticky top-24">
              <div className="text-center mb-6">
                <div className="font-display font-bold text-3xl text-gradient-gold mb-1">
                  {event.price === 0 ? 'Free' : `$${event.price}`}
                </div>
                <p className="text-white/40 text-sm">Per attendee</p>
              </div>

              {registered ? (
                <div className="text-center py-6">
                  <div className="w-14 h-14 rounded-full bg-green-900/30 border border-green-500/30 flex items-center justify-center mx-auto mb-4">
                    <CheckCircle className="w-7 h-7 text-green-400" aria-hidden="true" />
                  </div>
                  <h3 className="font-semibold text-white text-lg mb-2">You&apos;re Registered!</h3>
                  <p className="text-white/50 text-sm">Check your email for confirmation details.</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-3">
                  <h3 className="font-semibold text-white mb-4">Register for This Event</h3>
                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label htmlFor="reg-first" className="block text-white/50 text-xs mb-1">First Name *</label>
                      <input id="reg-first" className="input-dark text-sm py-2" placeholder="Jane" value={form.firstName} onChange={e => setForm({ ...form, firstName: e.target.value })} required />
                    </div>
                    <div>
                      <label htmlFor="reg-last" className="block text-white/50 text-xs mb-1">Last Name *</label>
                      <input id="reg-last" className="input-dark text-sm py-2" placeholder="Smith" value={form.lastName} onChange={e => setForm({ ...form, lastName: e.target.value })} required />
                    </div>
                  </div>
                  <div>
                    <label htmlFor="reg-email" className="block text-white/50 text-xs mb-1">Email *</label>
                    <input id="reg-email" type="email" className="input-dark text-sm py-2" placeholder="jane@example.com" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} required />
                  </div>
                  <div>
                    <label htmlFor="reg-phone" className="block text-white/50 text-xs mb-1">Phone</label>
                    <input id="reg-phone" type="tel" className="input-dark text-sm py-2" placeholder="+1 555-0000" value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} />
                  </div>
                  <div>
                    <label htmlFor="reg-org" className="block text-white/50 text-xs mb-1">Organization</label>
                    <input id="reg-org" className="input-dark text-sm py-2" placeholder="Company name" value={form.organization} onChange={e => setForm({ ...form, organization: e.target.value })} />
                  </div>
                  <div>
                    <label htmlFor="reg-notes" className="block text-white/50 text-xs mb-1">Notes</label>
                    <textarea id="reg-notes" className="input-dark text-sm py-2 resize-none" rows={2} placeholder="Any special requirements?" value={form.notes} onChange={e => setForm({ ...form, notes: e.target.value })} />
                  </div>
                  <button type="submit" disabled={loading} className="w-full inline-flex items-center justify-center gap-2 py-3 rounded-full font-semibold text-purple-950 bg-gradient-to-r from-gold-400 to-gold-300 hover:shadow-glow-gold transition-all disabled:opacity-50 text-sm">
                    {loading ? <span className="w-4 h-4 border-2 border-purple-950 border-t-transparent rounded-full animate-spin" aria-hidden="true" /> : <Send className="w-4 h-4" aria-hidden="true" />}
                    Register Now
                  </button>
                  <p className="text-white/30 text-xs text-center">Free cancellation up to 48 hours before the event</p>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
