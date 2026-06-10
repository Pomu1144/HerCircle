'use client'

import { useState } from 'react'
import { Heart, Users, CheckCircle, Calculator, Star } from 'lucide-react'
import { toast } from '@/components/ui/Toaster'

const donationTiers = [
  { amount: 25, label: 'Supporter', description: 'Helps fund one workshop session' },
  { amount: 50, label: 'Advocate', description: 'Sponsors a member for one month' },
  { amount: 100, label: 'Champion', description: 'Funds a full mentorship session' },
  { amount: 250, label: 'Leader', description: 'Supports our scholarship fund' },
  { amount: 500, label: 'Visionary', description: 'Sponsors a full event' },
  { amount: 1000, label: 'Founder\'s Circle', description: 'Underwrites a program for a month' },
]

const sponsorshipTiers = [
  { name: 'Bronze', amount: 1000, perks: ['Logo on website', '2 event tickets', 'Social media mention', 'Newsletter feature'] },
  { name: 'Silver', amount: 5000, perks: ['All Bronze perks', '5 event tickets', 'Speaking opportunity', 'Quarterly spotlight', 'Member newsletter ad'] },
  { name: 'Gold', amount: 10000, perks: ['All Silver perks', '10 event tickets', 'Named program sponsor', 'Annual gala table', 'Keynote opportunity', 'Custom partnership'] },
  { name: 'Platinum', amount: 25000, perks: ['All Gold perks', 'Unlimited tickets', 'Executive advisory seat', 'Premier brand placement', 'Custom impact report', 'Strategic partnership'] },
]

function ImpactCalculator() {
  const [amount, setAmount] = useState(100)

  const impact = [
    { threshold: 25, text: 'funds 1 workshop session' },
    { threshold: 50, text: 'sponsors 1 member for a month' },
    { threshold: 100, text: 'funds a full mentorship session' },
    { threshold: 250, text: 'contributes to our scholarship fund' },
    { threshold: 500, text: 'sponsors a full community event' },
    { threshold: 1000, text: 'underwrites an entire program for a month' },
  ]

  const currentImpact = [...impact].reverse().find(i => amount >= i.threshold) ?? impact[0]

  return (
    <div className="bg-white border border-gray-100 rounded-2xl shadow-sm p-8 max-w-lg mx-auto">
      <div className="flex items-center gap-3 mb-6">
        <Calculator className="w-6 h-6 text-rose-700" aria-hidden="true" />
        <h3 className="font-semibold text-gray-900 text-lg">Donation Impact Calculator</h3>
      </div>
      <label htmlFor="donation-amount" className="block text-gray-500 text-sm mb-3">
        Move the slider to see your impact
      </label>
      <input
        id="donation-amount"
        type="range"
        min="10"
        max="2000"
        value={amount}
        onChange={e => setAmount(Number(e.target.value))}
        className="w-full mb-4 accent-rose-700"
        aria-label="Donation amount slider"
      />
      <div className="flex items-center justify-between mb-6">
        <span className="text-gray-400 text-sm">$10</span>
        <span className="font-display font-bold text-3xl text-rose-700">${amount.toLocaleString()}</span>
        <span className="text-gray-400 text-sm">$2,000</span>
      </div>
      <div className="bg-rose-50 rounded-xl p-5 border border-rose-100 text-center">
        <p className="text-gray-500 text-sm">Your <span className="text-rose-700 font-semibold">${amount.toLocaleString()}</span> donation</p>
        <p className="text-gray-900 font-medium mt-1">{currentImpact.text}</p>
      </div>
    </div>
  )
}

