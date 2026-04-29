'use client'

import { useState } from 'react'
import { useIntersectionObserver } from '@/lib/hooks'
import { Badge } from '@/app/components/ui/Badge'
import { cn } from '@/lib/utils'

const faqs = [
  {
    question: 'Quanto custa trabalhar com a Outpost?',
    answer:
      'Três componentes: taxa de implementação única (em torno de R$ 5k), mensalidade de operação e percentual sobre comissões geradas pelo sistema. Os valores finais são definidos no diagnóstico, de acordo com seu volume e complexidade de operação.',
  },
  {
    question: 'Em quanto tempo começa a dar resultado?',
    answer:
      'Implementação leva 21 a 30 dias. A partir daí, os primeiros ajustes de funil aparecem em 30 a 60 dias. Resultado sustentável e escala, de 90 dias em diante.',
  },
  {
    question: 'Preciso já ter CRM, tráfego pago, estrutura?',
    answer:
      'Não. Avaliamos no diagnóstico o que você já tem e o que precisa. Atendemos desde corretor que só tem WhatsApp até quem já usa CV CRM, Kommo ou RD Station.',
  },
  {
    question: 'Vocês garantem resultado?',
    answer:
      'Garantimos processo, não número mágico. Nosso modelo de percentual sobre resultado já é a maior prova de que acreditamos no que entregamos — só crescemos se você crescer. No diagnóstico somos transparentes sobre o que é realista no seu caso.',
  },
  {
    question: 'E se eu já tenho SDR humano?',
    answer:
      'Ótimo. A IA não substitui necessariamente seu SDR — muitas vezes potencializa. Ele passa a cuidar dos leads já qualificados, em vez de queimar tempo com curioso. Desenhamos isso juntos no diagnóstico.',
  },
  {
    question: 'Funciona para corretor de alto padrão (imóveis R$ 3mi+)?',
    answer:
      'Sim. Na verdade, quanto maior o ticket, mais valor uma IA bem treinada agrega — porque cada lead perdido custa mais caro. A infraestrutura se adapta ao perfil do cliente final.',
  },
  {
    question: 'Como funciona o formulário que vou preencher?',
    answer:
      'É um questionário curto (4-6 minutos) para entender seu volume atual, onde estão os gargalos e se faz sentido trabalharmos juntos. Se o perfil bater, você recebe na última tela o link para agendar o diagnóstico. Se não bater, te damos um plano de ação gratuito mesmo assim.',
  },
]

export function FAQ() {
  const [open, setOpen] = useState<number | null>(null)
  const { ref, isVisible } = useIntersectionObserver<HTMLElement>({ threshold: 0.1, once: true })

  return (
    <section
      ref={ref}
      id="faq"
      className="bg-deep py-24 md:py-32"
      style={{
        opacity: isVisible ? 1 : 0,
        transform: isVisible ? 'translateY(0)' : 'translateY(8px)',
        transition: 'opacity 600ms ease-out, transform 600ms ease-out',
      }}
    >
      <div className="max-w-3xl mx-auto px-6 md:px-12 flex flex-col gap-12">

        <div className="flex flex-col gap-6">
          <Badge>DÚVIDAS FREQUENTES</Badge>
          <h2 className="flex flex-col font-sans font-semibold text-[28px] md:text-[40px] tracking-[-0.03em] leading-[1.15]">
            <span className="text-dark-primary">Perguntas reais,</span>
            <span className="text-dark-tertiary">respostas diretas.</span>
          </h2>
        </div>

        <div className="flex flex-col">
          {faqs.map(({ question, answer }, i) => (
            <div
              key={i}
              className={cn(
                'border-t border-hairline border-[var(--border-dark)]',
                i === faqs.length - 1 && 'border-b border-[var(--border-dark)]'
              )}
            >
              <button
                id={`faq-q-${i}`}
                onClick={() => setOpen(open === i ? null : i)}
                className="w-full flex items-center justify-between gap-4 py-5 text-left group cursor-pointer"
                aria-expanded={open === i}
                aria-controls={`faq-a-${i}`}
              >
                <span className="font-sans text-[16px] leading-[1.65] text-dark-primary group-hover:text-dark-secondary transition-colors">
                  {question}
                </span>
                <span className="font-sans text-[20px] leading-none text-dark-meta shrink-0 select-none" aria-hidden="true">
                  {open === i ? '−' : '+'}
                </span>
              </button>
              {open === i && (
                <div
                  id={`faq-a-${i}`}
                  role="region"
                  aria-labelledby={`faq-q-${i}`}
                >
                  <p className="font-sans text-[15px] leading-[1.65] text-dark-secondary pb-6 max-w-[560px]">
                    {answer}
                  </p>
                </div>
              )}
            </div>
          ))}
        </div>

      </div>
    </section>
  )
}
