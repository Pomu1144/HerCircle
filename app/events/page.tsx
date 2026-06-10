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
  Leadership: 'bg-rose-100 text-rose-700',
  Business: 'bg-blue-100 text-blue-700',
  Networking: 'bg-amber-100 text-amber-700',
  Workshop: 'bg-teal-100 text-teal-700',
  Marketing: 'bg-pink-100 text-pink-700',
  Entrepreneurship: 'bg-orange-100 text-orange-700',
}

export default async function EventsPage() {
  const dbEvents = await getEvents()
  const events = dbEvents.length > 0 ? dbEvents : placeholderEvents

  return (
    <div className="min-h-screen bg-white">
      {/* Hero */}
      <section className="relative pt-40 pb-28 bg-gradient-to-br from-rose-50 to-amber-50/30" aria-label="Events hero">
        <div className="container-custom text-center">
          <p className="text-rose-700 text-sm font-semibold uppercase tracking-widest mb-4">Connect &amp; Learn</p>
          <h1 className="font-display font-bold text-5xl md:text-7xl text-gray-900 mb-6">
            Upcoming <span className="text-rose-700 italic">Events</span>
          </h1>
          <p className="text-gray-600 text-xl max-w-3xl mx-auto leading-relaxed">
            Join us for inspiring gatherings, workshops, and networking events designed to elevate your professional journey.
          </p>
        </div>
      </section>

      {/* Events grid */}
      <section className="py-28 bg-white" aria-label="Event listings">
        <div className="container-custom">
          {/* Filter bar */}
          <div className="flex flex-col sm:flex-row gap-4 mb-10">
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" aria-hidden="true" />
              <input
                type="search"
                placeholder="Search events..."
                className="w-full pl-11 pr-4 py-3 rounded-xl bg-white border border-gray-200 text-gray-900 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-rose-700/20 focus:border-rose-300 text-sm"
                aria-label="Search events"
              />
            </div>
            <button className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white border border-gray-200 text-gray-600 hover:text-gray-900 hover:border-gray-300 text-sm font-medium transition-colors" aria-label="Filter events">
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
                  className="group bg-white border border-gray-100 rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-shadow block card-hover"
                  aria-label={`View event: ${event.title}`}
                >
                  {/* Top bar */}
                  <div className={`h-1.5 w-full ${pct > 80 ? 'bg-red-400' : 'bg-rose-700'}`} aria-hidden="true" />

                  <div className="p-6">
                    <div className="flex items-center justify-between mb-3">
                      <span className={`inline-block px-3 py-1 rounded-full text-xs font-semibold ${categoryColors[event.category] ?? 'bg-gray-100 text-gray-600'}`}>
                        {event.category}
                      </span>
                      {event.isVirtual && (
                        <span className="text-xs text-teal-700 font-medium px-2 py-0.5 bg-teal-50 rounded-full border border-teal-100">Virtual</span>
                      )}
                    </div>

                    <h3 className="font-semibold text-gray-900 text-lg leading-snug mb-3 group-hover:text-rose-700 transition-colors line-clamp-2">
                      {event.title}
                    </h3>
                    <p className="text-gray-500 text-sm leading-relaxed mb-4 line-clamp-2">{event.shortDescription}</p>

                    <div className="flex flex-col gap-1.5 text-xs text-gray-400 mb-4">
                      <span className="flex items-center gap-2">
                        <Calendar className="w-3.5 h-3.5 text-rose-600" aria-hidden="true" />
                        {formatDate(event.startDate)}
                      </span>
                      <span className="flex items-center gap-2">
                        {event.isVirtual ? <Clock className="w-3.5 h-3.5 text-rose-600" aria-hidden="true" /> : <MapPin className="w-3.5 h-3.5 text-rose-600" aria-hidden="true" />}
                        {event.location}
                      </span>
                    </div>

                    {/* Capacity */}
                    {event.capacity && (
                      <div className="mb-4">
                        <div className="flex justify-between text-xs text-gray-400 mb-1">
                          <span>{event.currentCount} registered</span>
                          <span>{spotsLeft} spots left</span>
                        </div>
                        <div className="h-1 rounded-full bg-gray-100 overflow-hidden" aria-label={`${Math.round(pct)}% capacity filled`}>
                          <div className={`h-full rounded-full ${pct > 80 ? 'bg-red-400' : 'bg-rose-700'}`} style={{ width: `${Math.min(pct, 100)}%` }} />
                        </div>
                      </div>
                    )}

                    <div className="flex items-center justify-between">
                      <span className="text-rose-700 font-semibold text-sm">
                        {event.price === 0 ? 'Free' : `$${event.price}`}
                      </span>
                      <span className="text-xs text-gray-400 group-hover:text-rose-700 transition-colors font-medium">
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
