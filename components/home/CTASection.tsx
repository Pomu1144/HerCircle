import Link from 'next/link'
import { ArrowRight, Heart } from 'lucide-react'

export function CTASection() {
  return (
    <section className="py-24 relative overflow-hidden" aria-label="Call to action">
      <div className="absolute inset-0 bg-gradient-to-br from-purple-900/40 via-[#1a0533] to-[#0a0015]" aria-hidden="true" />
      <div className="absolute inset-0" style={{ backgroundImage: 'radial-gradient(ellipse at 50% 50%, rgba(75,29,149,0.3) 0%, transparent 70%)' }} aria-hidden="true" />

      <div className="container-custom relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass border border-gold-400/30 text-gold-400 text-sm font-medium mb-8">
            <Heart className="w-4 h-4" aria-hidden="true" />
            Your Journey Starts Here
          </div>

          <h2 className="font-display font-bold text-4xl md:text-6xl text-white mb-6 leading-tight">
            Ready to Join a Community of{' '}
            <span className="text-gradient-gold italic">Extraordinary Women?</span>
          </h2>

          <p className="text-white/60 text-lg md:text-xl mb-10 max-w-2xl mx-auto leading-relaxed">
            Connect with ambitious women who are building businesses, pursuing careers, and creating meaningful impact. Your seat at the table is waiting.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/auth/register"
              className="group inline-flex items-center gap-2 px-10 py-4 rounded-full font-semibold text-purple-950 bg-gradient-to-r from-gold-400 to-gold-300 hover:shadow-glow-gold hover:-translate-y-1 transition-all duration-300 text-base shadow-gold"
            >
              Become a Member
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" aria-hidden="true" />
            </Link>
            <Link
              href="/support"
              className="inline-flex items-center gap-2 px-10 py-4 rounded-full font-semibold text-white border-2 border-white/20 hover:border-purple-500/60 hover:bg-purple-900/30 transition-all duration-300 text-base"
            >
              Support Our Mission
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
