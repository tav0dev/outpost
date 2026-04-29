'use client'

import { useIntersectionObserver } from '@/lib/hooks'
import { Badge } from '@/app/components/ui/Badge'
import { MetricCard } from '@/app/components/ui/MetricCard'

const metrics = [
  {
    label: 'TEMPO DE RESPOSTA',
    value: '27s',
    description: 'tempo médio da IA no WhatsApp em ambiente de teste contínuo',
    positive: true,
  },
  {
    label: 'PRECISÃO',
    value: '94%',
    description: 'taxa de acerto na qualificação automática (validada em 100+ conversas)',
    positive: true,
  },
  {
    label: 'VOLUME SIMULTÂNEO',
    value: '100+',
    description: 'conversas atendidas em paralelo sem queda de qualidade',
    positive: true,
  },
  {
    label: 'IMPLEMENTAÇÃO',
    value: '30d',
    description: 'prazo padrão da assinatura à operação completa',
    positive: true,
  },
]

export function Authority() {
  const { ref, isVisible } = useIntersectionObserver<HTMLElement>({ threshold: 0.1, once: true })

  return (
    <section
      ref={ref}
      id="authority"
      className="bg-surface py-24 md:py-32"
      style={{
        opacity: isVisible ? 1 : 0,
        transform: isVisible ? 'translateY(0)' : 'translateY(8px)',
        transition: 'opacity 600ms ease-out, transform 600ms ease-out',
      }}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex flex-col gap-16">

        <div className="flex flex-col gap-6 max-w-[640px]">
          <Badge>QUEM CONSTRÓI · O QUE FUNCIONA</Badge>
          <h2 className="flex flex-col font-sans font-semibold text-[28px] md:text-[40px] tracking-[-0.03em] leading-[1.15]">
            <span className="text-light-primary">Construído por quem viveu o problema.</span>
            <span className="text-light-tertiary">Comprovado pelos números.</span>
          </h2>
        </div>

        {/* Founder block */}
        <div className="grid md:grid-cols-2 gap-12 items-start">
          <div className="aspect-[4/5] max-w-[360px] bg-canvas rounded-xl flex items-center justify-center border-hairline border-[var(--border-light)]">
            <span className="font-mono text-[11px] uppercase tracking-[0.25em] text-light-meta">foto</span>
          </div>

          <div className="flex flex-col gap-6">
            <div className="flex flex-col gap-1">
              <h3 className="font-sans font-semibold text-[28px] tracking-[-0.02em] leading-[1.3] text-light-primary">
                [NOME DO FUNDADOR]
              </h3>
              <p className="font-sans text-[15px] leading-none text-light-secondary">
                Fundador · outpost group
              </p>
            </div>
            <div className="flex flex-col gap-4">
              {[
                '[Lorem ipsum: background e trajetória profissional do fundador no mercado imobiliário]',
                '[Lorem ipsum: conexão pessoal com o problema que a Outpost resolve]',
                '[Lorem ipsum: visão de longo prazo da empresa e o que motiva a construção desta infraestrutura]',
              ].map((para, i) => (
                <p key={i} className="font-sans text-[16px] leading-[1.65] text-light-secondary">
                  {para}
                </p>
              ))}
            </div>
            <p className="font-mono text-[11px] uppercase tracking-[0.25em] leading-[1.5] text-light-meta">
              EXPERIÊNCIA → [X+ anos] · [Y empresas] · [Z funis]
            </p>
            <div className="flex items-center gap-4">
              <a
                href="#"
                target="_blank"
                rel="noopener noreferrer"
                className="font-sans text-[14px] text-light-secondary hover:text-light-primary underline-offset-4 hover:underline transition-colors"
              >
                LinkedIn
              </a>
              <a
                href="mailto:contato@outpostgroup.com.br"
                className="font-sans text-[14px] text-light-secondary hover:text-light-primary underline-offset-4 hover:underline transition-colors"
              >
                Email
              </a>
            </div>
          </div>
        </div>

        {/* Editorial divider */}
        <div className="flex flex-col items-center gap-4">
          <span className="font-mono text-[11px] uppercase tracking-[0.25em] text-light-meta">
            A INFRAESTRUTURA
          </span>
          <div className="w-20 h-[0.5px] bg-[var(--border-light)]" />
        </div>

        {/* Tech metrics */}
        <div className="flex flex-col gap-8">
          <div className="flex flex-col gap-2">
            <h3 className="font-sans font-medium text-[22px] tracking-[-0.02em] leading-[1.3] text-light-primary">
              O que a infraestrutura já comprovou.
            </h3>
            <p className="font-sans text-[16px] leading-[1.65] text-light-secondary max-w-[560px]">
              Métricas medidas em ambiente de operação real. Auditáveis sob demanda em qualquer diagnóstico.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {metrics.map((m) => (
              <MetricCard key={m.label} {...m} />
            ))}
          </div>
          <p className="font-sans text-[16px] leading-[1.65] text-light-secondary text-center max-w-[600px] mx-auto">
            Essas métricas vêm de medições contínuas.{' '}
            <span className="text-light-primary font-medium">No diagnóstico, você vê tudo por dentro.</span>
          </p>
        </div>

      </div>
    </section>
  )
}
