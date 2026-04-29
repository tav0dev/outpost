import { cn } from '@/lib/utils'

interface BadgeProps {
  children: React.ReactNode
  variant?: 'default' | 'outlined'
  className?: string
}

export function Badge({ children, variant = 'default', className }: BadgeProps) {
  return (
    <span
      className={cn(
        'font-mono text-[11px] uppercase tracking-[0.25em] leading-none',
        variant === 'default' && 'text-dark-meta',
        variant === 'outlined' && 'text-accent border-hairline border-[var(--border-accent)] px-2.5 py-1',
        className
      )}
    >
      {children}
    </span>
  )
}