export default function SupportPage() {
  const [donationType, setDonationType] = useState<'ONE_TIME' | 'MONTHLY'>('ONE_TIME')
  const [selectedAmount, setSelectedAmount] = useState<number | null>(100)
  const [customAmount, setCustomAmount] = useState('')
  const [volunteerForm, setVolunteerForm] = useState({ name: '', email: '', interest: '', message: '' })
  const [loading, setLoading] = useState(false)

  const handleVolunteerSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    await new Promise(r => setTimeout(r, 1000))
    toast('Thank you for volunteering! We\'ll be in touch soon.', 'success')
    setVolunteerForm({ name: '', email: '', interest: '', message: '' })
    setLoading(false)
  }

  return (
    <div className="min-h-screen bg-white">
      {/* Hero */}
      <section className="relative pt-40 pb-28 bg-gradient-to-br from-rose-50 to-amber-50/30" aria-label="Support us hero">
        <div className="container-custom text-center">
          <p className="text-rose-700 text-sm font-semibold uppercase tracking-widest mb-4">Make a Difference</p>
          <h1 className="font-display font-bold text-5xl md:text-7xl text-gray-900 mb-6">
            Support <span className="text-rose-700 italic">HER Circle</span>
          </h1>
          <p className="text-gray-600 text-xl max-w-3xl mx-auto leading-relaxed">
            Your support empowers ambitious women to build businesses, develop leadership skills, and create lasting impact in their communities.
          </p>
        </div>
      </section>

      {/* Donate */}
      <section className="py-32 bg-white" id="donate" aria-label="Donation section">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-12 items-start">
            <div>
              <p className="text-rose-700 text-sm font-semibold uppercase tracking-widest mb-4">Donate</p>
              <h2 className="font-display font-bold text-4xl text-gray-900 mb-5">
                Invest in Women&apos;s <span className="text-rose-700">Potential</span>
              </h2>
              <p className="text-gray-600 mb-8 leading-relaxed">Every dollar you give goes directly to programs, scholarships, and events that change women&apos;s lives.</p>

              {/* Type toggle */}
              <div className="inline-flex rounded-full bg-gray-100 p-1 mb-8" role="tablist" aria-label="Donation type">
                {(['ONE_TIME', 'MONTHLY'] as const).map(type => (
                  <button
                    key={type}
                    onClick={() => setDonationType(type)}
                    className={`px-5 py-2 rounded-full text-sm font-semibold transition-all ${donationType === type ? 'bg-rose-700 text-white shadow-sm' : 'text-gray-600 hover:text-gray-900'}`}
                    role="tab"
                    aria-selected={donationType === type}
                  >
                    {type === 'ONE_TIME' ? 'One-Time' : 'Monthly'}
                  </button>
                ))}
              </div>

              {/* Amounts */}
              <div className="grid grid-cols-3 gap-3 mb-5">
                {donationTiers.slice(0, 6).map(tier => (
                  <button
                    key={tier.amount}
                    onClick={() => { setSelectedAmount(tier.amount); setCustomAmount('') }}
                    className={`p-3 rounded-xl text-sm font-semibold transition-all border-2 ${selectedAmount === tier.amount && !customAmount ? 'bg-rose-700 border-rose-700 text-white' : 'bg-white border-gray-200 text-gray-700 hover:border-rose-300 hover:text-rose-700'}`}
                    aria-pressed={selectedAmount === tier.amount && !customAmount}
                  >
                    ${tier.amount}
                  </button>
                ))}
              </div>

              {/* Custom amount */}
              <div className="flex gap-3 mb-7">
                <div className="relative flex-1">
                  <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 font-semibold" aria-hidden="true">$</span>
                  <input
                    type="number"
                    placeholder="Custom amount"
                    value={customAmount}
                    onChange={e => { setCustomAmount(e.target.value); setSelectedAmount(null) }}
                    className="w-full pl-8 pr-4 py-3 rounded-xl bg-white border border-gray-200 text-gray-900 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-rose-700/20 focus:border-rose-300 text-sm"
                    min="1"
                    aria-label="Custom donation amount"
                  />
                </div>
              </div>

              <button
                className="w-full inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full font-semibold text-white bg-rose-700 hover:bg-rose-800 transition-colors text-base"
                onClick={() => toast('Thank you! Payment processing coming soon.', 'info')}
              >
                <Heart className="w-5 h-5" aria-hidden="true" />
                Donate {donationType === 'MONTHLY' ? 'Monthly' : 'Now'} — ${customAmount || selectedAmount || '100'}
              </button>

              <p className="text-gray-400 text-xs mt-3 text-center">HER Circle is a registered 501(c)(3) nonprofit. Your donation may be tax-deductible.</p>
            </div>

            <ImpactCalculator />
          </div>
        </div>
      </section>

      {/* Volunteer */}
      <section className="py-32 bg-gray-50" id="volunteer" aria-label="Volunteer signup">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-12 items-start">
            <div>
              <p className="text-rose-700 text-sm font-semibold uppercase tracking-widest mb-4">Volunteer</p>
              <h2 className="font-display font-bold text-4xl text-gray-900 mb-5">
                Share Your <span className="text-rose-700">Expertise</span>
              </h2>
              <p className="text-gray-600 mb-8 leading-relaxed">Help us build a stronger community by volunteering your time and talents. We welcome mentors, speakers, event helpers, and more.</p>

              <div className="space-y-3 mb-8">
                {[
                  'Mentor emerging women leaders',
                  'Lead workshops and masterclasses',
                  'Support event coordination',
                  'Provide legal, financial, or business expertise',
                  'Join our ambassador program',
                ].map(item => (
                  <div key={item} className="flex items-center gap-3 text-gray-600 text-sm">
                    <CheckCircle className="w-4 h-4 text-rose-700 shrink-0" aria-hidden="true" />
                    {item}
                  </div>
                ))}
              </div>
            </div>

            <form onSubmit={handleVolunteerSubmit} className="bg-white border border-gray-100 rounded-2xl shadow-sm p-8 space-y-4">
              <h3 className="font-semibold text-gray-900 text-lg mb-1">Volunteer Application</h3>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label htmlFor="vol-name" className="block text-gray-600 text-xs font-medium mb-1.5">Full Name</label>
                  <input id="vol-name" className="input-light" placeholder="Your name" value={volunteerForm.name} onChange={e => setVolunteerForm({ ...volunteerForm, name: e.target.value })} required />
                </div>
                <div>
                  <label htmlFor="vol-email" className="block text-gray-600 text-xs font-medium mb-1.5">Email</label>
                  <input id="vol-email" type="email" className="input-light" placeholder="your@email.com" value={volunteerForm.email} onChange={e => setVolunteerForm({ ...volunteerForm, email: e.target.value })} required />
                </div>
              </div>
              <div>
                <label htmlFor="vol-interest" className="block text-gray-600 text-xs font-medium mb-1.5">Area of Interest</label>
                <select id="vol-interest" className="input-light" value={volunteerForm.interest} onChange={e => setVolunteerForm({ ...volunteerForm, interest: e.target.value })} required>
                  <option value="">Select an option</option>
                  <option value="mentoring">Mentoring</option>
                  <option value="workshops">Workshops &amp; Speaking</option>
                  <option value="events">Event Support</option>
                  <option value="admin">Administrative Support</option>
                  <option value="other">Other</option>
                </select>
              </div>
              <div>
                <label htmlFor="vol-message" className="block text-gray-600 text-xs font-medium mb-1.5">Message (Optional)</label>
                <textarea id="vol-message" className="input-light resize-none" rows={3} placeholder="Tell us about your expertise..." value={volunteerForm.message} onChange={e => setVolunteerForm({ ...volunteerForm, message: e.target.value })} />
              </div>
              <button type="submit" disabled={loading} className="w-full inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full font-semibold text-white bg-rose-700 hover:bg-rose-800 transition-colors disabled:opacity-50">
                {loading ? <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" aria-hidden="true" /> : <Users className="w-4 h-4" aria-hidden="true" />}
                Submit Application
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* Sponsorship */}
      <section className="py-32 bg-white" id="sponsor" aria-label="Sponsorship tiers">
        <div className="container-custom">
          <div className="text-center mb-20">
            <p className="text-rose-700 text-sm font-semibold uppercase tracking-widest mb-3">Corporate Partnerships</p>
            <h2 className="font-display font-bold text-4xl md:text-5xl text-gray-900">
              Sponsorship <span className="text-rose-700 italic">Opportunities</span>
            </h2>
            <p className="text-gray-500 mt-4 max-w-xl mx-auto">Partner with HER Circle to reach hundreds of ambitious women while supporting a mission that matters.</p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {sponsorshipTiers.map(({ name, amount, perks }) => (
              <div key={name} className={`bg-white border-2 rounded-2xl p-7 hover:shadow-md transition-shadow ${name === 'Gold' ? 'border-amber-300 shadow-sm' : 'border-gray-100 shadow-sm'} relative`}>
                {name === 'Gold' && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-semibold bg-amber-50 text-amber-700 border border-amber-200">
                    <Star className="w-3 h-3" aria-hidden="true" /> Most Popular
                  </div>
                )}
                <div className="text-xl font-bold text-gray-900 mb-1">{name}</div>
                <div className="font-display font-bold text-3xl text-rose-700 mb-5">${amount.toLocaleString()}</div>
                <div className="space-y-2 mb-6">
                  {perks.map(p => (
                    <div key={p} className="flex items-center gap-2 text-xs text-gray-600">
                      <CheckCircle className="w-3 h-3 text-rose-700 shrink-0" aria-hidden="true" />
                      {p}
                    </div>
                  ))}
                </div>
                <button
                  onClick={() => toast('Sponsorship inquiry received! We\'ll contact you shortly.', 'success')}
                  className="w-full py-2.5 rounded-full text-sm font-semibold border-2 border-gray-200 text-gray-600 hover:border-rose-300 hover:text-rose-700 transition-all"
                >
                  Inquire
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
