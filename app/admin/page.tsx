import { prisma } from '@/lib/prisma'
import { Users, Calendar, MessageSquare, Bell, TrendingUp, UserPlus } from 'lucide-react'
import Link from 'next/link'

async function getStats() {
  try {
    const [users, events, contacts, registrations, newsletter] = await Promise.all([
      prisma.user.count(),
      prisma.event.count({ where: { status: 'PUBLISHED' } }),
      prisma.contactSubmission.count({ where: { status: 'NEW' } }),
      prisma.eventRegistration.count(),
      prisma.newsletterSubscriber.count({ where: { isActive: true } }),
    ])
    return { users, events, contacts, registrations, newsletter }
  } catch {
    return { users: 0, events: 0, contacts: 0, registrations: 0, newsletter: 0 }
  }
}

async function getRecentContacts() {
  try {
    return await prisma.contactSubmission.findMany({
      orderBy: { createdAt: 'desc' },
      take: 5,
    })
  } catch {
    return []
  }
}

async function getRecentRegistrations() {
  try {
    return await prisma.eventRegistration.findMany({
      include: { event: { select: { title: true } } },
      orderBy: { createdAt: 'desc' },
      take: 5,
    })
  } catch {
    return []
  }
}

export default async function AdminDashboard() {
  const [stats, recentContacts, recentRegistrations] = await Promise.all([
    getStats(),
    getRecentContacts(),
    getRecentRegistrations(),
  ])

  const statCards = [
    { icon: Users, label: 'Total Users', value: stats.users, href: '/admin/users', change: '+12%', color: 'from-purple-600/20 to-purple-900/5', border: 'border-purple-500/30' },
    { icon: Calendar, label: 'Active Events', value: stats.events, href: '/admin/events', change: '+3', color: 'from-gold-400/10 to-transparent', border: 'border-gold-400/30' },
    { icon: MessageSquare, label: 'New Contacts', value: stats.contacts, href: '/admin/contacts', change: 'Needs review', color: 'from-blue-600/10 to-transparent', border: 'border-blue-500/30' },
    { icon: Bell, label: 'Registrations', value: stats.registrations, href: '/admin/registrations', change: '+28%', color: 'from-teal-600/10 to-transparent', border: 'border-teal-500/30' },
    { icon: TrendingUp, label: 'Newsletter Subs', value: stats.newsletter, href: '#', change: '+15%', color: 'from-pink-600/10 to-transparent', border: 'border-pink-500/30' },
    { icon: UserPlus, label: 'New Today', value: 0, href: '/admin/users', change: '—', color: 'from-white/5 to-transparent', border: 'border-white/10' },
  ]

  return (
    <div className="space-y-8">
      <div>
        <h1 className="font-display font-bold text-3xl text-white mb-1">Dashboard</h1>
        <p className="text-white/40 text-sm">Welcome back. Here&apos;s what&apos;s happening at HER Circle.</p>
      </div>

      {/* Stats grid */}
      <div className="grid grid-cols-2 lg:grid-cols-3 gap-4" role="list" aria-label="Dashboard statistics">
        {statCards.map(({ icon: Icon, label, value, href, change, color, border }) => (
          <Link
            key={label}
            href={href}
            className={`glass rounded-2xl p-6 border ${border} bg-gradient-to-br ${color} card-hover block`}
            role="listitem"
            aria-label={`${label}: ${value}`}
          >
            <div className="flex items-start justify-between mb-4">
              <div className="w-10 h-10 rounded-xl bg-purple-800/50 flex items-center justify-center">
                <Icon className="w-5 h-5 text-gold-400" aria-hidden="true" />
              </div>
              <span className="text-xs text-white/40 font-medium">{change}</span>
            </div>
            <div className="font-display font-bold text-3xl text-white mb-1">{value.toLocaleString()}</div>
            <div className="text-white/50 text-sm">{label}</div>
          </Link>
        ))}
      </div>

      {/* Recent activity */}
      <div className="grid lg:grid-cols-2 gap-6">
        {/* Recent contacts */}
        <div className="glass rounded-2xl border border-white/10 overflow-hidden">
          <div className="flex items-center justify-between p-5 border-b border-white/10">
            <h2 className="font-semibold text-white">Recent Contact Submissions</h2>
            <Link href="/admin/contacts" className="text-xs text-gold-400 hover:text-gold-300 transition-colors">
              View all →
            </Link>
          </div>
          <div className="divide-y divide-white/5">
            {recentContacts.length === 0 ? (
              <p className="p-5 text-white/30 text-sm text-center">No submissions yet</p>
            ) : (
              recentContacts.map(c => (
                <div key={c.id} className="p-4 hover:bg-white/5 transition-colors">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <div className="text-white text-sm font-medium">{c.firstName} {c.lastName}</div>
                      <div className="text-white/40 text-xs mt-0.5">{c.email}</div>
                    </div>
                    <span className={`px-2 py-0.5 rounded-full text-xs font-medium border shrink-0 ${c.status === 'NEW' ? 'bg-blue-900/30 text-blue-300 border-blue-500/30' : c.status === 'RESOLVED' ? 'bg-green-900/30 text-green-300 border-green-500/30' : 'bg-white/10 text-white/50 border-white/10'}`}>
                      {c.status}
                    </span>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Recent registrations */}
        <div className="glass rounded-2xl border border-white/10 overflow-hidden">
          <div className="flex items-center justify-between p-5 border-b border-white/10">
            <h2 className="font-semibold text-white">Recent Registrations</h2>
            <Link href="/admin/registrations" className="text-xs text-gold-400 hover:text-gold-300 transition-colors">
              View all →
            </Link>
          </div>
          <div className="divide-y divide-white/5">
            {recentRegistrations.length === 0 ? (
              <p className="p-5 text-white/30 text-sm text-center">No registrations yet</p>
            ) : (
              recentRegistrations.map(r => (
                <div key={r.id} className="p-4 hover:bg-white/5 transition-colors">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <div className="text-white text-sm font-medium">{r.firstName} {r.lastName}</div>
                      <div className="text-white/40 text-xs mt-0.5 truncate max-w-[200px]">{r.event.title}</div>
                    </div>
                    <span className={`px-2 py-0.5 rounded-full text-xs font-medium border shrink-0 ${r.status === 'REGISTERED' ? 'bg-green-900/30 text-green-300 border-green-500/30' : r.status === 'WAITLISTED' ? 'bg-yellow-900/30 text-yellow-300 border-yellow-500/30' : 'bg-white/10 text-white/50 border-white/10'}`}>
                      {r.status}
                    </span>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>

      {/* Quick actions */}
      <div className="glass rounded-2xl p-6 border border-white/10">
        <h2 className="font-semibold text-white mb-4">Quick Actions</h2>
        <div className="flex flex-wrap gap-3">
          {[
            { href: '/admin/events/new', label: '+ Create Event' },
            { href: '/admin/contacts', label: 'Review Contacts' },
            { href: '/admin/registrations', label: 'View Registrations' },
            { href: '/admin/users', label: 'Manage Users' },
            { href: '/admin/reports', label: 'View Reports' },
          ].map(({ href, label }) => (
            <Link key={href} href={href} className="px-4 py-2 rounded-full text-sm font-medium glass border border-white/10 text-white/70 hover:text-white hover:border-gold-400/30 transition-all">
              {label}
            </Link>
          ))}
        </div>
      </div>
    </div>
  )
}
