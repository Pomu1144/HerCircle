'use client'

import { useEffect, useRef, useState } from 'react'
import { Users, Calendar, Heart, Award } from 'lucide-react'

const stats = [
  { icon: Users, value: 500, suffix: '+', label: 'Community Members', description: 'Ambitious women connected' },
  { icon: Calendar, value: 50, suffix: '+', label: 'Events Held', description: 'Inspiring gatherings hosted' },
  { icon: Heart, value: 10, suffix: '+', label: 'Programs', description: 'Empowerment initiatives' },
  { icon: Award, value: 95, suffix: '%', label: 'Member Satisfaction', description: 'Rate our community 5 stars' },
]

function Counter({ target, suffix }: { target: number; suffix: string }) {
  const [count, setCount] = useState(0)
  const ref = useRef<HTMLSpanElement>(null)
  const started = useRef(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started.current) {
          started.current = true
          let start = 0
          const step = target / 60
          const timer = setInterval(() => {
            start += step
            if (start >= target) {
              setCount(target)
              clearInterval(timer)
            } else {
              setCount(Math.floor(start))
            }
          }, 25)
        }
      },
      { threshold: 0.3 }
    )
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [target])

  return <span ref={ref}>{count}{suffix}</span>
}

export function StatsSection() {
  return (
    <section className="py-24 relative overflow-hidden" aria-label="Impact statistics">
      <div className="absolute inset-0 bg-gradient-to-b from-[#0a0015] via-purple-900/10 to-[#0a0015]" aria-hidden="true" />

      <div className="container-custom relative z-10">
        <div className="text-center mb-16">
          <p className="text-gold-400 text-sm font-semibold uppercase tracking-widest mb-3">Our Impact</p>
          <h2 className="font-display font-bold text-4xl md:text-5xl text-white">
            Numbers That <span className="text-gradient-gold italic">Speak</span>
          </h2>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map(({ icon: Icon, value, suffix, label, description }) => (
            <div
              key={label}
              className="relative group card-hover glass rounded-2xl p-8 text-center border border-white/10 hover:border-gold-400/30"
            >
              <div className="w-12 h-12 rounded-xl bg-purple-800/50 flex items-center justify-center mx-auto mb-4 group-hover:bg-gold-400/10 transition-colors">
                <Icon className="w-6 h-6 text-gold-400" aria-hidden="true" />
              </div>
              <div className="font-display font-bold text-4xl md:text-5xl text-gradient-gold mb-1">
                <Counter target={value} suffix={suffix} />
              </div>
              <div className="text-white font-semibold text-sm mb-1">{label}</div>
              <div className="text-white/40 text-xs">{description}</div>

              {/* Glow */}
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-purple-600/5 to-gold-400/5 opacity-0 group-hover:opacity-100 transition-opacity" aria-hidden="true" />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
