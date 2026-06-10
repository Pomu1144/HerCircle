'use client'

import { useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { signOut } from 'next-auth/react'
import {
  LayoutDashboard, Calendar, Users, MessageSquare, BarChart3, Settings,
  LogOut, Menu, X, FileText, ChevronRight
} from 'lucide-react'
import { cn } from '@/lib/utils'

const navItems = [
  { href: '/admin', label: 'Dashboard', icon: LayoutDashboard, exact: true },
  { href: '/admin/events', label: 'Events', icon: Calendar },
  { href: '/admin/registrations', label: 'Registrations', icon: FileText },
  { href: '/admin/contacts', label: 'Contacts', icon: MessageSquare },
  { href: '/admin/users', label: 'Users', icon: Users },
  { href: '/admin/reports', label: 'Reports', icon: BarChart3 },
]

export function AdminSidebar() {
  const [open, setOpen] = useState(false)
  const pathname = usePathname()

  const isActive = (href: string, exact?: boolean) =>
    exact ? pathname === href : pathname.startsWith(href)

  return (
    <>
      {/* Mobile toggle */}
      <button
        className="lg:hidden fixed top-4 left-4 z-50 p-2.5 rounded-xl glass border border-white/10 text-white"
        onClick={() => setOpen(!open)}
        aria-label={open ? 'Close sidebar' : 'Open sidebar'}
        aria-expanded={open}
        aria-controls="admin-sidebar"
      >
        {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
      </button>

      {/* Overlay */}
      {open && (
        <div className="lg:hidden fixed inset-0 z-40 bg-black/60" onClick={() => setOpen(false)} aria-hidden="true" />
      )}

      {/* Sidebar */}
      <aside
        id="admin-sidebar"
        className={cn(
          'fixed left-0 top-0 h-full w-64 z-40 transition-transform duration-300 bg-[#080015] border-r border-white/10',
          open ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        )}
        aria-label="Admin navigation"
      >
        {/* Brand */}
        <div className="p-6 border-b border-white/10">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-gold-400 to-gold-500 flex items-center justify-center shadow-gold">
              <span className="text-purple-950 font-display font-bold text-xs">HC</span>
            </div>
            <div>
              <div className="font-display font-bold text-sm text-white">HER Circle</div>
              <div className="text-xs text-white/30">Admin Dashboard</div>
            </div>
          </Link>
        </div>

        {/* Navigation */}
        <nav className="p-4 flex-1" aria-label="Admin menu">
          <ul className="space-y-1" role="list">
            {navItems.map(({ href, label, icon: Icon, exact }) => (
              <li key={href}>
                <Link
                  href={href}
                  onClick={() => setOpen(false)}
                  className={cn(
                    'flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all group',
                    isActive(href, exact)
                      ? 'bg-purple-700/50 text-white border border-purple-500/30'
                      : 'text-white/50 hover:text-white hover:bg-white/5'
                  )}
                  aria-current={isActive(href, exact) ? 'page' : undefined}
                >
                  <Icon className={cn('w-4 h-4', isActive(href, exact) ? 'text-gold-400' : 'text-white/40 group-hover:text-white/70')} aria-hidden="true" />
                  {label}
                  {isActive(href, exact) && <ChevronRight className="w-3 h-3 ml-auto text-gold-400/60" aria-hidden="true" />}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        {/* Footer */}
        <div className="p-4 border-t border-white/10">
          <Link href="/admin/settings" className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-white/50 hover:text-white hover:bg-white/5 transition-all mb-1">
            <Settings className="w-4 h-4 text-white/40" aria-hidden="true" />
            Settings
          </Link>
          <button
            onClick={() => signOut({ callbackUrl: '/' })}
            className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-red-400/70 hover:text-red-400 hover:bg-red-900/20 transition-all"
          >
            <LogOut className="w-4 h-4" aria-hidden="true" />
            Sign Out
          </button>
        </div>
      </aside>
    </>
  )
}
