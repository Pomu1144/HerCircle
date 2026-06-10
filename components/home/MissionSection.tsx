import { Target, Eye, Star } from 'lucide-react'

const cards = [
  {
    icon: Target,
    title: 'Our Mission',
    body: 'To empower ambitious women by creating a supportive community that fosters business growth, leadership development, collaboration, and lasting connections.',
  },
  {
    icon: Eye,
    title: 'Our Vision',
    body: 'To become a trusted and influential network where women can grow their businesses, strengthen their leadership, and achieve their ambitions together.',
  },
  {
    icon: Star,
    title: 'Our Values',
    body: 'Empowerment, Collaboration, Inclusivity, Integrity, Excellence, and Community — the principles guiding every decision we make.',
  },
]

export function MissionSection() {
  return (
    <section className="bg-gray-50 py-40" aria-label="Mission and values">
      <div className="container-custom">

        {/* Header */}
        <div className="max-w-3xl mb-20">
          <p className="text-rose-700 font-semibold text-sm uppercase tracking-[0.2em] mb-6">Why We Exist</p>
          <h2 className="font-display font-bold text-gray-900 leading-tight mb-8"
              style={{ fontSize: 'clamp(2.25rem, 4vw, 3.5rem)' }}>
            Empowering Women to{' '}
            <em className="text-rose-700 not-italic">Lead, Build,</em>{' '}
            &amp; Thrive Together
          </h2>
          <p className="text-gray-500 text-xl leading-relaxed">
            HER Circle was born from a simple belief:{' '}
            <span className="text-rose-700 font-medium">success is stronger when women support women.</span>{' '}
            We bring together driven, talented women to create opportunities for collaboration, visibility, and growth.
          </p>
        </div>

        {/* Cards */}
        <div className="grid md:grid-cols-3 gap-8">
          {cards.map(({ icon: Icon, title, body }) => (
            <div
              key={title}
              className="bg-white rounded-3xl p-10 border border-gray-100 shadow-sm hover:shadow-md transition-shadow"
            >
              <div className="w-14 h-14 rounded-2xl bg-rose-50 flex items-center justify-center mb-8">
                <Icon className="w-7 h-7 text-rose-700" aria-hidden="true" />
              </div>
              <h3 className="font-display font-bold text-gray-900 text-2xl mb-4">{title}</h3>
              <p className="text-gray-500 text-base leading-relaxed">{body}</p>
            </div>
          ))}
        </div>

      </div>
    </section>
  )
}
