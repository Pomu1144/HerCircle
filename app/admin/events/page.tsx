'use client'

import { useEffect, useState, useCallback } from 'react'
import Link from 'next/link'
import { Plus, Search, Edit2, Trash2, RefreshCw, Calendar, MapPin, Users } from 'lucide-react'
import { formatDate } from '@/lib/utils'
import { toast } from '@/components/ui/Toaster'

type Event = {
  id: string
  title: string
  category: string
  location: string
  startDate: string
  status: string
  currentCount: number
  capacity: number | null
  price: number
  isFeatured: boolean
}

const statusColors: Record<string, string> = {
  PUBLISHED: 'bg-green-900/30 text-green-300 border-green-500/30',
  DRAFT: 'bg-yellow-900/30 text-yellow-300 border-yellow-500/30',
  CANCELLED: 'bg-red-900/30 text-red-300 border-red-500/30',
  COMPLETED: 'bg-white/10 text-white/50 border-white/10',
}

export default function AdminEventsPage() {
  const [events, setEvents] = useState<Event[]>([])
  const [total, setTotal] = useState(0)
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState('')

  const fetchEvents = useCallback(async () => {
    setLoading(true)
    try {
      const res = await fetch('/api/events?limit=50')
      const data = await res.json()
      setEvents(data.events ?? [])
      setTotal(data.total ?? 0)
    } catch {
      toast('Failed to load events', 'error')
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => { fetchEvents() }, [fetchEvents])

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this event?')) return
    try {
      const res = await fetch(`/api/events/${id}`, { method: 'DELETE' })
      if (res.ok) {
        toast('Event deleted', 'success')
        fetchEvents()
      } else {
        toast('Failed to delete event', 'error')
      }
    } catch {
      toast('Delete failed', 'error')
    }
  }

  const filtered = events.filter(e =>
    search === '' || `${e.title} ${e.category}`.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-display font-bold text-3xl text-white">Events</h1>
          <p className="text-white/40 text-sm mt-1">{total} total events</p>
        </div>
        <Link
          href="/admin/events/new"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full font-semibold text-white bg-gradient-to-r from-purple-700 to-purple-600 hover:shadow-glow-purple transition-all text-sm"
        >
          <Plus className="w-4 h-4" aria-hidden="true" />
          Create Event
        </Link>
      </div>

      {/* Filters */}
      <div className="flex gap-3">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30" aria-hidden="true" />
          <input
            type="search"
            placeholder="Search events..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 rounded-xl glass border border-white/20 text-white placeholder:text-white/30 focus:outline-none focus:ring-2 focus:ring-purple-500 text-sm"
            aria-label="Search events"
          />
        </div>
        <button onClick={fetchEvents} className="p-2.5 rounded-xl glass border border-white/20 text-white/60 hover:text-white transition-colors" aria-label="Refresh">
          <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
        </button>
      </div>

      {/* Events grid */}
      {loading ? (
        <div className="flex justify-center py-16">
          <span className="w-8 h-8 border-2 border-purple-500 border-t-transparent rounded-full animate-spin" aria-label="Loading" />
        </div>
      ) : filtered.length === 0 ? (
        <div className="glass rounded-2xl border border-white/10 p-12 text-center">
          <p className="text-white/30 mb-4">No events found</p>
          <Link href="/admin/events/new" className="text-gold-400 hover:text-gold-300 text-sm font-medium transition-colors">
            Create your first event →
          </Link>
        </div>
      ) : (
        <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-4">
          {filtered.map(event => (
            <div key={event.id} className="glass rounded-2xl border border-white/10 p-5 card-hover">
              <div className="flex items-start justify-between mb-3">
                <span className={`px-2 py-0.5 rounded-full text-xs font-medium border ${statusColors[event.status] ?? 'bg-white/10 text-white/50 border-white/10'}`}>
                  {event.status}
                </span>
                {event.isFeatured && (
                  <span className="text-xs text-gold-400 font-medium">★ Featured</span>
                )}
              </div>

              <h3 className="font-semibold text-white text-sm leading-snug mb-2 line-clamp-2">{event.title}</h3>

              <div className="flex flex-col gap-1.5 text-xs text-white/40 mb-4">
                <span className="flex items-center gap-1.5">
                  <Calendar className="w-3 h-3 text-gold-400/60" aria-hidden="true" />
                  {formatDate(event.startDate)}
                </span>
                <span className="flex items-center gap-1.5">
                  <MapPin className="w-3 h-3 text-gold-400/60" aria-hidden="true" />
                  {event.location}
                </span>
                <span className="flex items-center gap-1.5">
                  <Users className="w-3 h-3 text-gold-400/60" aria-hidden="true" />
                  {event.currentCount}{event.capacity ? `/${event.capacity}` : ''} registered
                </span>
              </div>

              <div className="flex items-center gap-2">
                <Link
                  href={`/admin/events/${event.id}/edit`}
                  className="flex-1 py-1.5 rounded-lg text-xs text-center font-medium glass border border-white/10 text-white/60 hover:text-white hover:border-purple-500/40 transition-all"
                  aria-label={`Edit event: ${event.title}`}
                >
                  <Edit2 className="w-3 h-3 inline mr-1" aria-hidden="true" />
                  Edit
                </Link>
                <Link
                  href={`/admin/registrations?eventId=${event.id}`}
                  className="flex-1 py-1.5 rounded-lg text-xs text-center font-medium glass border border-white/10 text-white/60 hover:text-white hover:border-gold-400/40 transition-all"
                >
                  Registrants
                </Link>
                <button
                  onClick={() => handleDelete(event.id)}
                  className="p-1.5 rounded-lg glass border border-white/10 text-red-400/60 hover:text-red-400 hover:border-red-500/40 transition-all"
                  aria-label={`Delete event: ${event.title}`}
                >
                  <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
