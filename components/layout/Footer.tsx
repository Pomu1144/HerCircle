import Link from 'next/link'
import { Globe, Link2, Share2, Users, Mail, MapPin, Heart } from 'lucide-react'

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
    <footer className="bg-gray-900 text-white" role="contentinfo">
      <div className="container-custom py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
          {/* Brand */}
          <div className="lg:col-span-2">
            <Link href="/" className="flex items-center gap-2 mb-5" aria-label="HER Circle">
              <div className="w-10 h-10 rounded-full bg-rose-700 flex items-center justify-center">
                <span className="text-white font-display font-bold">HC</span>
              </div>
              <span className="font-display font-bold text-2xl">
                <span className="text-rose-400">HER</span>
                <span className="text-white ml-1">Circle</span>
              </span>
            </Link>
            <p className="text-gray-400 text-sm leading-relaxed mb-6 max-w-xs">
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
                  className="w-9 h-9 rounded-full bg-gray-800 flex items-center justify-center text-gray-400 hover:bg-rose-800 hover:text-white transition-all duration-200"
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
                  <Link href={l.href} className="text-gray-400 hover:text-white text-sm transition-colors">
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
                  <Link href={l.href} className="text-gray-400 hover:text-white text-sm transition-colors">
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
                  <Link href={l.href} className="text-gray-400 hover:text-white text-sm transition-colors">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>

            <div className="space-y-2">
              <a href="mailto:hello@hercircle.org" className="flex items-center gap-2 text-gray-400 hover:text-white text-xs transition-colors">
                <Mail className="w-3.5 h-3.5" /> hello@hercircle.org
              </a>
              <span className="flex items-center gap-2 text-gray-400 text-xs">
                <MapPin className="w-3.5 h-3.5" /> United States
              </span>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 pt-6 border-t border-gray-800 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-gray-500 text-xs">
            © {new Date().getFullYear()} HER Circle. All rights reserved. A registered nonprofit organization.
          </p>
          <p className="flex items-center gap-1.5 text-gray-500 text-xs">
            Made with <Heart className="w-3 h-3 text-rose-400 fill-rose-400" aria-label="love" /> for ambitious women everywhere
          </p>
        </div>
      </div>
    </footer>
  )
}
