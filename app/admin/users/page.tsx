import { prisma } from '@/lib/prisma'
import { UserRole } from '@prisma/client'
import { Users, Search } from 'lucide-react'
import { formatDate } from '@/lib/utils'

async function getUsers() {
  try {
    return await prisma.user.findMany({
      select: { id: true, name: true, email: true, role: true, isActive: true, organization: true, createdAt: true },
      orderBy: { createdAt: 'desc' },
      take: 100,
    })
  } catch {
    return []
  }
}

const roleColors: Record<UserRole, string> = {
  ADMIN: 'bg-gold-400/20 text-gold-400 border-gold-400/30',
  EVENT_COORDINATOR: 'bg-blue-900/30 text-blue-300 border-blue-500/30',
  USER: 'bg-purple-900/30 text-purple-300 border-purple-500/30',
  VISITOR: 'bg-white/10 text-white/50 border-white/10',
}

export default async function AdminUsersPage() {
  const users = await getUsers()

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-display font-bold text-3xl text-white">Users</h1>
          <p className="text-white/40 text-sm mt-1">{users.length} total users</p>
        </div>
      </div>

      {/* Search bar */}
      <div className="relative max-w-sm">
        <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30" aria-hidden="true" />
        <input
          type="search"
          placeholder="Search users..."
          className="w-full pl-10 pr-4 py-2.5 rounded-xl glass border border-white/20 text-white placeholder:text-white/30 focus:outline-none focus:ring-2 focus:ring-purple-500 text-sm"
          aria-label="Search users"
        />
      </div>

      {/* Table */}
      <div className="glass rounded-2xl border border-white/10 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full admin-table" aria-label="Users list">
            <thead>
              <tr>
                <th>Name</th>
                <th>Email</th>
                <th className="hidden md:table-cell">Organization</th>
                <th>Role</th>
                <th>Status</th>
                <th className="hidden lg:table-cell">Joined</th>
              </tr>
            </thead>
            <tbody>
              {users.length === 0 ? (
                <tr>
                  <td colSpan={6} className="text-center py-12 text-white/30 text-sm">No users found</td>
                </tr>
              ) : (
                users.map(u => (
                  <tr key={u.id}>
                    <td>
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-gradient-to-br from-purple-600 to-gold-400 flex items-center justify-center text-xs font-bold text-white shrink-0" aria-hidden="true">
                          {u.name?.[0]?.toUpperCase() ?? 'U'}
                        </div>
                        <span className="font-medium text-white text-sm">{u.name ?? '—'}</span>
                      </div>
                    </td>
                    <td>
                      <a href={`mailto:${u.email}`} className="text-gold-400/80 hover:text-gold-400 text-xs transition-colors">{u.email}</a>
                    </td>
                    <td className="hidden md:table-cell">
                      <span className="text-white/50 text-xs">{u.organization ?? '—'}</span>
                    </td>
                    <td>
                      <span className={`px-2 py-0.5 rounded-full text-xs font-medium border ${roleColors[u.role]}`}>
                        {u.role}
                      </span>
                    </td>
                    <td>
                      <span className={`px-2 py-0.5 rounded-full text-xs font-medium border ${u.isActive ? 'bg-green-900/30 text-green-300 border-green-500/30' : 'bg-red-900/30 text-red-300 border-red-500/30'}`}>
                        {u.isActive ? 'Active' : 'Inactive'}
                      </span>
                    </td>
                    <td className="hidden lg:table-cell">
                      <span className="text-white/40 text-xs">{formatDate(u.createdAt, 'MMM d, yyyy')}</span>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
