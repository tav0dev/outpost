'use client'

import { useIntersectionObserver } from '@/lib/hooks'
import { Badge } from '@/app/components/ui/Badge'
import { Card } from '@/app/components/ui/Card'
import { Target, MessageCircle, GitBranch, TrendingUp } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'

interface Pillar {
  number: string
  icon: LucideIcon
  title: string
  description: string
}

const pillars: Pillar[] = [
  {
    number: '01',
    icon: Target,
    title: 'Atração',
    description: 'Leads qualificados entrando todos os dias, no custo certo. Acaba a dependência de indicação e sorte.',
  },
  {
    number: '02',
    icon: MessageCircle,
    title: 'Qualificação',
    description: 'Curioso e comprador são separados antes de chegar em você. Seu tempo só é gasto com lead pronto.',
  },
  {
    number: '03',
    icon: GitBranch,
    title: 'Conversão',
    description: 'Nenhum lead esquecido, nenhum follow-up perdido. O funil vira sistema, não memória.',
  },
  {
    number: '04',
    icon: TrendingUp,
    title: 'Escala',
    description: 'Seu sistema melhora todo mês sem você pensar nele. Crescimento deixa de depender da sua agenda.',
  },
]

export function Ecosystem() {
  const { ref, isVisible } = useIntersectionObserver<HTMLElement>({ threshold: 0.1, once: true })

  return (
    <section
      ref={ref}
      id="ecosystem"
      className="bg-deep py-24 md:py-32"
      style={{
        opacity: isVisible ? 1 : 0,
        transform: isVisible ? 'translateY(0)' : 'translateY(8px)',
        transition: 'opacity 600ms ease-out, transform 600ms ease-out',
      }}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex flex-col gap-12">

        <div className="flex flex-col items-center gap-6 text-center max-w-[640px] mx-auto">
          <Badge>O QUE FAZEMOS</Badge>
          <h2 className="flex flex-col font-sans font-semibold text-[28px] md:text-[40px] tracking-[-0.03em] leading-[1.15]">
            <span className="text-dark-primary">Quatro pilares integrados.</span>
            <span className="text-dark-tertiary">Um único sistema.</span>
          </h2>
          <p className="font-sans text-[17px] leading-[1.6] text-dark-secondary max-w-[580px]">
            Você pode contratar atração, qualificação, conversão e análise separadamente no mercado. Junto, funcionando como infraestrutura, só aqui.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {pillars.map(({ number, icon: Icon, title, description }) => (
            <Card key={number} variant="dark" className="p-8 flex flex-col gap-6">
              <div className="flex items-center justify-between">
                <span className="font-mono text-[11px] uppercase tracking-[0.25em] text-dark-meta">{number}</span>
                <Icon size={20} className="text-dark-meta" />
              </div>
              <div className="flex flex-col gap-2">
                <h3 className="font-sans font-medium text-[22px] tracking-[-0.02em] leading-[1.3] text-dark-primary">
                  {title}
                </h3>
                <p className="font-sans text-[15px] leading-[1.6] text-dark-secondary">{description}</p>
              </div>
            </Card>
          ))}
        </div>

        <p className="font-sans text-[17px] leading-[1.6] text-dark-secondary text-center max-w-[580px] mx-auto">
          Quatro contratos diferentes no mercado. Uma infraestrutura só aqui.
        </p>

      </div>
    </section>
  )
}
