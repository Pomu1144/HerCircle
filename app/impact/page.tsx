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
    color: 'from-rose-600 to-rose-800',
  },
  {
    name: 'Fatima Al-Hassan',
    achievement: 'Transitioned from corporate banking to social entrepreneurship',
    impact: 'Founded a microfinance organization serving 200+ women',
    initials: 'FA',
    color: 'from-amber-500 to-amber-700',
  },
  {
    name: 'Lisa Park',
    achievement: 'Secured board seat at Fortune 500 company',
    impact: 'Now mentors 15 women annually through our leadership program',
    initials: 'LP',
    color: 'from-teal-600 to-rose-700',
  },
]

export default function ImpactPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero */}
      <section className="relative pt-40 pb-28 bg-gradient-to-br from-rose-50 to-amber-50/30" aria-label="Impact hero">
        <div className="container-custom text-center">
          <p className="text-rose-700 text-sm font-semibold uppercase tracking-widest mb-4">Measuring What Matters</p>
          <h1 className="font-display font-bold text-5xl md:text-7xl text-gray-900 mb-6">
            Our <span className="text-rose-700 italic">Impact</span>
          </h1>
          <p className="text-gray-600 text-xl max-w-3xl mx-auto leading-relaxed">
            Every metric tells a story of a woman who grew, connected, and succeeded. Here is the tangible difference HER Circle makes.
          </p>
        </div>
      </section>

      {/* Metrics grid */}
      <section className="py-32 bg-white" aria-label="Impact metrics">
        <div className="container-custom">
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {metrics.map(({ icon: Icon, value, label, change, period }) => (
              <div key={label} className="bg-white border border-gray-100 rounded-2xl shadow-sm hover:shadow-md transition-shadow p-8 group">
                <div className="flex items-start justify-between mb-5">
                  <div className="w-12 h-12 rounded-xl bg-rose-50 flex items-center justify-center">
                    <Icon className="w-6 h-6 text-rose-700" aria-hidden="true" />
                  </div>
                  <span className="text-green-700 text-sm font-semibold bg-green-50 border border-green-100 px-2 py-1 rounded-lg">
                    {change}
                  </span>
                </div>
                <div className="font-display font-bold text-4xl text-rose-700 mb-1">{value}</div>
                <div className="text-gray-900 font-semibold mb-1">{label}</div>
                <div className="text-gray-400 text-xs">{period}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Annual Report CTA */}
      <section className="py-28 bg-gray-50" aria-label="Annual report">
        <div className="container-custom max-w-2xl mx-auto text-center">
          <BarChart3 className="w-12 h-12 text-rose-700 mx-auto mb-5" aria-hidden="true" />
          <h2 className="font-display font-bold text-3xl text-gray-900 mb-4">2024 Annual Impact Report</h2>
          <p className="text-gray-500 mb-7">
            Our comprehensive report details every initiative, achievement, and community milestone from the past year.
          </p>
          <button
            className="inline-flex items-center gap-2 px-8 py-4 rounded-full font-semibold text-white bg-rose-700 hover:bg-rose-800 transition-colors"
            aria-label="Download 2024 Annual Report (PDF)"
          >
            <Download className="w-5 h-5" aria-hidden="true" />
            Download Report (PDF)
          </button>
        </div>
      </section>

      {/* Success stories */}
      <section className="py-32 bg-white" aria-label="Member success stories">
        <div className="container-custom">
          <div className="text-center mb-20">
            <p className="text-rose-700 text-sm font-semibold uppercase tracking-widest mb-3">Real Lives, Real Change</p>
            <h2 className="font-display font-bold text-4xl md:text-5xl text-gray-900">
              Member <span className="text-rose-700 italic">Success Stories</span>
            </h2>
          </div>
          <div className="grid md:grid-cols-3 gap-7">
            {stories.map(({ name, achievement, impact, initials, color }) => (
              <div key={name} className="bg-white border border-gray-100 rounded-2xl shadow-sm hover:shadow-md transition-shadow p-8">
                <div className={`w-16 h-16 rounded-full bg-gradient-to-br ${color} flex items-center justify-center text-white font-display font-bold text-xl mb-5`} aria-hidden="true">
                  {initials}
                </div>
                <h3 className="font-semibold text-gray-900 text-lg mb-2">{name}</h3>
                <p className="text-rose-700 text-sm mb-3">{achievement}</p>
                <div className="border-t border-gray-100 pt-3">
                  <p className="text-gray-500 text-sm leading-relaxed">
                    <span className="text-green-700 font-medium">Impact: </span>{impact}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-32 bg-gray-50" aria-label="Community testimonials">
        <div className="container-custom max-w-4xl">
          <div className="text-center mb-16">
            <h2 className="font-display font-bold text-4xl text-gray-900">
              What Our <span className="text-rose-700 italic">Members Say</span>
            </h2>
          </div>
          <div className="grid md:grid-cols-2 gap-6">
            {[
              { text: 'HER Circle gave me the network and confidence to quit my 9-to-5 and launch my consulting firm. 6 months later, I\'m fully booked.', name: 'Andrea M.', title: 'Marketing Consultant' },
              { text: 'The mentorship program was genuinely life-changing. My mentor connected me with investors who funded my health-tech startup.', name: 'Nadia K.', title: 'Health Tech Founder' },
              { text: 'I found my business partner, my accountability coach, and my best friend — all through HER Circle. This community is irreplaceable.', name: 'Simone T.', title: 'E-Commerce Entrepreneur' },
              { text: 'The leadership workshops gave me the tools to negotiate a 40% salary increase and a promotion to VP. This community changes lives.', name: 'Rachel D.', title: 'VP of Operations' },
            ].map(({ text, name, title }) => (
              <div key={name} className="bg-white border border-gray-100 rounded-2xl shadow-sm p-7">
                <p className="text-gray-600 text-sm leading-relaxed mb-5 italic">&ldquo;{text}&rdquo;</p>
                <div>
                  <div className="text-gray-900 font-semibold text-sm">{name}</div>
                  <div className="text-rose-700 text-xs">{title}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
