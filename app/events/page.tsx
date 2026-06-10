import type { Metadata } from 'next'
import { Calendar, MapPin, Clock, Search, Filter } from 'lucide-react'
import Link from 'next/link'
import { prisma } from '@/lib/prisma'
import { formatDate } from '@/lib/utils'

export const metadata: Metadata = {
  title: 'Events',
  description: 'Browse and register for upcoming HER Circle events — networking, workshops, summits, and more.',
}

const placeholderEvents = [
  { id: 'e1', title: 'Women in Leadership Summit 2025', category: 'Leadership', location: 'New York, NY', startDate: new Date('2025-03-15'), isVirtual: false, shortDescription: 'A full-day summit featuring panel discussions, workshops, and networking.', price: 0, status: 'PUBLISHED', currentCount: 45, capacity: 100 },
  { id: 'e2', title: 'Entrepreneurship Masterclass', category: 'Business', location: 'Virtual', startDate: new Date('2025-03-22'), isVirtual: true, shortDescription: 'Learn proven strategies to launch and scale your business.', price: 0, status: 'PUBLISHED', currentCount: 120, capacity: 200 },
  { id: 'e3', title: 'HER Circle Annual Gala', category: 'Networking', location: 'Los Angeles, CA', startDate: new Date('2025-04-05'), isVirtual: false, shortDescription: 'Our signature annual celebration honoring member achievements.', price: 0, status: 'PUBLISHED', currentCount: 80, capacity: 150 },
  { id: 'e4', title: 'Negotiation Masterclass for Women', category: 'Workshop', location: 'Virtual', startDate: new Date('2025-04-18'), isVirtual: true, shortDescription: 'Master the art of negotiation in business and career settings.', price: 0, status: 'PUBLISHED', currentCount: 35, capacity: 80 },
  { id: 'e5', title: 'Brand Identity Workshop', category: 'Marketing', location: 'Chicago, IL', startDate: new Date('2025-05-02'), isVirtual: false, shortDescription: 'Build a compelling personal and business brand that stands out.', price: 0, status: 'PUBLISHED', currentCount: 20, capacity: 50 },
  { id: 'e6', title: 'Investor Pitch Bootcamp', category: 'Entrepreneurship', location: 'Virtual', startDate: new Date('2025-05-15'), isVirtual: true, shortDescription: 'Prepare and practice your investor pitch with expert feedback.', price: 0, status: 'PUBLISHED', currentCount: 25, capacity: 40 },
]

async function getEvents() {
  try {
    return await prisma.event.findMany({
      where: { status: 'PUBLISHED' },
      orderBy: { startDate: 'asc' },
    })
  } catch {
    return []
  }
}

const categoryColors: Record<string, string> = {
  Leadership: 'bg-purple-900/50 text-purple-300 border-purple-500/30',
  Business: 'bg-blue-900/50 text-blue-300 border-blue-500/30',
  Networking: 'bg-gold-400/10 text-gold-400 border-gold-400/30',
  Workshop: 'bg-teal-900/50 text-teal-300 border-teal-500/30',
  Marketing: 'bg-pink-900/50 text-pink-300 border-pink-500/30',
  Entrepreneurship: 'bg-orange-900/50 text-orange-300 border-orange-500/30',
}

