import type { Metadata } from 'next'
import { Target, Eye, Star, Users, Calendar, Award, Heart, Zap, Globe, Shield } from 'lucide-react'

export const metadata: Metadata = {
  title: 'About Us',
  description: 'Learn about HER Circle — our story, mission, vision, values, and the team behind the community.',
}

const values = [
  { icon: Heart, title: 'Empowerment', description: 'We uplift every member to recognize and reach her full potential.' },
  { icon: Users, title: 'Collaboration', description: 'We believe the collective strength of women working together is unstoppable.' },
  { icon: Globe, title: 'Inclusivity', description: 'HER Circle welcomes women from all backgrounds, industries, and stages of their journey.' },
  { icon: Shield, title: 'Integrity', description: 'We lead with honesty, authenticity, and transparency in everything we do.' },
  { icon: Award, title: 'Excellence', description: 'We hold ourselves to the highest standards in all of our programs and events.' },
  { icon: Zap, title: 'Innovation', description: 'We embrace new ideas and evolving approaches to women\'s empowerment.' },
]

const team = [
  { name: 'Dr. Amara Thompson', title: 'Founder & Executive Director', initials: 'AT', color: 'from-purple-600 to-purple-800', bio: 'Serial entrepreneur and women\'s advocate with 15+ years of leadership experience.' },
  { name: 'Maya Roberts', title: 'Director of Programs', initials: 'MR', color: 'from-gold-400 to-gold-600', bio: 'Expert in community building and professional development programs.' },
  { name: 'Priya Nair', title: 'Events & Operations Director', initials: 'PN', color: 'from-pink-600 to-purple-700', bio: 'Award-winning event producer with a passion for curating transformative experiences.' },
  { name: 'Janelle Washington', title: 'Head of Partnerships', initials: 'JW', color: 'from-teal-600 to-purple-700', bio: 'Strategic partnerships expert connecting HER Circle with leading organizations worldwide.' },
]

