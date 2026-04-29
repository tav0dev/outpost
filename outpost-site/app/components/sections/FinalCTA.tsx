'use client'

import { useIntersectionObserver } from '@/lib/hooks'

export function FinalCTA() {
  const { ref, isVisible } = useIntersectionObserver<HTMLElement>({ threshold: 0.1, once: true })

  return (
    <section
      ref={ref}
      id="cta"
      className="bg-deep py-24 md:py-32"
      style={{
        opacity: isVisible ? 1 : 0,
        transform: isVisible ? 'translateY(0)' : 'translateY(8px)',
        transition: 'opacity 600ms ease-out, transform 600ms ease-out',
      }}
    >
      <div className="max-w-3xl mx-auto px-6 md:px-12 flex flex-col items-center gap-10 text-center">

        <div className="w-10 h-[2px] bg-accent" />

        <p className="font-sans text-[18px] leading-[1.6] text-dark-secondary max-w-[520px]">
          Você já entendeu o que está em jogo. A próxima decisão é simples.
        </p>

        <h2 className="flex flex-col font-sans font-semibold text-[36px] md:text-[56px] tracking-[-0.04em] leading-[1.04]">
          <span className="text-dark-primary">Você não precisa</span>
          <span className="text-dark-primary">de mais um curso.</span>
          <em className="not-italic font-normal text-accent">Precisa de uma operação.</em>
        </h2>

        <p className="font-sans text-[17px] leading-[1.6] text-dark-secondary max-w-[520px]">
          Se você é corretor de alta performance e seu problema é atender todos os leads que chegam — a conversa começa com um diagnóstico. 4 minutos para preencher o formulário, 45 minutos de call, plano de ação saindo garantido.
        </p>

        <a
          href="https://tally.so/r/PLACEHOLDER"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center font-sans font-medium text-[16px] tracking-[-0.005em] leading-none px-7 py-3.5 bg-accent text-white rounded-[999px] hover:bg-accent-hover active:bg-accent-active transition-colors"
        >
          Agendar diagnóstico →
        </a>

        <p className="font-mono text-[11px] uppercase tracking-[0.25em] leading-none text-dark-meta">
          ATENDEMOS 5 DIAGNÓSTICOS POR SEMANA · SÓ QUEM PREENCHE O FORMULÁRIO
        </p>

      </div>
    </section>
  )
}
