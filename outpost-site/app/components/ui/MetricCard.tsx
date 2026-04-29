import { cn } from '@/lib/utils'
import { Card } from './Card'

interface MetricCardProps {
  label: string
  value: string
  description: string
  positive?: boolean
  className?: string
}

export function MetricCard({ label, value, description, positive = false, className }: MetricCardProps) {
  return (
    <Card variant="dark" className={cn('p-6 flex flex-col gap-3', className)}>
      <span className="font-mono text-[11px] uppercase tracking-[0.25em] leading-none text-dark-meta">
        {label}
      </span>
      <span
        className={cn(
          'font-sans font-semibold text-[36px] tracking-[-0.04em] leading-none',
          positive ? 'text-accent' : 'text-dark-primary'
        )}
      >
        {value}
      </span>
      <span className="font-sans text-[14px] leading-[1.5] text-dark-secondary">
        {description}
      </span>
    </Card>
  )
}
