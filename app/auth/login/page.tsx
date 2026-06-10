'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { signIn } from 'next-auth/react'
import { Eye, EyeOff, LogIn } from 'lucide-react'
import { toast } from '@/components/ui/Toaster'

export default function LoginPage() {
  const router = useRouter()
  const [form, setForm] = useState({ email: '', password: '' })
  const [showPassword, setShowPassword] = useState(false)
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    try {
      const result = await signIn('credentials', {
        email: form.email,
        password: form.password,
        redirect: false,
      })
      if (result?.error) {
        toast('Invalid email or password. Please try again.', 'error')
      } else {
        toast('Welcome back!', 'success')
        router.push('/')
        router.refresh()
      }
    } catch {
      toast('Something went wrong. Please try again.', 'error')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-[#0a0015] flex items-center justify-center px-4">
      <div className="absolute inset-0 bg-hero-gradient" aria-hidden="true" />
      <div className="absolute top-1/3 left-1/4 w-96 h-96 bg-purple-700/15 rounded-full blur-[100px]" aria-hidden="true" />
      <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-gold-400/8 rounded-full blur-[80px]" aria-hidden="true" />

      <div className="relative z-10 w-full max-w-md">
        <div className="text-center mb-8">
          <Link href="/" className="inline-flex items-center gap-2 mb-6" aria-label="HER Circle Home">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-gold-400 to-gold-500 flex items-center justify-center shadow-gold">
              <span className="text-purple-950 font-display font-bold">HC</span>
            </div>
            <span className="font-display font-bold text-2xl">
              <span className="text-gradient-gold">HER</span>
              <span className="text-white/90 ml-1">Circle</span>
            </span>
          </Link>
          <h1 className="font-display font-bold text-3xl text-white mb-2">Welcome Back</h1>
          <p className="text-white/50 text-sm">Sign in to your HER Circle account</p>
        </div>

        <div className="glass rounded-2xl p-8 border border-white/10">
          <form onSubmit={handleSubmit} className="space-y-5" noValidate>
            <div>
              <label htmlFor="email" className="block text-white/60 text-xs font-medium mb-1.5">Email Address</label>
              <input
                id="email"
                type="email"
                className="input-dark"
                placeholder="jane@example.com"
                value={form.email}
                onChange={e => setForm({ ...form, email: e.target.value })}
                required
                autoComplete="email"
              />
            </div>

            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label htmlFor="password" className="text-white/60 text-xs font-medium">Password</label>
                <Link href="/auth/forgot-password" className="text-xs text-gold-400/80 hover:text-gold-400 transition-colors">
                  Forgot password?
                </Link>
              </div>
              <div className="relative">
                <input
                  id="password"
                  type={showPassword ? 'text' : 'password'}
                  className="input-dark pr-11"
                  placeholder="••••••••"
                  value={form.password}
                  onChange={e => setForm({ ...form, password: e.target.value })}
                  required
                  autoComplete="current-password"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-white/40 hover:text-white/70 transition-colors"
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full inline-flex items-center justify-center gap-2 py-3.5 rounded-full font-semibold text-purple-950 bg-gradient-to-r from-gold-400 to-gold-300 hover:shadow-glow-gold hover:-translate-y-0.5 transition-all disabled:opacity-50 shadow-gold"
            >
              {loading ? (
                <span className="w-4 h-4 border-2 border-purple-950 border-t-transparent rounded-full animate-spin" aria-hidden="true" />
              ) : (
                <LogIn className="w-4 h-4" aria-hidden="true" />
              )}
              Sign In
            </button>
          </form>
        </div>

        <p className="text-center text-white/40 text-sm mt-6">
          Don&apos;t have an account?{' '}
          <Link href="/auth/register" className="text-gold-400 hover:text-gold-300 font-medium transition-colors">
            Join HER Circle
          </Link>
        </p>
      </div>
    </div>
  )
}
