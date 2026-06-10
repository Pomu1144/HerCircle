'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { signIn } from 'next-auth/react'
import { Eye, EyeOff, UserPlus, CheckCircle } from 'lucide-react'
import { toast } from '@/components/ui/Toaster'

export default function RegisterPage() {
  const router = useRouter()
  const [form, setForm] = useState({ name: '', email: '', password: '', confirmPassword: '' })
  const [showPassword, setShowPassword] = useState(false)
  const [loading, setLoading] = useState(false)

  const passwordStrength = () => {
    const p = form.password
    if (p.length === 0) return 0
    let score = 0
    if (p.length >= 8) score++
    if (/[A-Z]/.test(p)) score++
    if (/[0-9]/.test(p)) score++
    if (/[^A-Za-z0-9]/.test(p)) score++
    return score
  }

  const strength = passwordStrength()
  const strengthLabel = ['', 'Weak', 'Fair', 'Good', 'Strong'][strength]
  const strengthColor = ['', 'bg-red-500', 'bg-yellow-500', 'bg-blue-500', 'bg-green-500'][strength]

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (form.password !== form.confirmPassword) {
      toast('Passwords do not match', 'error')
      return
    }
    if (form.password.length < 8) {
      toast('Password must be at least 8 characters', 'error')
      return
    }
    setLoading(true)
    try {
      const res = await fetch('/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: form.name, email: form.email, password: form.password }),
      })
      const data = await res.json()
      if (!res.ok) {
        toast(data.error ?? 'Registration failed. Please try again.', 'error')
        return
      }
      // Auto sign-in after registration
      const signInResult = await signIn('credentials', {
        email: form.email,
        password: form.password,
        redirect: false,
      })
      if (signInResult?.error) {
        toast('Account created! Please sign in.', 'success')
        router.push('/auth/login')
      } else {
        toast('Welcome to HER Circle! 🎉', 'success')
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
    <div className="min-h-screen bg-[#0a0015] flex items-center justify-center px-4 py-10">
      <div className="absolute inset-0 bg-hero-gradient" aria-hidden="true" />
      <div className="absolute top-1/3 right-1/4 w-96 h-96 bg-purple-700/15 rounded-full blur-[100px]" aria-hidden="true" />

      <div className="relative z-10 w-full max-w-md">
        <div className="text-center mb-8">
          <Link href="/" className="inline-flex items-center gap-2 mb-6" aria-label="HER Circle">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-gold-400 to-gold-500 flex items-center justify-center shadow-gold">
              <span className="text-purple-950 font-display font-bold">HC</span>
            </div>
            <span className="font-display font-bold text-2xl">
              <span className="text-gradient-gold">HER</span>
              <span className="text-white/90 ml-1">Circle</span>
            </span>
          </Link>
          <h1 className="font-display font-bold text-3xl text-white mb-2">Join HER Circle</h1>
          <p className="text-white/50 text-sm">Create your account and start your journey</p>
        </div>

        <div className="glass rounded-2xl p-8 border border-white/10">
          <form onSubmit={handleSubmit} className="space-y-4" noValidate>
            <div>
              <label htmlFor="name" className="block text-white/60 text-xs font-medium mb-1.5">Full Name</label>
              <input id="name" className="input-dark" placeholder="Jane Smith" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} required autoComplete="name" />
            </div>

            <div>
              <label htmlFor="email" className="block text-white/60 text-xs font-medium mb-1.5">Email Address</label>
              <input id="email" type="email" className="input-dark" placeholder="jane@example.com" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} required autoComplete="email" />
            </div>

            <div>
              <label htmlFor="password" className="block text-white/60 text-xs font-medium mb-1.5">Password</label>
              <div className="relative">
                <input id="password" type={showPassword ? 'text' : 'password'} className="input-dark pr-11" placeholder="At least 8 characters" value={form.password} onChange={e => setForm({ ...form, password: e.target.value })} required autoComplete="new-password" />
                <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-3 top-1/2 -translate-y-1/2 text-white/40 hover:text-white/70 transition-colors" aria-label={showPassword ? 'Hide password' : 'Show password'}>
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
              {form.password && (
                <div className="mt-2">
                  <div className="flex gap-1 mb-1">
                    {[1, 2, 3, 4].map(i => (
                      <div key={i} className={`h-1 flex-1 rounded-full transition-colors ${i <= strength ? strengthColor : 'bg-white/10'}`} />
                    ))}
                  </div>
                  <p className="text-xs text-white/40">{strengthLabel} password</p>
                </div>
              )}
            </div>

            <div>
              <label htmlFor="confirmPassword" className="block text-white/60 text-xs font-medium mb-1.5">Confirm Password</label>
              <div className="relative">
                <input id="confirmPassword" type="password" className="input-dark pr-10" placeholder="Repeat password" value={form.confirmPassword} onChange={e => setForm({ ...form, confirmPassword: e.target.value })} required autoComplete="new-password" />
                {form.confirmPassword && form.password === form.confirmPassword && (
                  <CheckCircle className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-green-400" aria-hidden="true" />
                )}
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full mt-2 inline-flex items-center justify-center gap-2 py-3.5 rounded-full font-semibold text-purple-950 bg-gradient-to-r from-gold-400 to-gold-300 hover:shadow-glow-gold hover:-translate-y-0.5 transition-all disabled:opacity-50 shadow-gold"
            >
              {loading ? (
                <span className="w-4 h-4 border-2 border-purple-950 border-t-transparent rounded-full animate-spin" aria-hidden="true" />
              ) : (
                <UserPlus className="w-4 h-4" aria-hidden="true" />
              )}
              Create Account
            </button>

            <p className="text-xs text-white/30 text-center leading-relaxed">
              By joining, you agree to our{' '}
              <Link href="/terms" className="text-gold-400/70 hover:text-gold-400 underline">Terms of Service</Link>{' '}
              and{' '}
              <Link href="/privacy" className="text-gold-400/70 hover:text-gold-400 underline">Privacy Policy</Link>.
            </p>
          </form>
        </div>

        <p className="text-center text-white/40 text-sm mt-6">
          Already have an account?{' '}
          <Link href="/auth/login" className="text-gold-400 hover:text-gold-300 font-medium transition-colors">
            Sign In
          </Link>
        </p>
      </div>
    </div>
  )
}