export default async function EventsPage() {
  const dbEvents = await getEvents()
  const events = dbEvents.length > 0 ? dbEvents : placeholderEvents

  return (
    <div className="min-h-screen bg-[#0a0015]">
      {/* Hero */}
      <section className="relative pt-32 pb-20 overflow-hidden" aria-label="Events hero">
        <div className="absolute inset-0 bg-hero-gradient" aria-hidden="true" />
        <div className="container-custom relative z-10 text-center">
          <p className="text-gold-400 text-sm font-semibold uppercase tracking-widest mb-4">Connect & Learn</p>
          <h1 className="font-display font-bold text-5xl md:text-7xl text-white mb-6">
            Upcoming <span className="text-gradient-gold italic">Events</span>
          </h1>
          <p className="text-white/60 text-xl max-w-3xl mx-auto leading-relaxed">
            Join us for inspiring gatherings, workshops, and networking events designed to elevate your professional journey.
          </p>
        </div>
      </section>

      {/* Events grid */}
      <section className="py-16 relative" aria-label="Event listings">
        <div className="container-custom">
          {/* Filter bar */}
          <div className="flex flex-col sm:flex-row gap-4 mb-10">
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30" aria-hidden="true" />
              <input
                type="search"
                placeholder="Search events..."
                className="w-full pl-11 pr-4 py-3 rounded-xl glass border border-white/20 text-white placeholder:text-white/30 focus:outline-none focus:ring-2 focus:ring-purple-500 text-sm"
                aria-label="Search events"
              />
            </div>
            <button className="inline-flex items-center gap-2 px-5 py-3 rounded-xl glass border border-white/20 text-white/60 hover:text-white text-sm font-medium transition-colors" aria-label="Filter events">
              <Filter className="w-4 h-4" aria-hidden="true" />
              Filter
            </button>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {events.map(event => {
              const spotsLeft = event.capacity ? event.capacity - event.currentCount : null
              const pct = event.capacity ? (event.currentCount / event.capacity) * 100 : 0

              return (
                <Link
                  key={event.id}
                  href={`/events/${event.id}`}
                  className="group glass rounded-2xl overflow-hidden border border-white/10 hover:border-gold-400/30 card-hover block"
                  aria-label={`View event: ${event.title}`}
                >
                  {/* Top bar */}
                  <div className={`h-1.5 w-full ${pct > 80 ? 'bg-gradient-to-r from-red-500 to-red-400' : 'bg-gradient-to-r from-purple-600 to-gold-400'}`} aria-hidden="true" />

                  <div className="p-6">
                    <div className="flex items-center justify-between mb-3">
                      <span className={`inline-block px-3 py-1 rounded-full text-xs font-semibold border ${categoryColors[event.category] ?? 'bg-purple-900/50 text-purple-300 border-purple-500/30'}`}>
                        {event.category}
                      </span>
                      {event.isVirtual && (
                        <span className="text-xs text-teal-400 font-medium px-2 py-0.5 bg-teal-900/30 rounded-full border border-teal-500/20">Virtual</span>
                      )}
                    </div>

                    <h3 className="font-semibold text-white text-lg leading-snug mb-3 group-hover:text-gold-400 transition-colors line-clamp-2">
                      {event.title}
                    </h3>
                    <p className="text-white/50 text-sm leading-relaxed mb-4 line-clamp-2">{event.shortDescription}</p>

                    <div className="flex flex-col gap-1.5 text-xs text-white/40 mb-4">
                      <span className="flex items-center gap-2">
                        <Calendar className="w-3.5 h-3.5 text-gold-400/60" aria-hidden="true" />
                        {formatDate(event.startDate)}
                      </span>
                      <span className="flex items-center gap-2">
                        {event.isVirtual ? <Clock className="w-3.5 h-3.5 text-gold-400/60" aria-hidden="true" /> : <MapPin className="w-3.5 h-3.5 text-gold-400/60" aria-hidden="true" />}
                        {event.location}
                      </span>
                    </div>

                    {/* Capacity */}
                    {event.capacity && (
                      <div className="mb-4">
                        <div className="flex justify-between text-xs text-white/40 mb-1">
                          <span>{event.currentCount} registered</span>
                          <span>{spotsLeft} spots left</span>
                        </div>
                        <div className="h-1 rounded-full bg-white/10 overflow-hidden" aria-label={`${Math.round(pct)}% capacity filled`}>
                          <div className={`h-full rounded-full ${pct > 80 ? 'bg-red-500' : 'bg-gradient-to-r from-purple-600 to-gold-400'}`} style={{ width: `${Math.min(pct, 100)}%` }} />
                        </div>
                      </div>
                    )}

                    <div className="flex items-center justify-between">
                      <span className="text-gold-400 font-semibold text-sm">
                        {event.price === 0 ? 'Free' : `$${event.price}`}
                      </span>
                      <span className="text-xs text-white/50 group-hover:text-gold-400 transition-colors font-medium">
                        Register →
                      </span>
                    </div>
                  </div>
                </Link>
              )
            })}
          </div>
        </div>
      </section>
    </div>
  )
}
