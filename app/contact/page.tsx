'use client'

import { useState } from 'react'
import { Mail, Phone, MapPin, Globe, Link2, Share2, Users, Send, ChevronDown } from 'lucide-react'
import { toast } from '@/components/ui/Toaster'

const faqs = [
  { q: 'Who can join HER Circle?', a: 'HER Circle is open to all women — entrepreneurs, professionals, business owners, and anyone with goals and ambition. We welcome women at all stages of their journey.' },
  { q: 'Is there a membership fee?', a: 'We offer both free and premium membership tiers. Our core community resources are free, with premium programs and events available through paid tiers.' },
  { q: 'How do I apply for the mentorship program?', a: 'Visit our Programs page and click "Apply" on the Mentorship Program card, or contact us directly. Applications are reviewed on a rolling basis.' },
  { q: 'Can I volunteer without being a member?', a: 'Yes! We welcome volunteers from the broader community. Visit our Support page to submit a volunteer application.' },
  { q: 'How do I sponsor HER Circle?', a: 'Visit the Support Us page to view sponsorship tiers, or contact us directly at hello@hercircle.org to discuss custom partnership opportunities.' },
  { q: 'Are your events virtual or in-person?', a: 'We host both virtual and in-person events across 10+ cities. Each event listing specifies the format and location.' },
]

function FAQItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false)
  return (
    <div className="border-b border-gray-100">
      <button
        className="w-full flex items-center justify-between py-5 text-left text-gray-900 hover:text-rose-700 transition-colors"
        onClick={() => setOpen(!open)}
        aria-expanded={open}
      >
        <span className="font-medium text-sm md:text-base pr-4">{q}</span>
        <ChevronDown className={`w-4 h-4 shrink-0 transition-transform text-gray-400 ${open ? 'rotate-180' : ''}`} aria-hidden="true" />
      </button>
      {open && (
        <p className="pb-5 text-gray-500 text-sm leading-relaxed">{a}</p>
      )}
    </div>
  )
}

