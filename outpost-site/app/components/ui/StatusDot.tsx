import { cn } from '@/lib/utils'

interface StatusDotProps {
  label?: string
  className?: string
}

export function StatusDot({ label = 'OPERACIONAL', className }: StatusDotProps) {
  return (
    <span className={cn('inline-flex items-center gap-2', className)}>
      <span className="w-[5px] h-[5px] rounded-full bg-accent" aria-hidden="true" />
      <span className="font-mono text-[11px] uppercase tracking-[0.25em] leading-none text-accent">
        {label}
      </span>
    </span>
  )
}
