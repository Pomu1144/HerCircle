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
    badge: 'Most Popular',
  },
  {
    icon: Award,
    title: 'Leadership Accelerator',
    category: 'Leadership',
    description: 'An intensive 8-week leadership development program designed to sharpen decision-making, communication, and strategic thinking skills.',
    impact: '150+ leaders developed',
    features: ['Executive coaching', 'Leadership assessments', 'Peer learning groups', 'Real-world projects'],
    badge: 'Featured',
  },
  {
    icon: Briefcase,
    title: 'Business Launch Incubator',
    category: 'Entrepreneurship',
    description: 'A structured 12-week incubator program for women looking to launch or scale their businesses with expert guidance.',
    impact: '75+ businesses launched',
    features: ['Business planning workshops', 'Investor pitch training', 'Legal & financial guidance', 'Pitch day showcase'],
    badge: null,
  },
  {
    icon: BookOpen,
    title: 'Professional Skills Academy',
    category: 'Education',
    description: 'Monthly workshops and masterclasses covering negotiation, public speaking, personal branding, digital marketing, and more.',
    impact: '500+ workshop completions',
    features: ['Monthly workshops', 'Online library access', 'Guest expert speakers', 'Certification tracks'],
    badge: 'New',
  },
  {
    icon: Globe,
    title: 'Community Circles',
    category: 'Community',
    description: 'Local chapter-based circles that meet monthly to network, share resources, support each other, and take community action.',
    impact: 'Active in 10+ cities',
    features: ['Monthly in-person meetups', 'Online community platform', 'Resource sharing', 'Local partnerships'],
    badge: null,
  },
  {
    icon: Lightbulb,
    title: 'Scholarship Program',
    category: 'Scholarship',
    description: 'Financial support for ambitious women pursuing education, professional certifications, or entrepreneurial ventures.',
    impact: '$120K+ awarded',
    features: ['Annual scholarship cycle', 'Multiple award categories', 'Application support', 'Alumni network'],
    badge: null,
  },
]

const categoryColors: Record<string, string> = {
  Mentorship: 'bg-rose-100 text-rose-700',
  Leadership: 'bg-blue-100 text-blue-700',
  Entrepreneurship: 'bg-orange-100 text-orange-700',
  Education: 'bg-pink-100 text-pink-700',
  Community: 'bg-teal-100 text-teal-700',
  Scholarship: 'bg-amber-100 text-amber-700',
}

export default function ProgramsPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero */}
      <section className="relative pt-40 pb-28 bg-gradient-to-br from-rose-50 to-amber-50/30" aria-label="Programs hero">
        <div className="container-custom text-center">
          <p className="text-rose-700 text-sm font-semibold uppercase tracking-widest mb-4">Invest In Yourself</p>
          <h1 className="font-display font-bold text-5xl md:text-7xl text-gray-900 mb-6">
            Our <span className="text-rose-700 italic">Programs</span>
          </h1>
          <p className="text-gray-600 text-xl max-w-3xl mx-auto leading-relaxed">
            Transformative programs designed to accelerate your growth, expand your capabilities, and connect you with the right people.
          </p>
        </div>
      </section>

      {/* Programs grid */}
      <section className="py-32 bg-white" aria-label="Program listings">
        <div className="container-custom">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-7">
            {programs.map(({ icon: Icon, title, category, description, impact, features, badge }) => (
              <div key={title} className="bg-white border border-gray-100 rounded-2xl shadow-sm hover:shadow-md transition-shadow p-8 group relative flex flex-col">
                {badge && (
                  <span className="absolute top-4 right-4 px-2.5 py-1 rounded-full text-xs font-semibold bg-rose-50 text-rose-700 border border-rose-100">
                    {badge}
                  </span>
                )}
                <div className="w-12 h-12 rounded-xl bg-rose-50 flex items-center justify-center mb-5">
                  <Icon className="w-6 h-6 text-rose-700" aria-hidden="true" />
                </div>
                <span className={`text-xs font-semibold uppercase tracking-wider mb-2 ${categoryColors[category] ?? 'bg-gray-100 text-gray-600'} px-2.5 py-1 rounded-full self-start`}>{category}</span>
                <h3 className="font-display font-bold text-xl text-gray-900 mb-3 group-hover:text-rose-700 transition-colors mt-2">{title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed mb-5 flex-1">{description}</p>

                <div className="space-y-2 mb-5">
                  {features.map(f => (
                    <div key={f} className="flex items-center gap-2 text-xs text-gray-600">
                      <CheckCircle className="w-3.5 h-3.5 text-rose-700 shrink-0" aria-hidden="true" />
                      {f}
                    </div>
                  ))}
                </div>

                <div className="border-t border-gray-100 pt-4 flex items-center justify-between">
                  <span className="text-amber-700 text-xs font-medium">{impact}</span>
                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-1 text-xs text-gray-500 hover:text-rose-700 transition-colors font-medium"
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
      <section className="py-32 bg-gray-50" id="volunteer" aria-label="Volunteer opportunities">
        <div className="container-custom max-w-3xl mx-auto text-center">
          <p className="text-rose-700 text-sm font-semibold uppercase tracking-widest mb-4">Give Back</p>
          <h2 className="font-display font-bold text-4xl md:text-5xl text-gray-900 mb-6">
            Volunteer with <span className="text-rose-700 italic">HER Circle</span>
          </h2>
          <p className="text-gray-600 text-lg mb-9">
            Share your expertise and help other women grow. We have volunteer opportunities in mentoring, event support, workshops, and more.
          </p>
          <Link
            href="/support#volunteer"
            className="inline-flex items-center gap-2 px-10 py-4 rounded-full font-semibold text-white bg-rose-700 hover:bg-rose-800 transition-colors text-base"
          >
            Become a Volunteer
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>
      </section>
    </div>
  )
}