export default function ContactPage() {
  const [form, setForm] = useState({ firstName: '', lastName: '', email: '', phone: '', organization: '', message: '', eventInterest: '' })
  const [loading, setLoading] = useState(false)
  const [submitted, setSubmitted] = useState(false)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })
      const data = await res.json()
      if (res.ok) {
        setSubmitted(true)
        toast('Message sent! We\'ll get back to you within 24-48 hours.', 'success')
      } else {
        toast(data.error ?? 'Something went wrong. Please try again.', 'error')
      }
    } catch {
      toast('Network error. Please try again.', 'error')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-white">
      {/* Hero */}
      <section className="relative pt-40 pb-28 bg-gradient-to-br from-rose-50 to-amber-50/30" aria-label="Contact hero">
        <div className="container-custom text-center">
          <p className="text-rose-700 text-sm font-semibold uppercase tracking-widest mb-4">Get In Touch</p>
          <h1 className="font-display font-bold text-5xl md:text-7xl text-gray-900 mb-6">
            Contact <span className="text-rose-700 italic">Us</span>
          </h1>
          <p className="text-gray-600 text-xl max-w-2xl mx-auto leading-relaxed">
            We&apos;d love to hear from you. Whether you have a question, want to partner, or just want to say hello — reach out!
          </p>
        </div>
      </section>

      {/* Contact grid */}
      <section className="py-32 bg-white" aria-label="Contact form and info">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-12 items-start">
            {/* Form */}
            <div className="bg-white border border-gray-100 rounded-2xl shadow-sm p-8 md:p-10">
              {submitted ? (
                <div className="text-center py-10">
                  <div className="w-16 h-16 rounded-full bg-green-50 border border-green-200 flex items-center justify-center mx-auto mb-5">
                    <Send className="w-8 h-8 text-green-600" aria-hidden="true" />
                  </div>
                  <h2 className="font-display font-bold text-2xl text-gray-900 mb-3">Message Sent!</h2>
                  <p className="text-gray-600 mb-6">Thank you for reaching out. We&apos;ll respond within 24–48 business hours.</p>
                  <button onClick={() => setSubmitted(false)} className="text-rose-700 hover:text-rose-800 text-sm font-medium transition-colors">
                    Send another message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate>
                  <h2 className="font-display font-bold text-2xl text-gray-900 mb-6">Send a Message</h2>
                  <div className="grid grid-cols-2 gap-4 mb-4">
                    <div>
                      <label htmlFor="firstName" className="block text-gray-600 text-xs font-medium mb-1.5">First Name <span className="text-red-500">*</span></label>
                      <input id="firstName" name="firstName" className="input-light" placeholder="Jane" value={form.firstName} onChange={handleChange} required />
                    </div>
                    <div>
                      <label htmlFor="lastName" className="block text-gray-600 text-xs font-medium mb-1.5">Last Name <span className="text-red-500">*</span></label>
                      <input id="lastName" name="lastName" className="input-light" placeholder="Smith" value={form.lastName} onChange={handleChange} required />
                    </div>
                  </div>
                  <div className="mb-4">
                    <label htmlFor="email" className="block text-gray-600 text-xs font-medium mb-1.5">Email <span className="text-red-500">*</span></label>
                    <input id="email" name="email" type="email" className="input-light" placeholder="jane@example.com" value={form.email} onChange={handleChange} required />
                  </div>
                  <div className="grid grid-cols-2 gap-4 mb-4">
                    <div>
                      <label htmlFor="phone" className="block text-gray-600 text-xs font-medium mb-1.5">Phone</label>
                      <input id="phone" name="phone" type="tel" className="input-light" placeholder="+1 (555) 000-0000" value={form.phone} onChange={handleChange} />
                    </div>
                    <div>
                      <label htmlFor="organization" className="block text-gray-600 text-xs font-medium mb-1.5">Organization</label>
                      <input id="organization" name="organization" className="input-light" placeholder="Company name" value={form.organization} onChange={handleChange} />
                    </div>
                  </div>
                  <div className="mb-4">
                    <label htmlFor="eventInterest" className="block text-gray-600 text-xs font-medium mb-1.5">Event Interest</label>
                    <select id="eventInterest" name="eventInterest" className="input-light" value={form.eventInterest} onChange={handleChange}>
                      <option value="">Select an option</option>
                      <option value="networking">Networking Events</option>
                      <option value="workshops">Workshops &amp; Masterclasses</option>
                      <option value="summit">Annual Summit</option>
                      <option value="gala">Annual Gala</option>
                      <option value="all">All Events</option>
                    </select>
                  </div>
                  <div className="mb-6">
                    <label htmlFor="message" className="block text-gray-600 text-xs font-medium mb-1.5">Message <span className="text-red-500">*</span></label>
                    <textarea id="message" name="message" className="input-light resize-none" rows={5} placeholder="How can we help you?" value={form.message} onChange={handleChange} required minLength={10} />
                  </div>
                  <button type="submit" disabled={loading} className="w-full inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full font-semibold text-white bg-rose-700 hover:bg-rose-800 transition-colors disabled:opacity-50">
                    {loading ? <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" aria-hidden="true" /> : <Send className="w-4 h-4" aria-hidden="true" />}
                    Send Message
                  </button>
                </form>
              )}
            </div>

            {/* Info */}
            <div className="space-y-6">
              <div className="bg-white border border-gray-100 rounded-2xl shadow-sm p-7">
                <h2 className="font-semibold text-gray-900 text-lg mb-5">Contact Information</h2>
                <div className="space-y-4">
                  {[
                    { icon: Mail, label: 'Email', value: 'hello@hercircle.org', href: 'mailto:hello@hercircle.org' },
                    { icon: Phone, label: 'Phone', value: '+1 (800) HER-CIRCLE', href: 'tel:+18004372475' },
                    { icon: MapPin, label: 'Location', value: 'United States', href: null },
                  ].map(({ icon: Icon, label, value, href }) => (
                    <div key={label} className="flex items-center gap-4">
                      <div className="w-10 h-10 rounded-xl bg-rose-50 flex items-center justify-center shrink-0">
                        <Icon className="w-5 h-5 text-rose-700" aria-hidden="true" />
                      </div>
                      <div>
                        <div className="text-gray-400 text-xs">{label}</div>
                        {href ? (
                          <a href={href} className="text-gray-900 text-sm hover:text-rose-700 transition-colors font-medium">{value}</a>
                        ) : (
                          <div className="text-gray-900 text-sm font-medium">{value}</div>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-white border border-gray-100 rounded-2xl shadow-sm p-7">
                <h2 className="font-semibold text-gray-900 text-lg mb-4">Follow Us</h2>
                <div className="grid grid-cols-2 gap-3">
                  {[
                    { icon: Globe, label: 'Instagram', handle: '@hercircleorg', href: '#' },
                    { icon: Link2, label: 'LinkedIn', handle: 'HER Circle', href: '#' },
                    { icon: Share2, label: 'Twitter / X', handle: '@hercircle', href: '#' },
                    { icon: Users, label: 'Facebook', handle: 'HER Circle', href: '#' },
                  ].map(({ icon: Icon, label, handle, href }) => (
                    <a key={label} href={href} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 bg-gray-50 rounded-xl p-3 border border-gray-100 hover:border-rose-200 hover:bg-rose-50 transition-all group">
                      <Icon className="w-5 h-5 text-gray-400 group-hover:text-rose-700 transition-colors" aria-hidden="true" />
                      <div>
                        <div className="text-gray-900 text-xs font-medium">{label}</div>
                        <div className="text-gray-400 text-xs">{handle}</div>
                      </div>
                    </a>
                  ))}
                </div>
              </div>

              <div className="bg-white border border-gray-100 rounded-2xl shadow-sm p-7">
                <h2 className="font-semibold text-gray-900 text-sm mb-2">Response Time</h2>
                <p className="text-gray-500 text-sm">We typically respond to all inquiries within <span className="text-rose-700 font-medium">24–48 business hours</span>.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-32 bg-gray-50" id="faq" aria-label="Frequently asked questions">
        <div className="container-custom max-w-3xl mx-auto">
          <div className="text-center mb-16">
            <p className="text-rose-700 text-sm font-semibold uppercase tracking-widest mb-3">Got Questions?</p>
            <h2 className="font-display font-bold text-4xl text-gray-900">
              Frequently Asked <span className="text-rose-700 italic">Questions</span>
            </h2>
          </div>
          <div className="bg-white border border-gray-100 rounded-2xl shadow-sm p-8">
            {faqs.map(faq => <FAQItem key={faq.q} q={faq.q} a={faq.a} />)}
          </div>
        </div>
      </section>
    </div>
  )
}
