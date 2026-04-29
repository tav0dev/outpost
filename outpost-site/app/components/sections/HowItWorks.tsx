'use client'

import { useIntersectionObserver } from '@/lib/hooks'
import { Badge } from '@/app/components/ui/Badge'

const withoutOutpost = [
  'Lead entra → você está em reunião → ele espera 2 horas',
  '67% dos leads nunca recebem resposta em tempo hábil',
  'Sábado e domingo: zero atendimento',
  'Você ou SDR fazendo trabalho que IA resolve',
  'Leads frios esquecidos no funil',
  'Nenhuma visibilidade do que está acontecendo',
]

const withOutpost = [
  'Lead entra → IA responde em 27 segundos',
  '100% dos leads atendidos, qualificados, categorizados',
  'Operação contínua, 24/7, incluindo madrugada',
  'Você foca em fechar, não em atender',
  'Follow-up automático em leads frios',
  'Dashboard vivo com métricas de cada etapa',
]

export function HowItWorks() {
  const { ref, isVisible } = useIntersectionObserver<HTMLElement>({ threshold: 0.1, once: true })

  return (
    <section
      ref={ref}
      id="how"
      className="bg-surface py-24 md:py-32"
      style={{
        opacity: isVisible ? 1 : 0,
        transform: isVisible ? 'translateY(0)' : 'translateY(8px)',
        transition: 'opacity 600ms ease-out, transform 600ms ease-out',
      }}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex flex-col gap-12">

        <div className="flex flex-col gap-6 max-w-[640px]">
          <Badge>O PROBLEMA</Badge>
          <h2 className="flex flex-col font-sans font-semibold text-[28px] md:text-[44px] tracking-[-0.03em] leading-[1.15]">
            <span className="text-light-primary">Todo corretor acha que atende rápido.</span>
            <span className="text-light-tertiary">Os dados dizem outra coisa.</span>
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-4">
          <div className="bg-canvas border-hairline border-[var(--border-light)] rounded-xl p-8 flex flex-col gap-6">
            <span className="font-mono text-[11px] uppercase tracking-[0.25em] leading-none text-light-meta">
              01 / SEM OUTPOST
            </span>
            <ul className="flex flex-col gap-3">
              {withoutOutpost.map((item) => (
                <li key={item} className="font-sans text-[15px] leading-[1.6] text-light-secondary flex gap-3">
                  <span className="text-light-meta mt-0.5 shrink-0">—</span>
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-deep border-hairline border-[var(--border-dark)] rounded-xl p-8 flex flex-col gap-6">
            <span className="font-mono text-[11px] uppercase tracking-[0.25em] leading-none text-accent">
              02 / COM OUTPOST
            </span>
            <ul className="flex flex-col gap-3">
              {withOutpost.map((item) => (
                <li key={item} className="font-sans text-[15px] leading-[1.6] text-dark-secondary flex gap-3">
                  <span className="text-accent mt-0.5 shrink-0">→</span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="flex flex-col items-center gap-4 max-w-[640px] mx-auto text-center">
          <p className="font-sans text-[17px] leading-[1.6] text-light-secondary">
            Cada hora útil que você passa atendendo é uma comissão que escapa por outra porta. Isso não se conserta dormindo menos.
          </p>
          <p className="font-sans text-[16px] leading-[1.65] text-light-tertiary max-w-[580px]">
            Mais esforço não resolve um problema de estrutura.{' '}
            <span className="text-accent font-medium">A gente constrói a estrutura.</span>
          </p>
        </div>

      </div>
    </section>
  )
}
