import Link from 'next/link'
import { ArrowRight } from 'lucide-react'

const stats = [
  { value: '500+', label: 'Members' },
  { value: '50+',  label: 'Events' },
  { value: '$120K', label: 'Scholarships' },
  { value: '10+',  label: 'Cities' },
]

export function HeroSection() {
  return (
    <section
      className="relative min-h-screen flex items-center overflow-hidden bg-white"
      aria-label="Hero section"
    >
      {/* Warm blush background shape — right half */}
      <div
        className="absolute right-0 top-0 h-full w-1/2 bg-rose-50"
        aria-hidden="true"
        style={{ clipPath: 'polygon(8% 0, 100% 0, 100% 100%, 0% 100%)' }}
      />

      {/* Decorative circle */}
      <div
        className="absolute right-[6%] top-1/2 -translate-y-1/2 w-72 h-72 lg:w-96 lg:h-96 rounded-full bg-rose-100 opacity-60"
        aria-hidden="true"
      />
      <div
        className="absolute right-[12%] top-1/2 -translate-y-1/2 w-48 h-48 lg:w-64 lg:h-64 rounded-full bg-rose-200 opacity-40"
        aria-hidden="true"
      />

      <div className="container-custom relative z-10 pt-20">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center min-h-[85vh] py-24">

          {/* Left — content */}
          <div className="animate-fade-up">
            {/* Eyebrow */}
            <p className="text-rose-700 font-semibold text-sm uppercase tracking-[0.2em] mb-8">
              A Registered Nonprofit Organization
            </p>

            {/* Headline */}
            <h1 className="font-display font-bold leading-[1.04] text-gray-900 mb-8"
                style={{ fontSize: 'clamp(3rem, 6vw, 5.5rem)' }}>
              Where Ambitious<br />
              <em className="text-rose-700 not-italic">Women Rise</em>
            </h1>

            {/* Subheading */}
            <p className="text-gray-500 leading-relaxed mb-12 max-w-xl"
               style={{ fontSize: 'clamp(1.05rem, 1.5vw, 1.25rem)' }}>
              HER Circle connects driven women — entrepreneurs, professionals, and leaders — who believe in the power of community, collaboration, and lifting each other up.
            </p>

            {/* CTAs */}
            <div className="flex flex-wrap gap-4 mb-16">
              <Link
                href="/auth/register"
                className="inline-flex items-center gap-3 px-9 py-4 rounded-full bg-rose-700 text-white font-semibold text-base hover:bg-rose-800 transition-colors shadow-sm"
              >
                Join HER Circle
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
              <Link
                href="/about"
                className="inline-flex items-center px-9 py-4 rounded-full border-2 border-gray-200 text-gray-700 font-semibold text-base hover:border-gray-300 hover:bg-gray-50 transition-all"
              >
                Our Story
              </Link>
            </div>

            {/* Stats row */}
            <div
              className="grid grid-cols-4 gap-0 border-t border-gray-100 pt-10"
              role="list"
              aria-label="Quick statistics"
            >
              {stats.map((s, i) => (
                <div
                  key={s.label}
                  role="listitem"
                  className={`pr-8 ${i > 0 ? 'pl-8 border-l border-gray-100' : ''}`}
                >
                  <div className="font-display font-bold text-2xl lg:text-3xl text-gray-900 mb-1">{s.value}</div>
                  <div className="text-gray-400 text-xs uppercase tracking-wider">{s.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Right — visual block */}
          <div className="hidden lg:flex flex-col gap-6 items-end justify-center animate-fade-in">
            {/* Pull quote card */}
            <div className="bg-white rounded-3xl shadow-lg p-10 max-w-sm w-full border border-gray-50">
              <div className="text-4xl text-rose-200 font-display leading-none mb-4">&ldquo;</div>
              <p className="text-gray-700 text-lg leading-relaxed font-medium mb-6">
                This community changed the trajectory of my business.
              </p>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-rose-400 to-rose-700 flex items-center justify-center text-white font-bold text-sm">
                  SJ
                </div>
                <div>
                  <div className="text-gray-900 text-sm font-semibold">Sarah Johnson</div>
                  <div className="text-gray-400 text-xs">Founder, Bloom Ventures</div>
                </div>
              </div>
            </div>

            {/* Stat card */}
            <div className="bg-rose-700 rounded-3xl p-8 max-w-xs w-full text-white">
              <div className="font-display font-bold text-5xl mb-2">95%</div>
              <div className="text-rose-200 text-sm font-medium">Member satisfaction rate</div>
            </div>

            {/* Tag row */}
            <div className="flex flex-wrap gap-2 max-w-sm justify-end">
              {['Mentorship', 'Leadership', 'Networking', 'Community', 'Growth'].map(tag => (
                <span key={tag} className="px-4 py-2 rounded-full bg-white border border-gray-100 text-gray-600 text-sm shadow-sm">
                  {tag}
                </span>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}
