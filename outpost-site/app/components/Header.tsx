import { StatusDot } from '@/app/components/ui/StatusDot'

export function Header() {
  return (
    <header className="sticky top-0 z-50 w-full bg-deep border-b border-hairline border-[var(--border-dark)]">
      <div className="max-w-7xl mx-auto px-6 md:px-12 h-14 flex items-center justify-between">
        <span className="font-sans font-medium text-[16px] tracking-[-0.005em] text-dark-primary">
          outpost
        </span>
        <StatusDot />
      </div>
    </header>
  )
}
