'use client'

import { useEffect, useState, useCallback } from 'react'
import { Search, Download, Filter, RefreshCw, Mail, Phone, Calendar, ChevronUp, ChevronDown } from 'lucide-react'
import { formatDate } from '@/lib/utils'
import { toast } from '@/components/ui/Toaster'

type Contact = {
  id: string
  firstName: string
  lastName: string
  email: string
  phone: string | null
  organization: string | null
  message: string
  eventInterest: string | null
  status: string
  notes: string | null
  createdAt: string
}

type SortField = 'createdAt' | 'firstName' | 'email' | 'status'
type SortDir = 'asc' | 'desc'

const statusColors: Record<string, string> = {
  NEW: 'bg-blue-900/30 text-blue-300 border-blue-500/30',
  IN_PROGRESS: 'bg-yellow-900/30 text-yellow-300 border-yellow-500/30',
  RESOLVED: 'bg-green-900/30 text-green-300 border-green-500/30',
  CLOSED: 'bg-white/10 text-white/50 border-white/10',
}

export default function AdminContactsPage() {
  const [contacts, setContacts] = useState<Contact[]>([])
  const [total, setTotal] = useState(0)
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState('')
  const [page, setPage] = useState(1)
  const [sortField, setSortField] = useState<SortField>('createdAt')
  const [sortDir, setSortDir] = useState<SortDir>('desc')
  const [selected, setSelected] = useState<Set<string>>(new Set())
  const [exporting, setExporting] = useState(false)

  const fetchContacts = useCallback(async () => {
    setLoading(true)
    try {
      const params = new URLSearchParams({
        page: String(page),
        limit: '20',
        ...(search && { search }),
        ...(statusFilter && { status: statusFilter }),
      })
      const res = await fetch(`/api/contact?${params}`)
      const data = await res.json()
      setContacts(data.submissions ?? [])
      setTotal(data.total ?? 0)
    } catch {
      toast('Failed to load contacts', 'error')
    } finally {
      setLoading(false)
    }
  }, [page, search, statusFilter])

  useEffect(() => { fetchContacts() }, [fetchContacts])

  const handleExport = async () => {
    setExporting(true)
    try {
      const res = await fetch('/api/admin/export/contacts')
      if (!res.ok) throw new Error()
      const blob = await res.blob()
      const url = URL.createObjectURL(blob)
      const a = document.createElement('a')
      a.href = url
      a.download = `hercircle-contacts-${new Date().toISOString().split('T')[0]}.xlsx`
      a.click()
      URL.revokeObjectURL(url)
      toast('Contacts exported successfully!', 'success')
    } catch {
      toast('Export failed. Please try again.', 'error')
    } finally {
      setExporting(false)
    }
  }

  const toggleSelect = (id: string) => {
    setSelected(prev => {
      const next = new Set(prev)
      next.has(id) ? next.delete(id) : next.add(id)
      return next
    })
  }

  const toggleSelectAll = () => {
    if (selected.size === contacts.length) {
      setSelected(new Set())
    } else {
      setSelected(new Set(contacts.map(c => c.id)))
    }
  }

  const handleSort = (field: SortField) => {
    if (sortField === field) {
      setSortDir(d => d === 'asc' ? 'desc' : 'asc')
    } else {
      setSortField(field)
      setSortDir('asc')
    }
  }

  const sorted = [...contacts].sort((a, b) => {
    const aVal = a[sortField] ?? ''
    const bVal = b[sortField] ?? ''
    const cmp = String(aVal).localeCompare(String(bVal))
    return sortDir === 'asc' ? cmp : -cmp
  })

  const SortIcon = ({ field }: { field: SortField }) => {
    if (sortField !== field) return null
    return sortDir === 'asc' ? <ChevronUp className="w-3 h-3" aria-hidden="true" /> : <ChevronDown className="w-3 h-3" aria-hidden="true" />
  }

  const pages = Math.ceil(total / 20)

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-display font-bold text-3xl text-white">Contact Submissions</h1>
          <p className="text-white/40 text-sm mt-1">{total} total submissions</p>
        </div>
        <button
          onClick={handleExport}
          disabled={exporting}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full font-semibold text-purple-950 bg-gradient-to-r from-gold-400 to-gold-300 hover:shadow-glow-gold transition-all disabled:opacity-60 text-sm"
          aria-label="Export contacts to Excel"
        >
          {exporting ? <span className="w-4 h-4 border-2 border-purple-950 border-t-transparent rounded-full animate-spin" aria-hidden="true" /> : <Download className="w-4 h-4" aria-hidden="true" />}
          Export to Excel
        </button>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30" aria-hidden="true" />
          <input
            type="search"
            placeholder="Search by name or email..."
            value={search}
            onChange={e => { setSearch(e.target.value); setPage(1) }}
            className="w-full pl-10 pr-4 py-2.5 rounded-xl glass border border-white/20 text-white placeholder:text-white/30 focus:outline-none focus:ring-2 focus:ring-purple-500 text-sm"
            aria-label="Search contacts"
          />
        </div>
        <select
          value={statusFilter}
          onChange={e => { setStatusFilter(e.target.value); setPage(1) }}
          className="px-4 py-2.5 rounded-xl glass border border-white/20 text-white text-sm focus:outline-none focus:ring-2 focus:ring-purple-500"
          aria-label="Filter by status"
        >
          <option value="">All Statuses</option>
          <option value="NEW">New</option>
          <option value="IN_PROGRESS">In Progress</option>
          <option value="RESOLVED">Resolved</option>
          <option value="CLOSED">Closed</option>
        </select>
        <button onClick={fetchContacts} className="p-2.5 rounded-xl glass border border-white/20 text-white/60 hover:text-white transition-colors" aria-label="Refresh contacts">
          <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
        </button>
      </div>

      {/* Bulk actions */}
      {selected.size > 0 && (
        <div className="flex items-center gap-3 px-4 py-3 rounded-xl bg-purple-900/30 border border-purple-500/30">
          <span className="text-white/70 text-sm">{selected.size} selected</span>
          <button className="text-xs text-red-400 hover:text-red-300 transition-colors font-medium">Delete Selected</button>
          <button className="text-xs text-green-400 hover:text-green-300 transition-colors font-medium">Mark Resolved</button>
        </div>
      )}

      {/* Table */}
      <div className="glass rounded-2xl border border-white/10 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full admin-table" aria-label="Contact submissions">
            <thead>
              <tr>
                <th className="w-10">
                  <input
                    type="checkbox"
                    checked={selected.size === contacts.length && contacts.length > 0}
                    onChange={toggleSelectAll}
                    className="accent-gold-400 w-4 h-4"
                    aria-label="Select all contacts"
                  />
                </th>
                <th>
                  <button onClick={() => handleSort('firstName')} className="flex items-center gap-1 hover:text-gold-400 transition-colors">
                    Name <SortIcon field="firstName" />
                  </button>
                </th>
                <th>
                  <button onClick={() => handleSort('email')} className="flex items-center gap-1 hover:text-gold-400 transition-colors">
                    Email <SortIcon field="email" />
                  </button>
                </th>
                <th className="hidden md:table-cell">Phone</th>
                <th className="hidden lg:table-cell">Organization</th>
                <th className="hidden lg:table-cell">Event Interest</th>
                <th>
                  <button onClick={() => handleSort('status')} className="flex items-center gap-1 hover:text-gold-400 transition-colors">
                    Status <SortIcon field="status" />
                  </button>
                </th>
                <th>
                  <button onClick={() => handleSort('createdAt')} className="flex items-center gap-1 hover:text-gold-400 transition-colors">
                    Date <SortIcon field="createdAt" />
                  </button>
                </th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr>
                  <td colSpan={8} className="text-center py-12 text-white/30">
                    <span className="inline-block w-6 h-6 border-2 border-purple-500 border-t-transparent rounded-full animate-spin" aria-hidden="true" />
                  </td>
                </tr>
              ) : sorted.length === 0 ? (
                <tr>
                  <td colSpan={8} className="text-center py-12 text-white/30 text-sm">No submissions found</td>
                </tr>
              ) : (
                sorted.map(c => (
                  <tr key={c.id}>
                    <td>
                      <input
                        type="checkbox"
                        checked={selected.has(c.id)}
                        onChange={() => toggleSelect(c.id)}
                        className="accent-gold-400 w-4 h-4"
                        aria-label={`Select ${c.firstName} ${c.lastName}`}
                      />
                    </td>
                    <td>
                      <div className="font-medium text-white">{c.firstName} {c.lastName}</div>
                    </td>
                    <td>
                      <a href={`mailto:${c.email}`} className="flex items-center gap-1 text-gold-400/80 hover:text-gold-400 transition-colors text-xs">
                        <Mail className="w-3 h-3" aria-hidden="true" />
                        {c.email}
                      </a>
                    </td>
                    <td className="hidden md:table-cell">
                      {c.phone ? (
                        <a href={`tel:${c.phone}`} className="flex items-center gap-1 text-white/60 hover:text-white text-xs transition-colors">
                          <Phone className="w-3 h-3" aria-hidden="true" />
                          {c.phone}
                        </a>
                      ) : <span className="text-white/20">—</span>}
                    </td>
                    <td className="hidden lg:table-cell">
                      <span className="text-white/60 text-xs">{c.organization ?? '—'}</span>
                    </td>
                    <td className="hidden lg:table-cell">
                      <span className="text-white/60 text-xs">{c.eventInterest ?? '—'}</span>
                    </td>
                    <td>
                      <span className={`px-2 py-0.5 rounded-full text-xs font-medium border ${statusColors[c.status] ?? 'bg-white/10 text-white/50 border-white/10'}`}>
                        {c.status}
                      </span>
                    </td>
                    <td>
                      <span className="flex items-center gap-1 text-white/40 text-xs">
                        <Calendar className="w-3 h-3" aria-hidden="true" />
                        {formatDate(c.createdAt, 'MMM d, yyyy')}
                      </span>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        {pages > 1 && (
          <div className="flex items-center justify-between px-5 py-3 border-t border-white/10">
            <span className="text-xs text-white/40">Page {page} of {pages}</span>
            <div className="flex gap-2">
              <button
                onClick={() => setPage(p => Math.max(1, p - 1))}
                disabled={page === 1}
                className="px-3 py-1.5 text-xs rounded-lg glass border border-white/10 text-white/60 hover:text-white disabled:opacity-30 transition-colors"
              >
                Previous
              </button>
              <button
                onClick={() => setPage(p => Math.min(pages, p + 1))}
                disabled={page === pages}
                className="px-3 py-1.5 text-xs rounded-lg glass border border-white/10 text-white/60 hover:text-white disabled:opacity-30 transition-colors"
              >
                Next
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
