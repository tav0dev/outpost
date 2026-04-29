'use client'

import { useIntersectionObserver } from '@/lib/hooks'
import { Badge } from '@/app/components/ui/Badge'
import { Card } from '@/app/components/ui/Card'
import { Trophy, Building2, KeyRound, Landmark } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import { cn } from '@/lib/utils'

interface Vertical {
  id: string
  active: boolean
  icon: LucideIcon
  title: string
  description: string
  link: string
  linkLabel: string
}

const verticals: Vertical[] = [
  {
    id: 'corretores',
    active: true,
    icon: Trophy,
    title: 'Corretores autônomos',
    description: 'Para quem já fatura 6 dígitos e quer escalar sem virar gerente de equipe.',
    link: '#cta',
    linkLabel: 'Saber mais →',
  },
  {
    id: 'imobiliarias',
    active: false,
    icon: Building2,
    title: 'Imobiliárias',
    description: 'Para gestores que querem padronizar atendimento, dobrar produtividade do time e controlar o funil inteiro.',
    link: '#',
    linkLabel: 'Lista de espera →',
  },
  {
    id: 'locacao',
    active: false,
    icon: KeyRound,
    title: 'Locação',
    description: 'Para operações que querem reduzir vacância, acelerar fechamento e automatizar documentação.',
    link: '#',
    linkLabel: 'Lista de espera →',
  },
  {
    id: 'incorporadoras',
    active: false,
    icon: Landmark,
    title: 'Incorporadoras',
    description: 'Para quem lança empreendimentos e quer tratar cada VGV como máquina de conversão.',
    link: '#',
    linkLabel: 'Lista de espera →',
  },
]

export function ForWho() {
  const { ref, isVisible } = useIntersectionObserver<HTMLElement>({ threshold: 0.1, once: true })

  return (
    <section
      ref={ref}
      id="forwho"
      className="bg-deep py-24 md:py-32"
      style={{
        opacity: isVisible ? 1 : 0,
        transform: isVisible ? 'translateY(0)' : 'translateY(8px)',
        transition: 'opacity 600ms ease-out, transform 600ms ease-out',
      }}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex flex-col gap-12">

        <div className="flex flex-col gap-6 max-w-[640px]">
          <Badge>VERTICAIS</Badge>
          <h2 className="flex flex-col font-sans font-semibold text-[28px] md:text-[40px] tracking-[-0.03em] leading-[1.15]">
            <span className="text-dark-primary">Cada vertical do mercado imobiliário</span>
            <span className="text-dark-tertiary">tem uma operação. A gente constrói cada uma.</span>
          </h2>
          <p className="font-sans text-[17px] leading-[1.6] text-dark-secondary max-w-[580px]">
            Começamos pelo profissional que mais perde dinheiro com má estrutura: o corretor autônomo de alta performance. Em seguida, levamos o método para os demais segmentos.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {verticals.map(({ id, active, icon: Icon, title, description, link, linkLabel }) => (
            <Card
              key={id}
              variant={active ? 'accent' : 'dark'}
              className={cn('p-8 flex flex-col gap-6', !active && 'opacity-70')}
            >
              <div className="flex items-center justify-between">
                {active ? (
                  <span className="font-mono text-[11px] uppercase tracking-[0.25em] leading-none text-accent flex items-center gap-2">
                    <span className="w-[5px] h-[5px] rounded-full bg-accent inline-block" aria-hidden="true" />
                    ATIVO
                  </span>
                ) : (
                  <span className="font-mono text-[11px] uppercase tracking-[0.25em] leading-none text-dark-meta">
                    EM BREVE
                  </span>
                )}
                <Icon size={20} className={active ? 'text-accent' : 'text-dark-meta'} />
              </div>
              <div className="flex flex-col gap-2">
                <h3 className="font-sans font-medium text-[20px] tracking-[-0.02em] leading-[1.3] text-dark-primary">
                  {title}
                </h3>
                <p className="font-sans text-[14px] leading-[1.6] text-dark-secondary">{description}</p>
              </div>
              <a
                href={link}
                className={cn(
                  'font-sans text-[14px] leading-none self-start underline-offset-4 hover:underline transition-colors',
                  active ? 'text-accent' : 'text-dark-meta'
                )}
              >
                {linkLabel}
              </a>
            </Card>
          ))}
        </div>

      </div>
    </section>
  )
}
