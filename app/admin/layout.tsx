import { redirect } from 'next/navigation'
import { auth } from '@/lib/auth'
import { AdminSidebar } from '@/components/admin/AdminSidebar'

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const session = await auth()

  if (!session) {
    redirect('/auth/login?callbackUrl=/admin')
  }

  if ((session.user as { role?: string })?.role !== 'ADMIN') {
    redirect('/?error=unauthorized')
  }

  return (
    <div className="min-h-screen bg-[#050010] flex">
      <AdminSidebar />
      <main className="flex-1 lg:ml-64 p-6 lg:p-8 pt-20 lg:pt-8">
        {children}
      </main>
    </div>
  )
}
