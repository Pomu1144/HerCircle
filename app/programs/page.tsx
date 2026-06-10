import type { Metadata } from 'next'
import Link from 'next/link'
import { BookOpen, Users, Award, Briefcase, Lightbulb, Globe, ArrowRight, CheckCircle } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Programs',
  description: 'Explore HER Circle\'s empowerment programs — from mentorship to leadership development and entrepreneurship.',
}

const programs = [
  {
    icon: Users,
    title: 'Mentorship Program',
    category: 'Mentorship',
    description: 'Our flagship 6-month mentorship program pairs emerging women leaders with experienced executives and entrepreneurs.',
    impact: '200+ mentorship pairs formed',
    features: ['1-on-1 expert mentors', '6-month structured program', 'Monthly group sessions', 'Career development tools'],
    color: 'from-purple-600/20 to-purple-900/5',
    border: 'border-purple-500/30',
    badge: 'Most Popular',
  },
  {
    icon: Award,
    title: 'Leadership Accelerator',
    category: 'Leadership',
    description: 'An intensive 8-week leadership development program designed to sharpen decision-making, communication, and strategic thinking skills.',
    impact: '150+ leaders developed',
    features: ['Executive coaching', 'Leadership assessments', 'Peer learning groups', 'Real-world projects'],
    color: 'from-gold-400/10 to-gold-400/5',
    border: 'border-gold-400/30',
    badge: 'Featured',
  },
  {
    icon: Briefcase,
    title: 'Business Launch Incubator',
    category: 'Entrepreneurship',
    description: 'A structured 12-week incubator program for women looking to launch or scale their businesses with expert guidance.',
    impact: '75+ businesses launched',
    features: ['Business planning workshops', 'Investor pitch training', 'Legal & financial guidance', 'Pitch day showcase'],
    color: 'from-teal-600/10 to-purple-900/5',
    border: 'border-teal-500/30',
    badge: null,
  },
  {
    icon: BookOpen,
    title: 'Professional Skills Academy',
    category: 'Education',
    description: 'Monthly workshops and masterclasses covering negotiation, public speaking, personal branding, digital marketing, and more.',
    impact: '500+ workshop completions',
    features: ['Monthly workshops', 'Online library access', 'Guest expert speakers', 'Certification tracks'],
    color: 'from-pink-600/10 to-purple-900/5',
    border: 'border-pink-500/30',
    badge: 'New',
  },
  {
    icon: Globe,
    title: 'Community Circles',
    category: 'Community',
    description: 'Local chapter-based circles that meet monthly to network, share resources, support each other, and take community action.',
    impact: 'Active in 10+ cities',
    features: ['Monthly in-person meetups', 'Online community platform', 'Resource sharing', 'Local partnerships'],
    color: 'from-purple-600/10 to-transparent',
    border: 'border-white/10',
    badge: null,
  },
  {
    icon: Lightbulb,
    title: 'Scholarship Program',
    category: 'Scholarship',
    description: 'Financial support for ambitious women pursuing education, professional certifications, or entrepreneurial ventures.',
    impact: '$120K+ awarded',
    features: ['Annual scholarship cycle', 'Multiple award categories', 'Application support', 'Alumni network'],
    color: 'from-yellow-600/10 to-gold-400/5',
    border: 'border-yellow-500/30',
    badge: null,
  },
]

export default function ProgramsPage() {
  return (
    <div className="min-h-screen bg-[#0a0015]">
      {/* Hero */}
      <section className="relative pt-32 pb-20 overflow-hidden" aria-label="Programs hero">
        <div className="absolute inset-0 bg-hero-gradient" aria-hidden="true" />
        <div className="container-custom relative z-10 text-center">
          <p className="text-gold-400 text-sm font-semibold uppercase tracking-widest mb-4">Invest In Yourself</p>
          <h1 className="font-display font-bold text-5xl md:text-7xl text-white mb-6">
            Our <span className="text-gradient-gold italic">Programs</span>
          </h1>
          <p className="text-white/60 text-xl max-w-3xl mx-auto leading-relaxed">
            Transformative programs designed to accelerate your growth, expand your capabilities, and connect you with the right people.
          </p>
        </div>
      </section>

      {/* Programs grid */}
      <section className="py-20 relative" aria-label="Program listings">
        <div className="container-custom">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-7">
            {programs.map(({ icon: Icon, title, category, description, impact, features, color, border, badge }) => (
              <div key={title} className={`glass rounded-2xl border ${border} bg-gradient-to-br ${color} p-8 card-hover group relative flex flex-col`}>
                {badge && (
                  <span className="absolute top-4 right-4 px-2.5 py-1 rounded-full text-xs font-semibold bg-gold-400/20 text-gold-400 border border-gold-400/30">
                    {badge}
                  </span>
                )}
                <div className="w-12 h-12 rounded-xl bg-purple-800/50 flex items-center justify-center mb-5 group-hover:bg-gold-400/10 transition-colors">
                  <Icon className="w-6 h-6 text-gold-400" aria-hidden="true" />
                </div>
                <span className="text-xs font-semibold text-purple-300 uppercase tracking-wider mb-2">{category}</span>
                <h3 className="font-display font-bold text-xl text-white mb-3 group-hover:text-gold-400 transition-colors">{title}</h3>
                <p className="text-white/50 text-sm leading-relaxed mb-5 flex-1">{description}</p>

                <div className="space-y-2 mb-5">
                  {features.map(f => (
                    <div key={f} className="flex items-center gap-2 text-xs text-white/60">
                      <CheckCircle className="w-3.5 h-3.5 text-gold-400 shrink-0" aria-hidden="true" />
                      {f}
                    </div>
                  ))}
                </div>

                <div className="border-t border-white/10 pt-4 flex items-center justify-between">
                  <span className="text-gold-400/80 text-xs font-medium">{impact}</span>
                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-1 text-xs text-white/60 hover:text-gold-400 transition-colors font-medium"
                    aria-label={`Apply for ${title}`}
                  >
                    Apply <ArrowRight className="w-3 h-3" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Volunteer CTA */}
      <section className="py-20 relative" id="volunteer" aria-label="Volunteer opportunities">
        <div className="absolute inset-0 bg-gradient-to-b from-[#0a0015] to-[#1a0533]" aria-hidden="true" />
        <div className="container-custom relative z-10 max-w-3xl mx-auto text-center">
          <p className="text-gold-400 text-sm font-semibold uppercase tracking-widest mb-4">Give Back</p>
          <h2 className="font-display font-bold text-4xl md:text-5xl text-white mb-6">
            Volunteer with <span className="text-gradient-gold italic">HER Circle</span>
          </h2>
          <p className="text-white/60 text-lg mb-9">
            Share your expertise and help other women grow. We have volunteer opportunities in mentoring, event support, workshops, and more.
          </p>
          <Link
            href="/support#volunteer"
            className="inline-flex items-center gap-2 px-10 py-4 rounded-full font-semibold text-purple-950 bg-gradient-to-r from-gold-400 to-gold-300 hover:shadow-glow-gold hover:-translate-y-1 transition-all duration-300 text-base shadow-gold"
          >
            Become a Volunteer
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>
      </section>
    </div>
  )
}
