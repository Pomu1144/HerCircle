import { Target, Eye, Star } from 'lucide-react'

export function MissionSection() {
  return (
    <section className="py-24 relative overflow-hidden" aria-label="Mission and values">
      <div className="absolute inset-0 bg-gradient-to-b from-[#0a0015] to-[#1a0533]" aria-hidden="true" />
      <div className="absolute right-0 top-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-gold-400/5 rounded-full blur-[100px]" aria-hidden="true" />

      <div className="container-custom relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left: Mission text */}
          <div>
            <p className="text-gold-400 text-sm font-semibold uppercase tracking-widest mb-4">Why We Exist</p>
            <h2 className="font-display font-bold text-4xl md:text-5xl text-white leading-tight mb-6">
              Empowering Women to{' '}
              <span className="text-gradient-gold italic">Lead, Build,</span>{' '}
              & Thrive Together
            </h2>
            <p className="text-white/60 text-lg leading-relaxed mb-8">
              HER Circle was born from a simple belief: <em className="text-gold-400 not-italic font-medium">success is stronger when women support women</em>. We bring together driven, talented women to create opportunities for collaboration, visibility, learning, and growth.
            </p>
            <p className="text-white/60 leading-relaxed">
              Through meaningful relationships, educational opportunities, mentorship, business development, and community engagement, HER Circle helps women expand their networks, increase their visibility, and access opportunities that contribute to their success.
            </p>
          </div>

          {/* Right: Cards */}
          <div className="grid gap-5">
            {[
              {
                icon: Target,
                title: 'Our Mission',
                body: 'To empower ambitious women by creating a supportive community that fosters business growth, leadership development, collaboration, and lasting connections.',
                color: 'from-purple-600/20 to-purple-900/5',
                border: 'border-purple-500/30',
                iconBg: 'bg-purple-700/50',
              },
              {
                icon: Eye,
                title: 'Our Vision',
                body: 'To become a trusted and influential network where women can grow their businesses, strengthen their leadership, build meaningful relationships, and achieve their ambitions together.',
                color: 'from-gold-400/10 to-gold-400/5',
                border: 'border-gold-400/30',
                iconBg: 'bg-gold-400/20',
              },
              {
                icon: Star,
                title: 'Our Values',
                body: 'Empowerment, Collaboration, Inclusivity, Integrity, Excellence, and Community. These principles guide every decision we make.',
                color: 'from-purple-600/10 to-transparent',
                border: 'border-white/10',
                iconBg: 'bg-white/10',
              },
            ].map(({ icon: Icon, title, body, color, border, iconBg }) => (
              <div key={title} className={`glass-dark rounded-2xl p-6 bg-gradient-to-br ${color} border ${border} card-hover group`}>
                <div className={`w-10 h-10 rounded-xl ${iconBg} flex items-center justify-center mb-4`}>
                  <Icon className="w-5 h-5 text-gold-400" aria-hidden="true" />
                </div>
                <h3 className="font-semibold text-white text-lg mb-2">{title}</h3>
                <p className="text-white/60 text-sm leading-relaxed">{body}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