const milestones = [
  { year: '2020', title: 'Founded', description: 'HER Circle was founded with a vision to create a premier community for ambitious women.' },
  { year: '2021', title: 'First Programs', description: 'Launched our flagship mentorship and leadership development programs.' },
  { year: '2022', title: '100 Members', description: 'Reached our first 100-member milestone with chapters in 3 cities.' },
  { year: '2023', title: 'Nonprofit Status', description: 'Officially registered as a 501(c)(3) nonprofit organization.' },
  { year: '2024', title: 'National Expansion', description: 'Expanded to 10 cities with over 300 active members across the country.' },
  { year: '2025', title: '500+ Members', description: 'Growing community of 500+ members with a robust digital platform.' },
]

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-[#0a0015]">
      {/* Hero */}
      <section className="relative pt-32 pb-20 overflow-hidden" aria-label="About hero">
        <div className="absolute inset-0 bg-hero-gradient" aria-hidden="true" />
        <div className="absolute top-1/3 left-1/4 w-80 h-80 bg-purple-700/20 rounded-full blur-[100px]" aria-hidden="true" />
        <div className="absolute bottom-1/4 right-1/4 w-60 h-60 bg-gold-400/10 rounded-full blur-[80px]" aria-hidden="true" />

        <div className="container-custom relative z-10 text-center">
          <p className="text-gold-400 text-sm font-semibold uppercase tracking-widest mb-4">Our Story</p>
          <h1 className="font-display font-bold text-5xl md:text-7xl text-white mb-6">
            About <span className="text-gradient-gold italic">HER Circle</span>
          </h1>
          <p className="text-white/60 text-xl max-w-3xl mx-auto leading-relaxed">
            We are a community built on the belief that <em className="text-gold-400 not-italic font-medium">success is stronger when women support women</em>. Every connection made here has the power to change lives.
          </p>
        </div>
      </section>

      {/* Story */}
      <section className="py-20 relative" aria-label="Our story">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <p className="text-gold-400 text-sm font-semibold uppercase tracking-widest mb-4">Who We Are</p>
              <h2 className="font-display font-bold text-4xl text-white mb-6">
                A Community Born from <span className="text-gradient-gold">Purpose</span>
              </h2>
              <div className="space-y-4 text-white/60 leading-relaxed">
                <p>HER Circle is a community of ambitious women, entrepreneurs, professionals, and business owners who believe in the power of connection, collaboration, and mutual support.</p>
                <p>We bring together women who are building businesses, pursuing careers, leading organizations, launching new ideas, and creating meaningful impact in their communities.</p>
                <p>HER Circle exists to provide a space where women can network, learn, share experiences, and support one another&apos;s personal and professional growth.</p>
                <p>Our members are driven, passionate, and committed to achieving their goals. Through meaningful relationships, educational opportunities, mentorship, business development, and community engagement, HER Circle helps women expand their networks, increase their visibility, and access opportunities that contribute to their success.</p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              {[
                { icon: Target, label: 'Mission-Driven', value: '100%' },
                { icon: Users, label: 'Members', value: '500+' },
                { icon: Calendar, label: 'Annual Events', value: '20+' },
                { icon: Award, label: 'Cities Active', value: '10+' },
              ].map(({ icon: Icon, label, value }) => (
                <div key={label} className="glass rounded-2xl p-6 border border-white/10 card-hover text-center">
                  <Icon className="w-8 h-8 text-gold-400 mx-auto mb-3" aria-hidden="true" />
                  <div className="font-display font-bold text-3xl text-gradient-gold mb-1">{value}</div>
                  <div className="text-white/50 text-sm">{label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 relative" aria-label="Mission and vision">
        <div className="absolute inset-0 bg-gradient-to-b from-[#0a0015] to-[#1a0533]" aria-hidden="true" />
        <div className="container-custom relative z-10">
          <div className="grid md:grid-cols-2 gap-8">
            <div className="glass-dark rounded-3xl p-10 border border-purple-500/30">
              <div className="w-14 h-14 rounded-2xl bg-purple-700/50 flex items-center justify-center mb-6">
                <Target className="w-7 h-7 text-gold-400" aria-hidden="true" />
              </div>
              <h2 className="font-display font-bold text-3xl text-white mb-4">Our Mission</h2>
              <p className="text-white/70 text-lg leading-relaxed">
                To empower ambitious women by creating a supportive community that fosters <strong className="text-gold-400">business growth</strong>, <strong className="text-gold-400">leadership development</strong>, collaboration, and lasting connections.
              </p>
            </div>
            <div className="glass-dark rounded-3xl p-10 border border-gold-400/30">
              <div className="w-14 h-14 rounded-2xl bg-gold-400/20 flex items-center justify-center mb-6">
                <Eye className="w-7 h-7 text-gold-400" aria-hidden="true" />
              </div>
              <h2 className="font-display font-bold text-3xl text-white mb-4">Our Vision</h2>
              <p className="text-white/70 text-lg leading-relaxed">
                To become a <strong className="text-gold-400">trusted and influential network</strong> where women can grow their businesses, strengthen their leadership, build meaningful relationships, and achieve their ambitions together.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 relative" aria-label="Core values">
        <div className="absolute inset-0 bg-gradient-to-b from-[#1a0533] to-[#0a0015]" aria-hidden="true" />
        <div className="container-custom relative z-10">
          <div className="text-center mb-14">
            <p className="text-gold-400 text-sm font-semibold uppercase tracking-widest mb-3">What We Stand For</p>
            <h2 className="font-display font-bold text-4xl md:text-5xl text-white">
              Our Core <span className="text-gradient-gold italic">Values</span>
            </h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {values.map(({ icon: Icon, title, description }) => (
              <div key={title} className="glass rounded-2xl p-7 border border-white/10 card-hover group">
                <div className="w-11 h-11 rounded-xl bg-purple-800/50 flex items-center justify-center mb-4 group-hover:bg-gold-400/10 transition-colors">
                  <Icon className="w-5 h-5 text-gold-400" aria-hidden="true" />
                </div>
                <h3 className="font-semibold text-white text-lg mb-2">{title}</h3>
                <p className="text-white/50 text-sm leading-relaxed">{description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-20 relative" aria-label="Leadership team">
        <div className="container-custom">
          <div className="text-center mb-14">
            <p className="text-gold-400 text-sm font-semibold uppercase tracking-widest mb-3">The People Behind HER Circle</p>
            <h2 className="font-display font-bold text-4xl md:text-5xl text-white">
              Leadership <span className="text-gradient-gold italic">Team</span>
            </h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {team.map(({ name, title, initials, color, bio }) => (
              <div key={name} className="glass rounded-2xl p-7 border border-white/10 card-hover text-center group">
                <div className={`w-20 h-20 rounded-full bg-gradient-to-br ${color} flex items-center justify-center text-white font-display font-bold text-2xl mx-auto mb-4 shadow-card`} aria-hidden="true">
                  {initials}
                </div>
                <h3 className="font-semibold text-white text-base mb-1 group-hover:text-gold-400 transition-colors">{name}</h3>
                <p className="text-gold-400/80 text-xs font-medium mb-3">{title}</p>
                <p className="text-white/40 text-xs leading-relaxed">{bio}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-20 relative" aria-label="Organization milestones">
        <div className="absolute inset-0 bg-gradient-to-b from-[#0a0015] to-[#1a0533]" aria-hidden="true" />
        <div className="container-custom relative z-10">
          <div className="text-center mb-14">
            <p className="text-gold-400 text-sm font-semibold uppercase tracking-widest mb-3">Our Journey</p>
            <h2 className="font-display font-bold text-4xl md:text-5xl text-white">
              Milestones & <span className="text-gradient-gold italic">Achievements</span>
            </h2>
          </div>

          <div className="max-w-3xl mx-auto relative">
            {/* Line */}
            <div className="absolute left-6 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-purple-600 via-gold-400 to-purple-600" aria-hidden="true" />

            <div className="space-y-10">
              {milestones.map((m, i) => (
                <div key={m.year} className={`relative flex gap-6 md:gap-0 ${i % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'}`}>
                  {/* Dot */}
                  <div className="absolute left-6 md:left-1/2 top-6 w-3 h-3 rounded-full bg-gold-400 border-2 border-[#0a0015] -translate-x-1/2 z-10" aria-hidden="true" />

                  <div className={`ml-14 md:ml-0 md:w-1/2 ${i % 2 === 0 ? 'md:pr-10' : 'md:pl-10'}`}>
                    <div className="glass rounded-2xl p-6 border border-white/10 hover:border-gold-400/30 transition-colors">
                      <div className="text-gold-400 font-display font-bold text-2xl mb-1">{m.year}</div>
                      <h3 className="text-white font-semibold text-lg mb-2">{m.title}</h3>
                      <p className="text-white/50 text-sm leading-relaxed">{m.description}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
