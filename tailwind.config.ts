import type { Config } from 'tailwindcss'
import forms from '@tailwindcss/forms'
import typography from '@tailwindcss/typography'

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        purple: {
          50: '#f5f0ff',
          100: '#ede0ff',
          200: '#d9c0ff',
          300: '#be95ff',
          400: '#9d5cff',
          500: '#7c3aff',
          600: '#6618ff',
          700: '#5500e8',
          800: '#4B1D95',
          900: '#3b0a7a',
          950: '#220052',
        },
        gold: {
          50: '#fffbeb',
          100: '#fef3c7',
          200: '#fde68a',
          300: '#fcd34d',
          400: '#D4AF37',
          500: '#c49b1f',
          600: '#a67c00',
          700: '#855e00',
          800: '#6b4900',
          900: '#573a00',
        },
        brand: {
          purple: '#4B1D95',
          gold: '#D4AF37',
          'purple-light': '#6D28D9',
          'purple-dark': '#3b0a7a',
          'gold-light': '#F0C94B',
          'gold-dark': '#a67c00',
        },
      },
      fontFamily: {
        sans: ['var(--font-inter)', 'system-ui', 'sans-serif'],
        display: ['var(--font-playfair)', 'Georgia', 'serif'],
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'gradient-conic': 'conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))',
        'hero-gradient': 'linear-gradient(135deg, #1a0533 0%, #4B1D95 40%, #2d0d6b 70%, #0a0015 100%)',
        'gold-gradient': 'linear-gradient(135deg, #D4AF37 0%, #F0C94B 50%, #a67c00 100%)',
        'glass-gradient': 'linear-gradient(135deg, rgba(255,255,255,0.1) 0%, rgba(255,255,255,0.05) 100%)',
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'float-delayed': 'float 6s ease-in-out 2s infinite',
        'pulse-glow': 'pulseGlow 3s ease-in-out infinite',
        'shimmer': 'shimmer 2s linear infinite',
        'fade-up': 'fadeUp 0.6s ease-out forwards',
        'fade-in': 'fadeIn 0.8s ease-out forwards',
        'slide-in-left': 'slideInLeft 0.6s ease-out forwards',
        'slide-in-right': 'slideInRight 0.6s ease-out forwards',
        'counter': 'counter 2s ease-out forwards',
        'spin-slow': 'spin 8s linear infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-20px)' },
        },
        pulseGlow: {
          '0%, 100%': { boxShadow: '0 0 20px rgba(75, 29, 149, 0.4)' },
          '50%': { boxShadow: '0 0 40px rgba(75, 29, 149, 0.8), 0 0 60px rgba(212, 175, 55, 0.3)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-1000px 0' },
          '100%': { backgroundPosition: '1000px 0' },
        },
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(30px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideInLeft: {
          '0%': { opacity: '0', transform: 'translateX(-30px)' },
          '100%': { opacity: '1', transform: 'translateX(0)' },
        },
        slideInRight: {
          '0%': { opacity: '0', transform: 'translateX(30px)' },
          '100%': { opacity: '1', transform: 'translateX(0)' },
        },
        counter: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
      },
      boxShadow: {
        'glass': '0 8px 32px 0 rgba(31, 38, 135, 0.37)',
        'gold': '0 4px 20px rgba(212, 175, 55, 0.4)',
        'purple': '0 4px 20px rgba(75, 29, 149, 0.4)',
        'card': '0 20px 60px rgba(0, 0, 0, 0.3)',
        'card-hover': '0 30px 80px rgba(0, 0, 0, 0.5)',
        'glow-purple': '0 0 30px rgba(75, 29, 149, 0.6)',
        'glow-gold': '0 0 30px rgba(212, 175, 55, 0.6)',
      },
      backdropBlur: {
        xs: '2px',
      },
    },
  },
  plugins: [
    forms,
    typography,
  ],
}

export default config
