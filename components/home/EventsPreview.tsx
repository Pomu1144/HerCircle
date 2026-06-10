import Link from 'next/link'
import { Calendar, MapPin, ArrowRight, Clock } from 'lucide-react'
import { prisma } from '@/lib/prisma'
import { formatDate } from '@/lib/utils'

async function getUpcomingEvents() {
  try {
    return await prisma.event.findMany({
      where: { status: 'PUBLISHED', startDate: { gte: new Date() } },
      orderBy: { startDate: 'asc' },
      take: 3,
    })
  } catch {
    return []
  }
}

const placeholderEvents = [
  {
    id: '1',
    title: 'Women in Leadership Summit 2025',
    category: 'Leadership',
    location: 'New York, NY',
    startDate: new Date('2025-03-15'),
    isVirtual: false,
    shortDescription: 'A full-day summit featuring panel discussions, workshops, and networking with top female leaders.',
  },
  {
    id: '2',
    title: 'Entrepreneurship Masterclass',
    category: 'Business',
    location: 'Virtual',
    startDate: new Date('2025-03-22'),
    isVirtual: true,
    shortDescription: 'Learn proven strategies to launch, grow, and scale your business from successful women entrepreneurs.',
  },
  {
    id: '3',
    title: 'HER Circle Annual Gala',
    category: 'Networking',
    location: 'Los Angeles, CA',
    startDate: new Date('2025-04-05'),
    isVirtual: false,
    shortDescription: 'Our signature annual celebration honoring member achievements and milestones.',
  },
]

const categoryColors: Record<string, string> = {
  Leadership:      'bg-rose-100 text-rose-700',
  Business:        'bg-blue-100 text-blue-700',
  Networking:      'bg-amber-100 text-amber-800',
  Workshop:        'bg-teal-100 text-teal-700',
  Marketing:       'bg-pink-100 text-pink-700',
  Entrepreneurship:'bg-orange-100 text-orange-700',
}

export async function EventsPreview() {
  const events = await getUpcomingEvents()
  const displayEvents = events.length > 0 ? events : placeholderEvents

  return (
    <section className="bg-gray-50 py-40" aria-label="Upcoming events">
      <div className="container-custom">

        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-16">
          <div>
            <p className="text-rose-700 font-semibold text-sm uppercase tracking-[0.2em] mb-6">Upcoming</p>
            <h2 className="font-display font-bold text-gray-900 leading-tight"
                style={{ fontSize: 'clamp(2.25rem, 4vw, 3.5rem)' }}>
              Events &amp;{' '}
              <em className="text-rose-700 not-italic">Gatherings</em>
            </h2>
          </div>
          <Link
            href="/events"
            className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full border-2 border-gray-300 text-gray-700 font-semibold text-sm hover:border-gray-400 transition-colors whitespace-nowrap self-start lg:self-auto"
          >
            View All Events
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>

        {/* Cards */}
        <div className="grid md:grid-cols-3 gap-8">
          {displayEvents.map((event) => (
            <Link
              key={event.id}
              href={`/events/${event.id}`}
              className="group bg-white rounded-3xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-md transition-all hover:-translate-y-1 block"
              aria-label={`View event: ${event.title}`}
            >
              {/* Top color bar */}
              <div className="h-1.5 bg-rose-700" aria-hidden="true" />

              <div className="p-8">
                <span className={`inline-block px-3 py-1 rounded-full text-xs font-semibold mb-5 ${categoryColors[event.category] ?? 'bg-gray-100 text-gray-600'}`}>
                  {event.category}
                </span>

                <h3 className="font-display font-bold text-gray-900 text-xl leading-snug mb-4 group-hover:text-rose-700 transition-colors">
                  {event.title}
                </h3>

                <p className="text-gray-500 text-sm leading-relaxed mb-6 line-clamp-2">
                  {event.shortDescription ?? ''}
                </p>

                <div className="flex flex-col gap-2 text-sm text-gray-400 mb-8">
                  <span className="flex items-center gap-2">
                    <Calendar className="w-4 h-4 text-rose-600 shrink-0" aria-hidden="true" />
                    {formatDate(event.startDate)}
                  </span>
                  <span className="flex items-center gap-2">
                    {event.isVirtual
                      ? <Clock   className="w-4 h-4 text-rose-600 shrink-0" aria-hidden="true" />
                      : <MapPin  className="w-4 h-4 text-rose-600 shrink-0" aria-hidden="true" />}
                    {event.location}
                  </span>
                </div>

                <div className="flex items-center gap-2 text-rose-700 text-sm font-semibold group-hover:gap-3 transition-all">
                  Register Now <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </div>
              </div>
            </Link>
          ))}
        </div>

      </div>
    </section>
  )
}
