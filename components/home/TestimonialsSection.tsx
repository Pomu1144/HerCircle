'use client'

import { useState } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'

const testimonials = [
  {
    id: 1,
    name: 'Sarah Johnson',
    title: 'Founder & CEO, Bloom Ventures',
    content: 'HER Circle transformed my entrepreneurial journey. The connections I made here led to my first major partnership and gave me the confidence to scale my business.',
    initials: 'SJ',
  },
  {
    id: 2,
    name: 'Michelle Chen',
    title: 'VP of Marketing, TechRise Inc.',
    content: 'Being part of HER Circle gave me access to a remarkable network of women who genuinely support each other. I found my mentor and two of my best business partners here.',
    initials: 'MC',
  },
  {
    id: 3,
    name: 'Amara Williams',
    title: 'Attorney & Nonprofit Leader',
    content: 'The programs and events at HER Circle are genuinely world-class. I have grown professionally and personally in ways I never expected. This community is life-changing.',
    initials: 'AW',
  },
  {
    id: 4,
    name: 'Diana Rodriguez',
    title: 'Real Estate Investor',
    content: 'I joined HER Circle six months ago and already closed two deals with women I met through the network. The caliber of members here is extraordinary.',
    initials: 'DR',
  },
]

export function TestimonialsSection() {
  const [active, setActive] = useState(0)
  const prev = () => setActive(p => (p - 1 + testimonials.length) % testimonials.length)
  const next = () => setActive(p => (p + 1) % testimonials.length)
  const t = testimonials[active]

  return (
    <section className="bg-rose-800 py-40" aria-label="Testimonials">
      <div className="container-custom">

        <div className="text-center mb-20">
          <p className="text-rose-300 font-semibold text-sm uppercase tracking-[0.2em] mb-6">Member Stories</p>
          <h2 className="font-display font-bold text-white"
              style={{ fontSize: 'clamp(2.25rem, 4vw, 3.5rem)' }}>
            Words from Our{' '}
            <em className="text-rose-300 not-italic">Community</em>
          </h2>
        </div>

        {/* Testimonial card */}
        <div className="max-w-3xl mx-auto mb-14">
          <div className="bg-white/10 border border-white/15 rounded-3xl px-12 py-16 text-center">
            <div className="text-7xl text-white/20 font-display leading-none mb-8 select-none">&ldquo;</div>
            <blockquote className="text-white/90 leading-relaxed mb-12 italic"
                        style={{ fontSize: 'clamp(1.15rem, 2vw, 1.4rem)' }}>
              {t.content}
            </blockquote>
            <div className="flex items-center justify-center gap-4">
              <div className="w-12 h-12 rounded-full bg-white/20 flex items-center justify-center text-white font-bold text-sm" aria-hidden="true">
                {t.initials}
              </div>
              <div className="text-left">
                <div className="text-white font-semibold">{t.name}</div>
                <div className="text-rose-300 text-sm">{t.title}</div>
              </div>
            </div>
          </div>
        </div>

        {/* Controls */}
        <div className="flex items-center justify-center gap-8">
          <button
            onClick={prev}
            className="w-11 h-11 rounded-full bg-white/10 border border-white/20 flex items-center justify-center text-white/70 hover:bg-white/20 hover:text-white transition-all"
            aria-label="Previous testimonial"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          <div className="flex gap-3" role="tablist" aria-label="Testimonial navigation">
            {testimonials.map((item, i) => (
              <button
                key={item.id}
                onClick={() => setActive(i)}
                className={`rounded-full transition-all duration-300 ${i === active ? 'w-8 h-2.5 bg-white' : 'w-2.5 h-2.5 bg-white/30 hover:bg-white/60'}`}
                role="tab"
                aria-selected={i === active}
                aria-label={`Testimonial from ${item.name}`}
              />
            ))}
          </div>

          <button
            onClick={next}
            className="w-11 h-11 rounded-full bg-white/10 border border-white/20 flex items-center justify-center text-white/70 hover:bg-white/20 hover:text-white transition-all"
            aria-label="Next testimonial"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>

      </div>
    </section>
  )
}
