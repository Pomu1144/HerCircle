'use client'

import { useEffect, useState, useCallback } from 'react'
import { Search, Download, RefreshCw, Calendar, Mail } from 'lucide-react'
import { formatDate } from '@/lib/utils'
import { toast } from '@/components/ui/Toaster'

type Registration = {
  id: string
  firstName: string
  lastName: string
  email: string
  phone: string | null
  organization: string | null
  notes: string | null
  status: string
  createdAt: string
  event: { title: string }
}

const statusColors: Record<string, string> = {
  REGISTERED: 'bg-green-900/30 text-green-300 border-green-500/30',
  WAITLISTED: 'bg-yellow-900/30 text-yellow-300 border-yellow-500/30',
  CANCELLED: 'bg-red-900/30 text-red-300 border-red-500/30',
  ATTENDED: 'bg-purple-900/30 text-purple-300 border-purple-500/30',
}

export default function AdminRegistrationsPage() {
  const [registrations, setRegistrations] = useState<Registration[]>([])
  const [total, setTotal] = useState(0)
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState('')
  const [page, setPage] = useState(1)
  const [exporting, setExporting] = useState(false)

  const fetchRegistrations = useCallback(async () => {
    setLoading(true)
    try {
      const params = new URLSearchParams({ page: String(page), limit: '20' })
      const res = await fetch(`/api/registrations?${params}`)
      const data = await res.json()
      setRegistrations(data.registrations ?? [])
      setTotal(data.total ?? 0)
    } catch {
      toast('Failed to load registrations', 'error')
    } finally {
      setLoading(false)
    }
  }, [page])

  useEffect(() => { fetchRegistrations() }, [fetchRegistrations])

  const handleExport = async () => {
    setExporting(true)
    try {
      const res = await fetch('/api/admin/export/registrations')
      if (!res.ok) throw new Error()
      const blob = await res.blob()
      const url = URL.createObjectURL(blob)
      const a = document.createElement('a')
      a.href = url
      a.download = `hercircle-registrations-${new Date().toISOString().split('T')[0]}.xlsx`
      a.click()
      URL.revokeObjectURL(url)
      toast('Registrations exported!', 'success')
    } catch {
      toast('Export failed. Please try again.', 'error')
    } finally {
      setExporting(false)
    }
  }

  const filtered = registrations.filter(r =>
    search === '' || `${r.firstName} ${r.lastName} ${r.email}`.toLowerCase().includes(search.toLowerCase())
  )
  const pages = Math.ceil(total / 20)

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-display font-bold text-3xl text-white">Event Registrations</h1>
          <p className="text-white/40 text-sm mt-1">{total} total registrations</p>
        </div>
        <button
          onClick={handleExport}
          disabled={exporting}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full font-semibold text-purple-950 bg-gradient-to-r from-gold-400 to-gold-300 hover:shadow-glow-gold transition-all disabled:opacity-60 text-sm"
          aria-label="Export registrations to Excel"
        >
          {exporting ? <span className="w-4 h-4 border-2 border-purple-950 border-t-transparent rounded-full animate-spin" aria-hidden="true" /> : <Download className="w-4 h-4" aria-hidden="true" />}
          Export to Excel
        </button>
      </div>

      {/* Filters */}
      <div className="flex gap-3">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30" aria-hidden="true" />
          <input
            type="search"
            placeholder="Search registrants..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 rounded-xl glass border border-white/20 text-white placeholder:text-white/30 focus:outline-none focus:ring-2 focus:ring-purple-500 text-sm"
            aria-label="Search registrations"
          />
        </div>
        <button onClick={fetchRegistrations} className="p-2.5 rounded-xl glass border border-white/20 text-white/60 hover:text-white transition-colors" aria-label="Refresh">
          <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
        </button>
      </div>

      {/* Table */}
      <div className="glass rounded-2xl border border-white/10 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full admin-table" aria-label="Event registrations">
            <thead>
              <tr>
                <th>Name</th>
                <th>Email</th>
                <th className="hidden md:table-cell">Phone</th>
                <th>Event</th>
                <th>Status</th>
                <th>Registered</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr>
                  <td colSpan={6} className="text-center py-12">
                    <span className="inline-block w-6 h-6 border-2 border-purple-500 border-t-transparent rounded-full animate-spin" aria-hidden="true" />
                  </td>
                </tr>
              ) : filtered.length === 0 ? (
                <tr>
                  <td colSpan={6} className="text-center py-12 text-white/30 text-sm">No registrations found</td>
                </tr>
              ) : (
                filtered.map(r => (
                  <tr key={r.id}>
                    <td>
                      <div className="font-medium text-white">{r.firstName} {r.lastName}</div>
                      {r.organization && <div className="text-white/40 text-xs">{r.organization}</div>}
                    </td>
                    <td>
                      <a href={`mailto:${r.email}`} className="flex items-center gap-1 text-gold-400/80 hover:text-gold-400 text-xs transition-colors">
                        <Mail className="w-3 h-3" aria-hidden="true" />
                        {r.email}
                      </a>
                    </td>
                    <td className="hidden md:table-cell">
                      <span className="text-white/50 text-xs">{r.phone ?? '—'}</span>
                    </td>
                    <td>
                      <span className="text-white/70 text-xs line-clamp-1 max-w-[180px]">{r.event.title}</span>
                    </td>
                    <td>
                      <span className={`px-2 py-0.5 rounded-full text-xs font-medium border ${statusColors[r.status] ?? 'bg-white/10 text-white/50 border-white/10'}`}>
                        {r.status}
                      </span>
                    </td>
                    <td>
                      <span className="flex items-center gap-1 text-white/40 text-xs">
                        <Calendar className="w-3 h-3" aria-hidden="true" />
                        {formatDate(r.createdAt, 'MMM d, yyyy')}
                      </span>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {pages > 1 && (
          <div className="flex items-center justify-between px-5 py-3 border-t border-white/10">
            <span className="text-xs text-white/40">Page {page} of {pages}</span>
            <div className="flex gap-2">
              <button onClick={() => setPage(p => Math.max(1, p - 1))} disabled={page === 1} className="px-3 py-1.5 text-xs rounded-lg glass border border-white/10 text-white/60 hover:text-white disabled:opacity-30">Previous</button>
              <button onClick={() => setPage(p => Math.min(pages, p + 1))} disabled={page === pages} className="px-3 py-1.5 text-xs rounded-lg glass border border-white/10 text-white/60 hover:text-white disabled:opacity-30">Next</button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
