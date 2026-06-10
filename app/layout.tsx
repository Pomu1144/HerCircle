import type { Metadata, Viewport } from 'next'
import './globals.css'
import { Navigation } from '@/components/layout/Navigation'
import { Footer } from '@/components/layout/Footer'
import { Toaster } from '@/components/ui/Toaster'
import { Providers } from './providers'

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#4B1D95',
}

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_APP_URL ?? 'http://localhost:3000'),
  title: {
    default: 'HER Circle — Where Ambitious Women Connect & Grow',
    template: '%s | HER Circle',
  },
  description:
    'HER Circle is a community of ambitious women, entrepreneurs, professionals, and business owners who believe in the power of connection, collaboration, and mutual support.',
  keywords: ['women empowerment', 'nonprofit', 'women network', 'entrepreneurship', 'leadership', 'community'],
  authors: [{ name: 'HER Circle' }],
  creator: 'HER Circle',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: process.env.NEXT_PUBLIC_APP_URL,
    siteName: 'HER Circle',
    title: 'HER Circle — Where Ambitious Women Connect & Grow',
    description:
      'A community of ambitious women, entrepreneurs, and professionals building businesses and creating meaningful impact.',
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'HER Circle' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'HER Circle',
    description: 'Where ambitious women connect, collaborate, grow, and succeed together.',
    images: ['/og-image.png'],
  },
  robots: { index: true, follow: true },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&family=Playfair+Display:ital,wght@0,400;0,600;0,700;0,800;1,400;1,600&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="font-sans antialiased">
        <Providers>
          <Navigation />
          <main>{children}</main>
          <Footer />
          <Toaster />
        </Providers>
      </body>
    </html>
  )
}
