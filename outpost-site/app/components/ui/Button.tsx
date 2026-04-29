import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '@/lib/utils'

const buttonVariants = cva(
  'inline-flex items-center justify-center font-sans font-medium leading-none transition-colors cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed',
  {
    variants: {
      variant: {
        primary:
          'bg-accent text-white rounded-[999px] hover:bg-accent-hover active:bg-accent-active',
        secondary:
          'bg-transparent text-dark-secondary border-hairline border-[var(--border-dark)] rounded-xl hover:bg-elevated',
        link: 'bg-transparent text-dark-secondary underline-offset-4 hover:underline',
      },
      size: {
        default: 'text-[14px] tracking-[-0.005em] px-5 py-2.5',
        large:   'text-[16px] tracking-[-0.005em] px-7 py-3.5',
      },
    },
    defaultVariants: {
      variant: 'primary',
      size: 'default',
    },
  }
)

interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {}

export function Button({ variant, size, className, ...props }: ButtonProps) {
  return (
    <button
      className={cn(buttonVariants({ variant, size }), className)}
      {...props}
    />
  )
}
