import Link from 'next/link'
import { ArrowRight } from 'lucide-react'

export function CTASection() {
  return (
    <section className="bg-gray-900 py-40" aria-label="Call to action">
      <div className="container-custom">
        <div className="max-w-3xl mx-auto text-center">

          <p className="text-rose-400 font-semibold text-sm uppercase tracking-[0.2em] mb-8">
            Your Journey Starts Here
          </p>

          <h2 className="font-display font-bold text-white leading-tight mb-8"
              style={{ fontSize: 'clamp(2.5rem, 5vw, 4rem)' }}>
            Ready to Join a Community of{' '}
            <em className="text-rose-400 not-italic">Extraordinary Women?</em>
          </h2>

          <p className="text-gray-400 leading-relaxed mb-14"
             style={{ fontSize: 'clamp(1rem, 1.5vw, 1.2rem)' }}>
            Connect with ambitious women who are building businesses, pursuing careers, and creating meaningful impact. Your seat at the table is waiting.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-5">
            <Link
              href="/auth/register"
              className="group inline-flex items-center gap-3 px-10 py-5 rounded-full bg-rose-600 text-white font-semibold text-base hover:bg-rose-700 transition-colors"
            >
              Become a Member
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" aria-hidden="true" />
            </Link>
            <Link
              href="/support"
              className="inline-flex items-center px-10 py-5 rounded-full border-2 border-white/25 text-white font-semibold text-base hover:border-white/50 hover:bg-white/5 transition-all"
            >
              Support Our Mission
            </Link>
          </div>

        </div>
      </div>
    </section>
  )
}
