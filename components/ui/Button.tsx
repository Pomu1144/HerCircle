import { cn } from '@/lib/utils'
import { forwardRef } from 'react'

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'gold' | 'outline' | 'ghost' | 'danger'
  size?: 'sm' | 'md' | 'lg' | 'xl'
  loading?: boolean
  icon?: React.ReactNode
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = 'primary', size = 'md', loading, icon, children, disabled, ...props }, ref) => {
    const base = 'inline-flex items-center justify-center gap-2 font-semibold rounded-full transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed'

    const variants = {
      primary: 'bg-gradient-to-r from-purple-800 to-purple-600 text-white shadow-purple hover:shadow-glow-purple hover:-translate-y-0.5',
      gold: 'bg-gradient-to-r from-gold-400 to-gold-300 text-purple-950 shadow-gold hover:shadow-glow-gold hover:-translate-y-0.5',
      outline: 'border-2 border-purple-700 text-purple-300 hover:bg-purple-900/30 hover:border-purple-500',
      ghost: 'text-white/70 hover:text-white hover:bg-white/10',
      danger: 'bg-red-600 text-white hover:bg-red-700 hover:-translate-y-0.5',
    }

    const sizes = {
      sm: 'px-4 py-1.5 text-sm',
      md: 'px-6 py-2.5 text-sm',
      lg: 'px-8 py-3 text-base',
      xl: 'px-10 py-4 text-lg',
    }

    return (
      <button
        ref={ref}
        className={cn(base, variants[variant], sizes[size], className)}
        disabled={disabled || loading}
        {...props}
      >
        {loading ? (
          <span className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin" />
        ) : icon}
        {children}
      </button>
    )
  }
)
Button.displayName = 'Button'
