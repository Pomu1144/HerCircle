import Link from 'next/link'
import { Globe, Link2, Share2, Users, Mail, MapPin, Phone, Heart } from 'lucide-react'

const footerLinks = {
  organization: [
    { href: '/about', label: 'About Us' },
    { href: '/programs', label: 'Programs' },
    { href: '/impact', label: 'Our Impact' },
    { href: '/events', label: 'Events' },
  ],
  getInvolved: [
    { href: '/support', label: 'Support Us' },
    { href: '/support#volunteer', label: 'Volunteer' },
    { href: '/support#sponsor', label: 'Sponsor' },
    { href: '/auth/register', label: 'Join HER Circle' },
  ],
  resources: [
    { href: '/contact', label: 'Contact Us' },
    { href: '/contact#faq', label: 'FAQs' },
    { href: '/privacy', label: 'Privacy Policy' },
    { href: '/terms', label: 'Terms of Service' },
  ],
}

const socialLinks = [
  { href: 'https://instagram.com', label: 'Instagram', icon: Globe },
  { href: 'https://linkedin.com', label: 'LinkedIn', icon: Link2 },
  { href: 'https://twitter.com', label: 'Twitter / X', icon: Share2 },
  { href: 'https://facebook.com', label: 'Facebook', icon: Users },
]

export function Footer() {
  return (
    <footer className="relative bg-[#050010] border-t border-white/10 overflow-hidden" role="contentinfo">
      {/* Decorative gradient */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[1px] bg-gradient-to-r from-transparent via-gold-400/60 to-transparent" aria-hidden="true" />
      <div className="absolute -top-40 left-1/2 -translate-x-1/2 w-[400px] h-[300px] bg-purple-900/10 rounded-full blur-3xl" aria-hidden="true" />

      <div className="container-custom py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
          {/* Brand */}
          <div className="lg:col-span-2">
            <Link href="/" className="flex items-center gap-2 mb-5" aria-label="HER Circle">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-gold-400 to-gold-500 flex items-center justify-center shadow-gold">
                <span className="text-purple-950 font-display font-bold">HC</span>
              </div>
              <span className="font-display font-bold text-2xl">
                <span className="text-gradient-gold">HER</span>
                <span className="text-white/90 ml-1">Circle</span>
              </span>
            </Link>
            <p className="text-white/50 text-sm leading-relaxed mb-6 max-w-xs">
              A community of ambitious women, entrepreneurs, and professionals who believe in the power of connection, collaboration, and mutual support.
            </p>

            {/* Social links */}
            <div className="flex items-center gap-3">
              {socialLinks.map(s => (
                <a
                  key={s.href}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  className="w-9 h-9 rounded-full glass flex items-center justify-center text-white/50 hover:text-gold-400 hover:border-gold-400/30 transition-all duration-200"
                >
                  <s.icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          <div>
            <h3 className="text-white font-semibold mb-4 text-sm uppercase tracking-wider">Organization</h3>
            <ul className="space-y-2.5" role="list">
              {footerLinks.organization.map(l => (
                <li key={l.href}>
                  <Link href={l.href} className="text-white/50 hover:text-gold-400 text-sm transition-colors">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-4 text-sm uppercase tracking-wider">Get Involved</h3>
            <ul className="space-y-2.5" role="list">
              {footerLinks.getInvolved.map(l => (
                <li key={l.href}>
                  <Link href={l.href} className="text-white/50 hover:text-gold-400 text-sm transition-colors">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-4 text-sm uppercase tracking-wider">Resources</h3>
            <ul className="space-y-2.5 mb-6" role="list">
              {footerLinks.resources.map(l => (
                <li key={l.href}>
                  <Link href={l.href} className="text-white/50 hover:text-gold-400 text-sm transition-colors">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>

            <div className="space-y-2">
              <a href="mailto:hello@hercircle.org" className="flex items-center gap-2 text-white/50 hover:text-gold-400 text-xs transition-colors">
                <Mail className="w-3.5 h-3.5" /> hello@hercircle.org
              </a>
              <span className="flex items-center gap-2 text-white/50 text-xs">
                <MapPin className="w-3.5 h-3.5" /> United States
              </span>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-white/30 text-xs">
            © {new Date().getFullYear()} HER Circle. All rights reserved. A registered nonprofit organization.
          </p>
          <p className="flex items-center gap-1.5 text-white/30 text-xs">
            Made with <Heart className="w-3 h-3 text-gold-400 fill-gold-400" aria-label="love" /> for ambitious women everywhere
          </p>
        </div>
      </div>
    </footer>
  )
}
