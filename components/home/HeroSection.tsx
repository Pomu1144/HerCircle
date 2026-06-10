'use client'

import { useEffect, useRef } from 'react'
import Link from 'next/link'
import { ArrowRight, Sparkles } from 'lucide-react'

export function HeroSection() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let animationId: number
    let particles: Particle[] = []

    const resize = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }
    resize()
    window.addEventListener('resize', resize)

    class Particle {
      x: number; y: number; vx: number; vy: number
      radius: number; opacity: number; color: string
      constructor() {
        this.x = Math.random() * canvas!.width
        this.y = Math.random() * canvas!.height
        this.vx = (Math.random() - 0.5) * 0.3
        this.vy = (Math.random() - 0.5) * 0.3
        this.radius = Math.random() * 1.5 + 0.5
        this.opacity = Math.random() * 0.6 + 0.1
        this.color = Math.random() > 0.5 ? '#D4AF37' : '#6D28D9'
      }
      update() {
        this.x += this.vx
        this.y += this.vy
        if (this.x < 0 || this.x > canvas!.width) this.vx *= -1
        if (this.y < 0 || this.y > canvas!.height) this.vy *= -1
      }
      draw() {
        if (!ctx) return
        ctx.save()
        ctx.globalAlpha = this.opacity
        ctx.fillStyle = this.color
        ctx.beginPath()
        ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2)
        ctx.fill()
        ctx.restore()
      }
    }

    for (let i = 0; i < 120; i++) particles.push(new Particle())

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      particles.forEach(p => { p.update(); p.draw() })
      // Draw connections
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x
          const dy = particles[i].y - particles[j].y
          const dist = Math.sqrt(dx * dx + dy * dy)
          if (dist < 100) {
            ctx.save()
            ctx.globalAlpha = (1 - dist / 100) * 0.15
            ctx.strokeStyle = '#4B1D95'
            ctx.lineWidth = 0.5
            ctx.beginPath()
            ctx.moveTo(particles[i].x, particles[i].y)
            ctx.lineTo(particles[j].x, particles[j].y)
            ctx.stroke()
            ctx.restore()
          }
        }
      }
      animationId = requestAnimationFrame(animate)
    }
    animate()

    return () => {
      cancelAnimationFrame(animationId)
      window.removeEventListener('resize', resize)
    }
  }, [])

  return (
    <section
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
      aria-label="Hero section"
    >
      {/* Background */}
      <div className="absolute inset-0 bg-hero-gradient" aria-hidden="true" />
      <canvas ref={canvasRef} className="absolute inset-0 z-0" aria-hidden="true" />

      {/* Radial glow orbs */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-purple-700/20 rounded-full blur-[100px] animate-pulse" aria-hidden="true" />
      <div className="absolute bottom-1/3 right-1/4 w-80 h-80 bg-gold-400/10 rounded-full blur-[80px] animate-float" aria-hidden="true" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-purple-900/10 rounded-full blur-[120px]" aria-hidden="true" />

      {/* Content */}
      <div className="relative z-10 container-custom text-center px-4">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass border border-gold-400/30 text-gold-400 text-sm font-medium mb-8 animate-fade-up">
          <Sparkles className="w-4 h-4" aria-hidden="true" />
          A Registered Nonprofit Organization
        </div>

        {/* Headline */}
        <h1
          className="font-display font-bold leading-tight mb-6 animate-fade-up"
          style={{ animationDelay: '0.1s' }}
        >
          <span className="block text-5xl sm:text-6xl md:text-7xl lg:text-8xl text-white mb-2">
            Where Ambitious
          </span>
          <span className="block text-5xl sm:text-6xl md:text-7xl lg:text-8xl text-gradient-purple italic">
            Women Rise
          </span>
        </h1>

        {/* Subheadline */}
        <p
          className="text-lg sm:text-xl md:text-2xl text-white/60 max-w-3xl mx-auto mb-10 leading-relaxed animate-fade-up"
          style={{ animationDelay: '0.2s' }}
        >
          HER Circle is a community of ambitious women, entrepreneurs, and professionals who believe in the power of{' '}
          <span className="text-gold-400 font-medium">connection</span>,{' '}
          <span className="text-gold-400 font-medium">collaboration</span>, and{' '}
          <span className="text-gold-400 font-medium">mutual support</span>.
        </p>

        {/* CTAs */}
        <div
          className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-fade-up"
          style={{ animationDelay: '0.3s' }}
        >
          <Link
            href="/auth/register"
            className="group inline-flex items-center gap-2 px-8 py-4 rounded-full font-semibold text-purple-950 bg-gradient-to-r from-gold-400 to-gold-300 hover:shadow-glow-gold hover:-translate-y-1 transition-all duration-300 text-base shadow-gold"
          >
            Join HER Circle
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" aria-hidden="true" />
          </Link>
          <Link
            href="/about"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-full font-semibold text-white border-2 border-white/20 hover:border-purple-500/60 hover:bg-purple-900/30 transition-all duration-300 text-base"
          >
            Our Story
          </Link>
        </div>

        {/* Stats strip */}
        <div
          className="mt-16 grid grid-cols-3 gap-8 max-w-lg mx-auto animate-fade-up"
          style={{ animationDelay: '0.4s' }}
          role="list"
          aria-label="Quick statistics"
        >
          {[
            { value: '500+', label: 'Members' },
            { value: '50+', label: 'Events Held' },
            { value: '10+', label: 'Programs' },
          ].map(stat => (
            <div key={stat.label} className="text-center" role="listitem">
              <div className="font-display font-bold text-3xl text-gradient-gold">{stat.value}</div>
              <div className="text-white/40 text-sm mt-0.5">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 animate-bounce" aria-hidden="true">
        <div className="w-5 h-8 rounded-full border-2 border-white/30 flex items-start justify-center pt-1">
          <div className="w-1 h-2 bg-gold-400 rounded-full animate-float" />
        </div>
        <span className="text-white/30 text-xs">Scroll</span>
      </div>
    </section>
  )
}
