'use client'

import { useState } from 'react'
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react'

const testimonials = [
  {
    id: 1,
    name: 'Sarah Johnson',
    title: 'Founder & CEO, Bloom Ventures',
    content: 'HER Circle transformed my entrepreneurial journey. The connections I made here led to my first major partnership and gave me the confidence to scale my business.',
    initials: 'SJ',
    color: 'from-purple-600 to-purple-800',
  },
  {
    id: 2,
    name: 'Michelle Chen',
    title: 'VP of Marketing, TechRise Inc.',
    content: 'Being part of HER Circle gave me access to a remarkable network of women who genuinely support each other. I found my mentor and two of my best business partners here.',
    initials: 'MC',
    color: 'from-gold-400 to-gold-600',
  },
  {
    id: 3,
    name: 'Amara Williams',
    title: 'Attorney & Nonprofit Leader',
    content: 'The programs and events at HER Circle are genuinely world-class. I have grown professionally and personally in ways I never expected. This community is life-changing.',
    initials: 'AW',
    color: 'from-purple-500 to-pink-700',
  },
  {
    id: 4,
    name: 'Diana Rodriguez',
    title: 'Real Estate Investor',
    content: 'I joined HER Circle six months ago and already closed two deals with women I met through the network. The caliber of members here is extraordinary.',
    initials: 'DR',
    color: 'from-teal-600 to-purple-700',
  },
]

export function TestimonialsSection() {
  const [active, setActive] = useState(0)

  const prev = () => setActive((p) => (p - 1 + testimonials.length) % testimonials.length)
  const next = () => setActive((p) => (p + 1) % testimonials.length)

  const t = testimonials[active]

  return (
    <section className="py-24 relative overflow-hidden" aria-label="Testimonials">
      <div className="absolute inset-0 bg-gradient-to-b from-[#1a0533] to-[#0a0015]" aria-hidden="true" />

      <div className="container-custom relative z-10">
        <div className="text-center mb-16">
          <p className="text-gold-400 text-sm font-semibold uppercase tracking-widest mb-3">Member Stories</p>
          <h2 className="font-display font-bold text-4xl md:text-5xl text-white">
            Words from Our <span className="text-gradient-gold italic">Community</span>
          </h2>
        </div>

        {/* Featured testimonial */}
        <div className="max-w-3xl mx-auto glass rounded-3xl p-10 md:p-14 border border-white/10 relative mb-8">
          <Quote className="absolute top-8 left-8 w-10 h-10 text-gold-400/20" aria-hidden="true" />

          <blockquote className="text-xl md:text-2xl text-white/80 leading-relaxed font-light italic text-center mb-10">
            &ldquo;{t.content}&rdquo;
          </blockquote>

          <div className="flex items-center justify-center gap-4">
            <div className={`w-12 h-12 rounded-full bg-gradient-to-br ${t.color} flex items-center justify-center text-white font-bold text-sm`} aria-hidden="true">
              {t.initials}
            </div>
            <div>
              <div className="text-white font-semibold">{t.name}</div>
              <div className="text-white/50 text-sm">{t.title}</div>
            </div>
          </div>

          {/* Glow */}
          <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-purple-600/5 to-gold-400/5 pointer-events-none" aria-hidden="true" />
        </div>

        {/* Controls */}
        <div className="flex items-center justify-center gap-6">
          <button
            onClick={prev}
            className="w-10 h-10 rounded-full glass border border-white/10 flex items-center justify-center text-white/60 hover:text-white hover:border-gold-400/40 transition-all"
            aria-label="Previous testimonial"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>

          {/* Dots */}
          <div className="flex gap-2" role="tablist" aria-label="Testimonial navigation">
            {testimonials.map((t, i) => (
              <button
                key={t.id}
                onClick={() => setActive(i)}
                className={`rounded-full transition-all duration-300 ${i === active ? 'w-8 h-2 bg-gold-400' : 'w-2 h-2 bg-white/30 hover:bg-white/60'}`}
                role="tab"
                aria-selected={i === active}
                aria-label={`Testimonial from ${t.name}`}
              />
            ))}
          </div>

          <button
            onClick={next}
            className="w-10 h-10 rounded-full glass border border-white/10 flex items-center justify-center text-white/60 hover:text-white hover:border-gold-400/40 transition-all"
            aria-label="Next testimonial"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </section>
  )
}
