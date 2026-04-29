'use client'

import { useIntersectionObserver } from '@/lib/hooks'
import { Badge } from '@/app/components/ui/Badge'
import { MetricCard } from '@/app/components/ui/MetricCard'
import { Play } from 'lucide-react'

export function Demo() {
  const { ref, isVisible } = useIntersectionObserver<HTMLElement>({ threshold: 0.1, once: true })

  return (
    <section
      ref={ref}
      id="demo"
      className="bg-deep py-24 md:py-32"
      style={{
        opacity: isVisible ? 1 : 0,
        transform: isVisible ? 'translateY(0)' : 'translateY(8px)',
        transition: 'opacity 600ms ease-out, transform 600ms ease-out',
      }}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex flex-col items-center gap-12">

        <p className="font-mono text-[11px] uppercase tracking-[0.25em] leading-none text-dark-meta text-center">
          O lead que chegou às 23h ontem já fechou com outro corretor.
        </p>

        <div className="flex flex-col items-center gap-6 text-center max-w-[640px]">
          <Badge>OUTPOST EM AÇÃO</Badge>
          <h2 className="flex flex-col font-sans font-semibold text-[32px] md:text-[48px] tracking-[-0.035em] leading-[1.08]">
            <span className="text-dark-primary">Veja em 60 segundos</span>
            <span className="text-dark-tertiary">como funciona.</span>
          </h2>
          <p className="font-sans text-[17px] leading-[1.6] tracking-[-0.005em] text-dark-secondary max-w-[520px]">
            A operação comercial que o seu negócio imobiliário precisa, em uma demonstração direta.
          </p>
        </div>

        <div className="w-full max-w-3xl aspect-video bg-elevated border-hairline border-[var(--border-dark)] rounded-xl flex items-center justify-center">
          <Play size={48} className="text-accent" />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 w-full max-w-3xl">
          <MetricCard label="TEMPO" value="27s" description="resposta média no WhatsApp" positive />
          <MetricCard label="OPERAÇÃO" value="24/7" description="sem pausa, sem turnover" positive />
          <MetricCard label="IMPLEMENTAÇÃO" value="30d" description="da assinatura à operação" positive />
        </div>

      </div>
    </section>
  )
}
