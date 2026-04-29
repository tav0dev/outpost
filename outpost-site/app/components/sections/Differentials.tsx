'use client'

import { useIntersectionObserver } from '@/lib/hooks'
import { Badge } from '@/app/components/ui/Badge'
import { cn } from '@/lib/utils'

const items = [
  {
    number: '01',
    title: 'Foco vertical, não agência genérica',
    description:
      'Agência tradicional roda o mesmo playbook para clínica, e-commerce e imobiliária. A gente conhece o ciclo de lead imobiliário, as objeções específicas, os CRMs do setor. Especialização não é discurso — é o que entra na qualificação da IA.',
  },
  {
    number: '02',
    title: 'Infraestrutura, não ferramenta',
    description:
      'SDR humano custa R$ 4-6k/mês, dá manutenção, sai de férias e quebra fim de semana. Software solto exige você operando. A Outpost é a operação completa instalada — tráfego, IA, CRM, dashboards — funcionando antes do mês 2.',
  },
  {
    number: '03',
    title: 'Modelo de performance',
    description:
      'Agência tradicional cobra fixo independente de você crescer. A gente cobra implementação, mensalidade e percentual sobre comissões geradas pelo sistema. Se a infraestrutura não performar, a gente não ganha essa parte.',
  },
]

export function Differentials() {
  const { ref, isVisible } = useIntersectionObserver<HTMLElement>({ threshold: 0.1, once: true })

  return (
    <section
      ref={ref}
      id="differentials"
      className="bg-surface py-24 md:py-32"
      style={{
        opacity: isVisible ? 1 : 0,
        transform: isVisible ? 'translateY(0)' : 'translateY(8px)',
        transition: 'opacity 600ms ease-out, transform 600ms ease-out',
      }}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex flex-col gap-12">

        <div className="flex flex-col gap-6 max-w-[640px]">
          <Badge>POR QUE A OUTPOST</Badge>
          <h2 className="flex flex-col font-sans font-semibold text-[28px] md:text-[40px] tracking-[-0.03em] leading-[1.15]">
            <span className="text-light-primary">Por que escolher a Outpost</span>
            <span className="text-light-tertiary">em vez de montar isso por conta própria.</span>
          </h2>
        </div>

        <div className="flex flex-col">
          {items.map(({ number, title, description }, i) => (
            <div
              key={number}
              className={cn(
                'flex flex-col md:flex-row gap-6 md:gap-10 py-10',
                'border-t border-hairline border-[var(--border-light)]',
                i === items.length - 1 && 'border-b'
              )}
            >
              <span className="font-mono text-[11px] uppercase tracking-[0.25em] leading-none text-accent shrink-0 md:w-8 pt-1">
                {number}
              </span>
              <div className="flex flex-col gap-3">
                <h3 className="font-sans font-medium text-[20px] md:text-[22px] tracking-[-0.02em] leading-[1.3] text-light-primary">
                  {title}
                </h3>
                <p className="font-sans text-[16px] leading-[1.65] text-light-secondary max-w-[640px]">
                  {description}
                </p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  )
}
