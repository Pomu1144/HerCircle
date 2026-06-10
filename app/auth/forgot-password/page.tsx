'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Mail, ArrowLeft, Send, CheckCircle } from 'lucide-react'
import { toast } from '@/components/ui/Toaster'

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState('')
  const [loading, setLoading] = useState(false)
  const [sent, setSent] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    await new Promise(r => setTimeout(r, 1200))
    setSent(true)
    toast('Reset link sent! Check your inbox.', 'success')
    setLoading(false)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-rose-50 via-white to-amber-50/30 flex items-center justify-center px-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <Link href="/" className="inline-flex items-center gap-2 mb-6" aria-label="HER Circle">
            <div className="w-10 h-10 rounded-full bg-rose-700 flex items-center justify-center">
              <span className="text-white font-display font-bold">HC</span>
            </div>
            <span className="font-display font-bold text-2xl">
              <span className="text-rose-700">HER</span>
              <span className="text-gray-900 ml-1">Circle</span>
            </span>
          </Link>
          <h1 className="font-display font-bold text-3xl text-gray-900 mb-2">Reset Password</h1>
          <p className="text-gray-500 text-sm">Enter your email and we&apos;ll send you a reset link</p>
        </div>

        <div className="bg-white border border-gray-100 rounded-2xl shadow-sm p-8">
          {sent ? (
            <div className="text-center py-6">
              <div className="w-16 h-16 rounded-full bg-green-50 border border-green-200 flex items-center justify-center mx-auto mb-5">
                <CheckCircle className="w-8 h-8 text-green-600" aria-hidden="true" />
              </div>
              <h2 className="font-semibold text-gray-900 text-lg mb-3">Check Your Email</h2>
              <p className="text-gray-500 text-sm mb-6">
                We sent a password reset link to <span className="text-rose-700">{email}</span>. Check your inbox and follow the instructions.
              </p>
              <Link href="/auth/login" className="text-rose-700 hover:text-rose-800 text-sm font-medium transition-colors">
                ← Back to Sign In
              </Link>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5" noValidate>
              <div>
                <label htmlFor="email" className="block text-gray-600 text-xs font-medium mb-1.5">Email Address</label>
                <div className="relative">
                  <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" aria-hidden="true" />
                  <input
                    id="email"
                    type="email"
                    className="input-light pl-10"
                    placeholder="jane@example.com"
                    value={email}
                    onChange={e => setEmail(e.target.value)}
                    required
                    autoComplete="email"
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full inline-flex items-center justify-center gap-2 py-3.5 rounded-full font-semibold text-white bg-rose-700 hover:bg-rose-800 transition-colors disabled:opacity-50"
              >
                {loading ? (
                  <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" aria-hidden="true" />
                ) : (
                  <Send className="w-4 h-4" aria-hidden="true" />
                )}
                Send Reset Link
              </button>
            </form>
          )}
        </div>

        <p className="text-center text-gray-500 text-sm mt-6">
          <Link href="/auth/login" className="inline-flex items-center gap-1 text-rose-700 hover:text-rose-800 transition-colors">
            <ArrowLeft className="w-3 h-3" aria-hidden="true" />
            Back to Sign In
          </Link>
        </p>
      </div>
    </div>
  )
}
