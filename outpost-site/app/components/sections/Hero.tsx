import { Badge } from '@/app/components/ui/Badge'
import { cn } from '@/lib/utils'

const chatMessages = [
  { role: 'lead' as const, text: 'Oi, vi um anúncio de vocês. Quero entender como funciona.' },
  { role: 'ai' as const, text: 'Oi! Boa tarde. Você tem algum imóvel em vista ou está explorando opções?' },
  { role: 'lead' as const, text: 'Tenho um apartamento específico. Preciso ver as condições primeiro.' },
  { role: 'ai' as const, text: 'Entendido. Reservei 15min com nosso especialista. Amanhã às 10h funciona?' },
]

function WhatsAppMockup() {
  return (
    <div className="bg-elevated border-hairline border-[var(--border-dark)] rounded-xl p-4 w-full max-w-sm flex flex-col gap-3">
      <div className="flex items-center gap-3 pb-3 border-b border-hairline border-[var(--border-dark)]">
        {/* rounded-full intencional: simula foto de perfil de app de chat (WhatsApp); exceção consciente ao limite de 12px do design system */}
        <div className="w-8 h-8 rounded-full bg-deep border-hairline border-[var(--border-dark)] flex items-center justify-center">
          <span className="font-mono text-[10px] text-accent">IA</span>
        </div>
        <div className="flex flex-col gap-0.5">
          <span className="font-sans font-medium text-[13px] leading-none text-dark-primary">outpost IA</span>
          <span className="font-mono text-[10px] uppercase tracking-[0.15em] text-accent">online agora</span>
        </div>
      </div>
      <div className="flex flex-col gap-2">
        {chatMessages.map((msg, i) => (
          <div key={i} className={cn('flex', msg.role === 'ai' ? 'justify-end' : 'justify-start')}>
            <p
              className={cn(
                'max-w-[220px] px-3 py-2 text-[13px] leading-[1.5] rounded-xl',
                msg.role === 'lead'
                  ? 'bg-deep text-dark-secondary border-hairline border-[var(--border-dark)] rounded-tl-none'
                  : 'border-hairline border-[var(--border-accent)] text-dark-primary rounded-tr-none'
              )}
            >
              {msg.text}
            </p>
          </div>
        ))}
      </div>
    </div>
  )
}

export function Hero() {
  return (
    <section id="hero" className="bg-deep py-24 md:py-32">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid md:grid-cols-2 gap-16 md:gap-12 items-center">

          <div className="flex flex-col gap-8">
            <Badge>POSTO 001 · PARA CORRETORES</Badge>
            <h1 className="flex flex-col font-sans font-semibold text-[36px] md:text-[64px] tracking-[-0.04em] leading-[1.04]">
              <span className="text-dark-primary">Infraestrutura comercial</span>
              <span className="text-dark-tertiary">para quem vende imóveis de verdade.</span>
            </h1>
            <p className="font-sans text-[18px] leading-[1.6] tracking-[-0.005em] text-dark-secondary max-w-[480px]">
              A Outpost constrói a operação de corretores autônomos que querem escalar vendas sem contratar mais gente. Atração, qualificação por IA, conversão e análise operando como um sistema único.
            </p>
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
              <a
                href="https://tally.so/r/PLACEHOLDER"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center font-sans font-medium text-[14px] tracking-[-0.005em] leading-none px-5 py-2.5 bg-accent text-white rounded-[999px] hover:bg-accent-hover active:bg-accent-active transition-colors"
              >
                Agendar diagnóstico →
              </a>
              <a
                href="#cta"
                className="font-sans text-[14px] leading-none text-dark-secondary underline-offset-4 hover:underline transition-colors"
              >
                Conversar com especialista
              </a>
            </div>
          </div>

          <div className="flex flex-col items-center md:items-end gap-4">
            <WhatsAppMockup />
            <p className="font-mono text-[11px] uppercase tracking-[0.25em] leading-none text-dark-meta text-center md:text-right">
              Resposta em 27 segundos · 24 horas por dia
            </p>
          </div>

        </div>
      </div>
    </section>
  )
}
