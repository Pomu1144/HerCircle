import { prisma } from '@/lib/prisma'
import { BarChart3, TrendingUp, Users, Calendar, MessageSquare, Bell, Mail } from 'lucide-react'

async function getReportData() {
  try {
    const [totalUsers, activeEvents, newContacts, totalRegistrations, newsletterSubs, totalEvents] = await Promise.all([
      prisma.user.count(),
      prisma.event.count({ where: { status: 'PUBLISHED' } }),
      prisma.contactSubmission.count({ where: { status: 'NEW' } }),
      prisma.eventRegistration.count(),
      prisma.newsletterSubscriber.count({ where: { isActive: true } }),
      prisma.event.count(),
    ])

    const registrationsByStatus = await prisma.eventRegistration.groupBy({
      by: ['status'],
      _count: { status: true },
    })

    const contactsByStatus = await prisma.contactSubmission.groupBy({
      by: ['status'],
      _count: { status: true },
    })

    return { totalUsers, activeEvents, newContacts, totalRegistrations, newsletterSubs, totalEvents, registrationsByStatus, contactsByStatus }
  } catch {
    return {
      totalUsers: 0, activeEvents: 0, newContacts: 0, totalRegistrations: 0,
      newsletterSubs: 0, totalEvents: 0, registrationsByStatus: [], contactsByStatus: [],
    }
  }
}

export default async function AdminReportsPage() {
  const data = await getReportData()

  const metrics = [
    { icon: Users, label: 'Total Members', value: data.totalUsers, color: 'text-purple-400' },
    { icon: Calendar, label: 'Total Events', value: data.totalEvents, color: 'text-gold-400' },
    { icon: Calendar, label: 'Active Events', value: data.activeEvents, color: 'text-green-400' },
    { icon: Bell, label: 'Total Registrations', value: data.totalRegistrations, color: 'text-blue-400' },
    { icon: MessageSquare, label: 'New Contacts', value: data.newContacts, color: 'text-pink-400' },
    { icon: Mail, label: 'Newsletter Subscribers', value: data.newsletterSubs, color: 'text-teal-400' },
  ]

  return (
    <div className="space-y-8">
      <div>
        <h1 className="font-display font-bold text-3xl text-white mb-1">Reports & Analytics</h1>
        <p className="text-white/40 text-sm">Platform-wide metrics and insights</p>
      </div>

      {/* Overview metrics */}
      <div className="grid grid-cols-2 lg:grid-cols-3 gap-4" role="list" aria-label="Analytics overview">
        {metrics.map(({ icon: Icon, label, value, color }) => (
          <div key={label} className="glass rounded-2xl p-6 border border-white/10" role="listitem">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-9 h-9 rounded-xl bg-white/5 flex items-center justify-center">
                <Icon className={`w-5 h-5 ${color}`} aria-hidden="true" />
              </div>
              <span className="text-white/50 text-sm">{label}</span>
            </div>
            <div className="font-display font-bold text-4xl text-white">{value.toLocaleString()}</div>
          </div>
        ))}
      </div>

      {/* Registrations by status */}
      <div className="grid md:grid-cols-2 gap-6">
        <div className="glass rounded-2xl p-7 border border-white/10">
          <h2 className="font-semibold text-white mb-5">Registrations by Status</h2>
          <div className="space-y-3">
            {data.registrationsByStatus.length === 0 ? (
              <p className="text-white/30 text-sm">No registration data yet</p>
            ) : (
              data.registrationsByStatus.map(({ status, _count }) => {
                const pct = data.totalRegistrations > 0
                  ? Math.round((_count.status / data.totalRegistrations) * 100)
                  : 0
                return (
                  <div key={status}>
                    <div className="flex justify-between text-sm mb-1">
                      <span className="text-white/70">{status}</span>
                      <span className="text-white font-medium">{_count.status} ({pct}%)</span>
                    </div>
                    <div className="h-2 rounded-full bg-white/10 overflow-hidden">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-purple-600 to-gold-400"
                        style={{ width: `${pct}%` }}
                        role="progressbar"
                        aria-valuenow={pct}
                        aria-valuemin={0}
                        aria-valuemax={100}
                        aria-label={`${status}: ${pct}%`}
                      />
                    </div>
                  </div>
                )
              })
            )}
          </div>
        </div>

        <div className="glass rounded-2xl p-7 border border-white/10">
          <h2 className="font-semibold text-white mb-5">Contact Submissions by Status</h2>
          <div className="space-y-3">
            {data.contactsByStatus.length === 0 ? (
              <p className="text-white/30 text-sm">No contact submission data yet</p>
            ) : (
              data.contactsByStatus.map(({ status, _count }) => {
                const total = data.contactsByStatus.reduce((a, b) => a + b._count.status, 0)
                const pct = total > 0 ? Math.round((_count.status / total) * 100) : 0
                return (
                  <div key={status}>
                    <div className="flex justify-between text-sm mb-1">
                      <span className="text-white/70">{status}</span>
                      <span className="text-white font-medium">{_count.status} ({pct}%)</span>
                    </div>
                    <div className="h-2 rounded-full bg-white/10 overflow-hidden">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-gold-400 to-gold-600"
                        style={{ width: `${pct}%` }}
                        role="progressbar"
                        aria-valuenow={pct}
                        aria-valuemin={0}
                        aria-valuemax={100}
                        aria-label={`${status}: ${pct}%`}
                      />
                    </div>
                  </div>
                )
              })
            )}
          </div>
        </div>
      </div>

      {/* Growth summary */}
      <div className="glass rounded-2xl p-7 border border-white/10">
        <div className="flex items-center gap-3 mb-5">
          <TrendingUp className="w-5 h-5 text-gold-400" aria-hidden="true" />
          <h2 className="font-semibold text-white">Platform Summary</h2>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {[
            { label: 'Avg. registrations per event', value: data.totalEvents > 0 ? Math.round(data.totalRegistrations / data.totalEvents) : 0 },
            { label: 'Pending review contacts', value: data.newContacts },
            { label: 'Newsletter growth', value: data.newsletterSubs },
            { label: 'Active programs', value: '10+' },
          ].map(({ label, value }) => (
            <div key={label} className="text-center">
              <div className="font-display font-bold text-3xl text-gradient-gold mb-1">{value}</div>
              <div className="text-white/40 text-xs">{label}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
