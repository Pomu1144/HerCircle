import type { Metadata } from 'next'
import { TrendingUp, Users, Calendar, Award, Download, BarChart3, Globe, Heart } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Our Impact',
  description: 'See the real-world impact HER Circle has made in women\'s lives — metrics, stories, and community achievements.',
}

const metrics = [
  { icon: Users, value: '500+', label: 'Active Members', change: '+40%', period: 'year over year' },
  { icon: Calendar, value: '50+', label: 'Events Hosted', change: '+60%', period: 'vs last year' },
  { icon: Heart, value: '$120K', label: 'Scholarships Awarded', change: '+85%', period: 'total to date' },
  { icon: Globe, value: '10+', label: 'Cities Reached', change: '+150%', period: 'since founding' },
  { icon: Award, value: '200+', label: 'Businesses Supported', change: '+55%', period: 'this year' },
  { icon: TrendingUp, value: '95%', label: 'Member Satisfaction', change: '+3%', period: 'from last survey' },
]

const stories = [
  {
    name: 'Keisha Brown',
    achievement: 'Launched her tech startup after mentorship through HER Circle',
    impact: 'Now employs 12 women and raised $500K in seed funding',
    initials: 'KB',
    color: 'from-purple-600 to-purple-800',
  },
  {
    name: 'Fatima Al-Hassan',
    achievement: 'Transitioned from corporate banking to social entrepreneurship',
    impact: 'Founded a microfinance organization serving 200+ women',
    initials: 'FA',
    color: 'from-gold-400 to-gold-600',
  },
  {
    name: 'Lisa Park',
    achievement: 'Secured board seat at Fortune 500 company',
    impact: 'Now mentors 15 women annually through our leadership program',
    initials: 'LP',
    color: 'from-teal-600 to-purple-700',
  },
]

export default function ImpactPage() {
  return (
    <div className="min-h-screen bg-[#0a0015]">
      {/* Hero */}
      <section className="relative pt-32 pb-20 overflow-hidden" aria-label="Impact hero">
        <div className="absolute inset-0 bg-hero-gradient" aria-hidden="true" />
        <div className="container-custom relative z-10 text-center">
          <p className="text-gold-400 text-sm font-semibold uppercase tracking-widest mb-4">Measuring What Matters</p>
          <h1 className="font-display font-bold text-5xl md:text-7xl text-white mb-6">
            Our <span className="text-gradient-gold italic">Impact</span>
          </h1>
          <p className="text-white/60 text-xl max-w-3xl mx-auto leading-relaxed">
            Every metric tells a story of a woman who grew, connected, and succeeded. Here is the tangible difference HER Circle makes.
          </p>
        </div>
      </section>

      {/* Metrics grid */}
      <section className="py-20 relative" aria-label="Impact metrics">
        <div className="container-custom">
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {metrics.map(({ icon: Icon, value, label, change, period }) => (
              <div key={label} className="glass rounded-2xl p-8 border border-white/10 card-hover group">
                <div className="flex items-start justify-between mb-5">
                  <div className="w-12 h-12 rounded-xl bg-purple-800/50 flex items-center justify-center group-hover:bg-gold-400/10 transition-colors">
                    <Icon className="w-6 h-6 text-gold-400" aria-hidden="true" />
                  </div>
                  <span className="text-green-400 text-sm font-semibold glass px-2 py-1 rounded-lg border border-green-500/20">
                    {change}
                  </span>
                </div>
                <div className="font-display font-bold text-4xl text-gradient-gold mb-1">{value}</div>
                <div className="text-white font-semibold mb-1">{label}</div>
                <div className="text-white/40 text-xs">{period}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Annual Report CTA */}
      <section className="py-16 relative" aria-label="Annual report">
        <div className="absolute inset-0 bg-gradient-to-r from-purple-900/20 via-[#1a0533] to-purple-900/20" aria-hidden="true" />
        <div className="container-custom relative z-10 max-w-2xl mx-auto text-center">
          <BarChart3 className="w-12 h-12 text-gold-400 mx-auto mb-5" aria-hidden="true" />
          <h2 className="font-display font-bold text-3xl text-white mb-4">2024 Annual Impact Report</h2>
          <p className="text-white/50 mb-7">
            Our comprehensive report details every initiative, achievement, and community milestone from the past year.
          </p>
          <button
            className="inline-flex items-center gap-2 px-8 py-4 rounded-full font-semibold text-purple-950 bg-gradient-to-r from-gold-400 to-gold-300 hover:shadow-glow-gold hover:-translate-y-1 transition-all duration-300 shadow-gold"
            aria-label="Download 2024 Annual Report (PDF)"
          >
            <Download className="w-5 h-5" aria-hidden="true" />
            Download Report (PDF)
          </button>
        </div>
      </section>

      {/* Success stories */}
      <section className="py-20 relative" aria-label="Member success stories">
        <div className="absolute inset-0 bg-gradient-to-b from-[#0a0015] to-[#1a0533]" aria-hidden="true" />
        <div className="container-custom relative z-10">
          <div className="text-center mb-14">
            <p className="text-gold-400 text-sm font-semibold uppercase tracking-widest mb-3">Real Lives, Real Change</p>
            <h2 className="font-display font-bold text-4xl md:text-5xl text-white">
              Member <span className="text-gradient-gold italic">Success Stories</span>
            </h2>
          </div>
          <div className="grid md:grid-cols-3 gap-7">
            {stories.map(({ name, achievement, impact, initials, color }) => (
              <div key={name} className="glass rounded-2xl p-8 border border-white/10 card-hover">
                <div className={`w-16 h-16 rounded-full bg-gradient-to-br ${color} flex items-center justify-center text-white font-display font-bold text-xl mb-5`} aria-hidden="true">
                  {initials}
                </div>
                <h3 className="font-semibold text-white text-lg mb-2">{name}</h3>
                <p className="text-gold-400/80 text-sm mb-3">{achievement}</p>
                <div className="border-t border-white/10 pt-3">
                  <p className="text-white/50 text-sm leading-relaxed">
                    <span className="text-green-400 font-medium">Impact: </span>{impact}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 relative" aria-label="Community testimonials">
        <div className="container-custom max-w-4xl">
          <div className="text-center mb-12">
            <h2 className="font-display font-bold text-4xl text-white">
              What Our <span className="text-gradient-gold italic">Members Say</span>
            </h2>
          </div>
          <div className="grid md:grid-cols-2 gap-6">
            {[
              { text: 'HER Circle gave me the network and confidence to quit my 9-to-5 and launch my consulting firm. 6 months later, I\'m fully booked.', name: 'Andrea M.', title: 'Marketing Consultant' },
              { text: 'The mentorship program was genuinely life-changing. My mentor connected me with investors who funded my health-tech startup.', name: 'Nadia K.', title: 'Health Tech Founder' },
              { text: 'I found my business partner, my accountability coach, and my best friend — all through HER Circle. This community is irreplaceable.', name: 'Simone T.', title: 'E-Commerce Entrepreneur' },
              { text: 'The leadership workshops gave me the tools to negotiate a 40% salary increase and a promotion to VP. This community changes lives.', name: 'Rachel D.', title: 'VP of Operations' },
            ].map(({ text, name, title }) => (
              <div key={name} className="glass rounded-2xl p-7 border border-white/10">
                <p className="text-white/70 text-sm leading-relaxed mb-5 italic">&ldquo;{text}&rdquo;</p>
                <div>
                  <div className="text-white font-semibold text-sm">{name}</div>
                  <div className="text-gold-400/70 text-xs">{title}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
