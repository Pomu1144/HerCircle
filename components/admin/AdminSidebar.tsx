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
        className="lg:hidden fixed top-4 left-4 z-50 p-2.5 rounded-xl bg-white border border-gray-200 shadow-sm text-gray-700"
        onClick={() => setOpen(!open)}
        aria-label={open ? 'Close sidebar' : 'Open sidebar'}
        aria-expanded={open}
        aria-controls="admin-sidebar"
      >
        {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
      </button>

      {/* Overlay */}
      {open && (
        <div className="lg:hidden fixed inset-0 z-40 bg-black/30" onClick={() => setOpen(false)} aria-hidden="true" />
      )}

      {/* Sidebar */}
      <aside
        id="admin-sidebar"
        className={cn(
          'fixed left-0 top-0 h-full w-64 z-40 transition-transform duration-300 bg-white border-r border-gray-100',
          open ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        )}
        aria-label="Admin navigation"
      >
        {/* Brand */}
        <div className="p-6 border-b border-gray-100">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-rose-700 flex items-center justify-center">
              <span className="text-white font-display font-bold text-xs">HC</span>
            </div>
            <div>
              <div className="font-display font-bold text-sm text-gray-900">HER Circle</div>
              <div className="text-xs text-gray-400">Admin Dashboard</div>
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
                      ? 'bg-rose-50 text-rose-700 border border-rose-100'
                      : 'text-gray-500 hover:text-gray-900 hover:bg-gray-50'
                  )}
                  aria-current={isActive(href, exact) ? 'page' : undefined}
                >
                  <Icon className={cn('w-4 h-4', isActive(href, exact) ? 'text-rose-700' : 'text-gray-400 group-hover:text-gray-600')} aria-hidden="true" />
                  {label}
                  {isActive(href, exact) && <ChevronRight className="w-3 h-3 ml-auto text-rose-400" aria-hidden="true" />}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        {/* Footer */}
        <div className="p-4 border-t border-gray-100">
          <Link href="/admin/settings" className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-gray-500 hover:text-gray-900 hover:bg-gray-50 transition-all mb-1">
            <Settings className="w-4 h-4 text-gray-400" aria-hidden="true" />
            Settings
          </Link>
          <button
            onClick={() => signOut({ callbackUrl: '/' })}
            className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-red-600 hover:text-red-700 hover:bg-red-50 transition-all"
          >
            <LogOut className="w-4 h-4" aria-hidden="true" />
            Sign Out
          </button>
        </div>
      </aside>
    </>
  )
}
