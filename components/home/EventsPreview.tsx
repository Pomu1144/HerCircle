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

export async function EventsPreview() {
  const events = await getUpcomingEvents()
  const displayEvents = events.length > 0 ? events : placeholderEvents

  return (
    <section className="py-24 relative overflow-hidden" aria-label="Upcoming events">
      <div className="absolute inset-0 bg-gradient-to-b from-[#0a0015] via-[#12002a] to-[#0a0015]" aria-hidden="true" />

      <div className="container-custom relative z-10">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 mb-12">
          <div>
            <p className="text-gold-400 text-sm font-semibold uppercase tracking-widest mb-2">Upcoming</p>
            <h2 className="font-display font-bold text-4xl md:text-5xl text-white">
              Events & <span className="text-gradient-gold italic">Gatherings</span>
            </h2>
          </div>
          <Link
            href="/events"
            className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full glass border border-white/20 text-white/70 hover:text-white hover:border-gold-400/40 text-sm font-medium transition-all"
          >
            View All Events <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {displayEvents.map((event, i) => (
            <Link
              key={event.id}
              href={`/events/${event.id}`}
              className="group glass rounded-2xl overflow-hidden border border-white/10 hover:border-gold-400/30 card-hover block"
              aria-label={`View event: ${event.title}`}
            >
              {/* Color banner */}
              <div
                className={`h-2 w-full ${i % 3 === 0 ? 'bg-gradient-to-r from-purple-600 to-purple-800' : i % 3 === 1 ? 'bg-gradient-to-r from-gold-500 to-gold-400' : 'bg-gradient-to-r from-pink-600 to-purple-700'}`}
                aria-hidden="true"
              />

              <div className="p-6">
                <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold bg-purple-900/50 text-purple-300 border border-purple-500/30 mb-3">
                  {event.category}
                </span>
                <h3 className="font-semibold text-white text-lg leading-snug mb-3 group-hover:text-gold-400 transition-colors">
                  {event.title}
                </h3>
                <p className="text-white/50 text-sm leading-relaxed mb-4 line-clamp-2">
                  {event.shortDescription ?? ''}
                </p>

                <div className="flex flex-col gap-1.5 text-xs text-white/40">
                  <span className="flex items-center gap-2">
                    <Calendar className="w-3.5 h-3.5 text-gold-400/60" aria-hidden="true" />
                    {formatDate(event.startDate)}
                  </span>
                  <span className="flex items-center gap-2">
                    {event.isVirtual ? <Clock className="w-3.5 h-3.5 text-gold-400/60" aria-hidden="true" /> : <MapPin className="w-3.5 h-3.5 text-gold-400/60" aria-hidden="true" />}
                    {event.location}
                  </span>
                </div>
              </div>

              <div className="px-6 pb-5">
                <div className="flex items-center gap-1 text-gold-400 text-xs font-medium group-hover:gap-2 transition-all">
                  Register Now <ArrowRight className="w-3 h-3" aria-hidden="true" />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
