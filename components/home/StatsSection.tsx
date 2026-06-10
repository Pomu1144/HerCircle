'use client'

import { useEffect, useRef, useState } from 'react'

const stats = [
  { value: 500,  suffix: '+',  label: 'Community Members',   sub: 'Ambitious women connected' },
  { value: 50,   suffix: '+',  label: 'Events Hosted',       sub: 'Inspiring gatherings' },
  { value: 10,   suffix: '+',  label: 'Active Programs',     sub: 'Empowerment initiatives' },
  { value: 95,   suffix: '%',  label: 'Member Satisfaction', sub: 'Rated 5 stars' },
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
            if (start >= target) { setCount(target); clearInterval(timer) }
            else setCount(Math.floor(start))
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
    <section className="bg-white py-40" aria-label="Impact statistics">
      <div className="container-custom">

        <div className="text-center mb-20">
          <p className="text-rose-700 font-semibold text-sm uppercase tracking-[0.2em] mb-6">Our Impact</p>
          <h2 className="font-display font-bold text-gray-900"
              style={{ fontSize: 'clamp(2.25rem, 4vw, 3.5rem)' }}>
            Numbers That{' '}
            <em className="text-rose-700 not-italic">Tell a Story</em>
          </h2>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-px bg-gray-100 rounded-3xl overflow-hidden">
          {stats.map(({ value, suffix, label, sub }) => (
            <div
              key={label}
              className="bg-white px-10 py-16 text-center"
            >
              <div className="font-display font-bold text-rose-700 mb-3"
                   style={{ fontSize: 'clamp(3rem, 5vw, 4.5rem)' }}>
                <Counter target={value} suffix={suffix} />
              </div>
              <div className="text-gray-900 font-semibold text-base mb-2">{label}</div>
              <div className="text-gray-400 text-sm">{sub}</div>
            </div>
          ))}
        </div>

      </div>
    </section>
  )
}
