import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '@/lib/utils'

const cardVariants = cva('rounded-xl', {
  variants: {
    variant: {
      dark:   'bg-elevated border-hairline border-[var(--border-dark)]',
      light:  'bg-canvas border-hairline border-[var(--border-light)]',
      accent: 'bg-elevated border-hairline border-[var(--border-accent)]',
    },
  },
  defaultVariants: {
    variant: 'dark',
  },
})

interface CardProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof cardVariants> {}

export function Card({ variant, className, ...props }: CardProps) {
  return (
    <div
      className={cn(cardVariants({ variant }), className)}
      {...props}
    />
  )
}
