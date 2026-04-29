# PROJECT_CONTEXT.md — Outpost Group

> Documento mestre de contexto. Toda decisão tomada neste projeto está aqui. Antes de implementar qualquer feature, leia este arquivo na íntegra.

---

## 1. SOBRE A EMPRESA

**Outpost Group** é uma infraestrutura de crescimento com IA para o mercado imobiliário brasileiro.

**Posicionamento:** "Infraestrutura comercial completa para corretores autônomos de alta performance" — atração, qualificação por IA, conversão e análise operando como um sistema único.

**Modelo de cobrança:** taxa de implementação (R$ 5k+/-) + mensalidade + percentual sobre resultado gerado pelo sistema.

**Público inicial (ATIVO):** Corretor autônomo de alta performance (faturando 6 dígitos/ano).

**Públicos futuros (EM BREVE):** Imobiliárias, Locação, Incorporadoras.

**Diferencial central:** somos a única empresa que constrói infraestrutura comercial completa, especializada apenas em imobiliário, com cobrança parcial atrelada a performance.

---

## 2. DESIGN SYSTEM (RIGOROSO)

### 2.1 Filosofia
**Direção visual:** Graphite + Electric Indigo. Minimalismo tech contemporâneo com uma única cor de assinatura. Confiança por clareza + vanguarda por associação AI-native.

**Referências mestras:** Anthropic, Linear, Vercel, Arc Browser, Rauno.

**Regra 85/10/5:**
- 85% neutros (preto, grafite, cinzas, off-white)
- 10% tipografia expressiva (hierarquia faz o trabalho)
- 5% Electric Indigo (uso cirúrgico)

### 2.2 Paleta de cores (apenas 6 tons)

```css
:root {
  /* Backgrounds */
  --bg-deep: #0A0A0B;          /* Preto profundo - dominante modo escuro */
  --bg-elevated: #1C1C1F;       /* Grafite - cards e superfícies elevadas */
  --bg-light: #FAFAFA;          /* Off-white - dominante modo claro */
  --bg-pure-white: #FFFFFF;     /* Branco puro - cards no modo claro */
  
  /* Texto modo escuro */
  --text-dark-primary: #E5E5E7;
  --text-dark-secondary: #A1A1A6;
  --text-dark-tertiary: #8A8A90;
  --text-dark-meta: #6B6B70;
  
  /* Texto modo claro */
  --text-light-primary: #0A0A0B;
  --text-light-secondary: #4A4A50;
  --text-light-tertiary: #6B6B70;
  --text-light-meta: #8A8A90;
  
  /* Acento único - Electric Indigo */
  --accent: #7C6FF0;
  --accent-hover: #8F84FF;
  --accent-active: #6F62E0;
  
  /* Bordas */
  --border-dark: rgba(229, 229, 231, 0.1);
  --border-light: rgba(10, 10, 11, 0.08);
  --border-accent: rgba(124, 111, 240, 0.4);
}
```

### 2.3 Uso restrito do Electric Indigo

Indigo (`#7C6FF0`) aparece **APENAS** em:
- Botão CTA primário (background)
- Números positivos em metric cards (27s, 30d, 24/7, 94%)
- Ponto indicador de status "● OPERACIONAL"
- Border de card destacado (card "ATIVO" na seção Para Quem)
- Links críticos pontuais (ex: link de destaque na Seção 03)
- Itálicos editoriais em CTA final

**Indigo NUNCA em:** backgrounds de seção, texto de corpo, bordas decorativas, gradientes (gradientes proibidos), ícones decorativos.

### 2.4 Tipografia

**Stack definitivo:**
- **Inter** (Google Fonts via next/font) — pesos 400, 500, 600 APENAS
- **JetBrains Mono** (Google Fonts via next/font) — peso 400 APENAS
- **PROIBIDO:** serif em qualquer lugar; pesos 700+ (Bold/Black); itálico fora de display grande

**Hierarquia:**

| Nível | Fonte | Peso | Tamanho desktop | Tamanho mobile | Letter-spacing | Line-height |
|-------|-------|------|-----------------|----------------|----------------|-------------|
| Display heroico | Inter | Semibold | 64px | 36px | -0.04em | 1.04 |
| Display secundário | Inter | Regular | 64px | 36px | -0.04em | 1.04 |
| H1 | Inter | Semibold | 48px | 32px | -0.035em | 1.08 |
| H2 | Inter | Semibold | 40px | 28px | -0.03em | 1.15 |
| H3 | Inter | Medium | 22px | 20px | -0.02em | 1.3 |
| H4 | Inter | Medium | 18px | 16px | -0.015em | 1.4 |
| Body grande | Inter | Regular | 18px | 16px | -0.005em | 1.6 |
| Body | Inter | Regular | 16px | 15px | 0 | 1.65 |
| Small | Inter | Regular | 14px | 13px | 0 | 1.5 |
| Mono uppercase | JetBrains Mono | Regular | 11px | 10px | 0.25em | 1 |
| Mono regular | JetBrains Mono | Regular | 13px | 12px | 0 | 1.5 |
| Botão | Inter | Medium | 14px | 14px | -0.005em | 1 |
| Número grande (metric) | Inter | Semibold | 36px | 28px | -0.04em | 1 |

### 2.5 Princípios não-negociáveis

1. **Apenas 6 cores** + indigo. Nada mais.
2. **Sem serif.** Em nenhum lugar.
3. **Sem gradientes, sombras, 3D, glass morphism.**
4. **Border-radius máximo 12px**, exceto botão CTA primário (pill 999px).
5. **Bordas sempre 0.5px.** Nunca mais grossas.
6. **Espaçamento generoso** entre seções (96-128px desktop / 64-80px mobile).
7. **Logo "outpost"** sempre lowercase em Inter Medium.
8. **Indigo respeitando regra 85/10/5** (máximo 5-10% da composição visual).
9. **Alternância modo escuro/claro** entre seções para criar ritmo editorial.
10. **Métricas técnicas em indigo apenas se positivas** (diferencial). Métricas de dor ficam em primário.

---

## 3. ESTRUTURA DA HOME (9 SEÇÕES)

A home alterna entre modo escuro (ME) e modo claro (MC):

| # | Seção | Modo | Função |
|---|-------|------|--------|
| 01 | Hero | ME | Promessa + CTA + mockup |
| 02 | Demo | ME | Visão do produto rodando |
| 03 | How It Works | MC | Antes/depois da operação |
| 04 | Ecosystem | ME | 4 pilares integrados |
| 05 | Differentials | MC | Por que Outpost vs alternativas |
| 06 | For Who | ME | 4 nichos (1 ativo, 3 em breve) |
| 07 | Authority | MC | Fundador + métricas técnicas |
| 08 | FAQ | ME | Accordion 7 perguntas |
| 09 | Final CTA | ME | Disparo final |
| Footer | — | ME | 4 colunas |

---

## 4. COPY REFINADA POR SEÇÃO

> Esta copy já incorpora os refinamentos narrativos: tensão antes da demo, intensificação progressiva do problema, ponte explícita problema→sistema, ponto sem volta antes do CTA final.

### 4.1 Seção 01 — Hero (modo escuro)

**Header bar (topo da página):**
- Esquerda: logo "outpost" (Inter Medium 16px, cor `--text-dark-primary`)
- Direita: indicador `● OPERACIONAL` (ponto 5px indigo + mono uppercase indigo)

**Badge:** `POSTO 001 · PARA CORRETORES`

**Headline (Inter Semibold 64px):**
- Linha 1: "Infraestrutura comercial" — cor `--text-dark-primary`
- Linha 2: "para quem vende imóveis de verdade." — cor `--text-dark-tertiary`

**Subheadline (Inter Regular 18px, max-width 480px, cor `--text-dark-secondary`):**
> A Outpost constrói a operação de corretores autônomos que querem escalar vendas sem contratar mais gente. Atração, qualificação por IA, conversão e análise operando como um sistema único.

**CTA primário:** "Agendar diagnóstico →" → `https://tally.so/r/PLACEHOLDER`
**Link secundário:** "Conversar com especialista"

**Mockup (lado direito):** WhatsApp simulado com 4 balões alternados (lead → IA → lead → IA agenda).

**Indicador abaixo do mockup (mono 11px):** `Resposta em 27 segundos · 24 horas por dia`

---

### 4.2 Seção 02 — Demo (modo escuro)

**Frase de tensão (NOVA — adicionada antes do badge, mono 11px UPPERCASE, cor `--text-dark-meta`, centralizada):**
> O lead que chegou às 23h ontem já fechou com outro corretor.

**Badge:** `OUTPOST EM AÇÃO`

**Headline (Inter Semibold 48px, centralizada):**
- Linha 1: "Veja em 60 segundos"
- Linha 2: "como funciona." (cor `--text-dark-tertiary`)

**Subheadline (Inter Regular 17px, max-width 520px, centralizado):**
> A operação comercial que o seu negócio imobiliário precisa, em uma demonstração direta.

**Container central:** placeholder de vídeo Loom (16:9, bg `--bg-elevated`, border 0.5px, ícone Lucide `play` em indigo no centro).

**Grid de 3 metric cards abaixo:**
1. `TEMPO` / **27s** (indigo) / "resposta média no WhatsApp"
2. `OPERAÇÃO` / **24/7** (indigo) / "sem pausa, sem turnover"
3. `IMPLEMENTAÇÃO` / **30d** (indigo) / "da assinatura à operação"

---

### 4.3 Seção 03 — How It Works (modo claro)

**Badge:** `O PROBLEMA`

**Headline (Inter Semibold 44px, cor `--text-light-primary`):**
- Linha 1: "Todo corretor acha que atende rápido."
- Linha 2: "Os dados dizem outra coisa." (cor `--text-light-tertiary`)

**Layout comparativo 2 colunas:**

**Coluna esquerda — `01 / SEM OUTPOST` (card branco com border):**
- Lead entra → você está em reunião → ele espera 2 horas
- 67% dos leads nunca recebem resposta em tempo hábil
- Sábado e domingo: zero atendimento
- Você ou SDR fazendo trabalho que IA resolve
- Leads frios esquecidos no funil
- Nenhuma visibilidade do que está acontecendo

**Coluna direita — `02 / COM OUTPOST` (card preto profundo, contraste forte):**
- Label "02 / COM OUTPOST" em mono indigo
- Lead entra → IA responde em 27 segundos
- 100% dos leads atendidos, qualificados, categorizados
- Operação contínua, 24/7, incluindo madrugada
- Você foca em fechar, não em atender
- Follow-up automático em leads frios
- Dashboard vivo com métricas de cada etapa

**Texto de ponto de ruptura (NOVO — abaixo das colunas, Inter Regular 17px, max-width 640px, centralizado):**
> Cada hora útil que você passa atendendo é uma comissão que escapa por outra porta. Isso não se conserta dormindo menos.

**Ponte para Seção 04 (NOVA — Inter Regular 16px, cor `--text-light-tertiary`, centralizado, max-width 580px):**
> Mais esforço não resolve um problema de estrutura. **A gente constrói a estrutura.** (última frase em indigo)

---

### 4.4 Seção 04 — Ecosystem (modo escuro)

**Badge:** `O QUE FAZEMOS`

**Headline:**
- Linha 1: "Quatro pilares integrados."
- Linha 2: "Um único sistema."

**Subheadline (max-width 580px):**
> Você pode contratar atração, qualificação, conversão e análise separadamente no mercado. Junto, funcionando como infraestrutura, só aqui.

**Grid 2x2 de 4 cards (refinados — outcome ao invés de explicação):**

**01 / ATRAÇÃO** [ícone Lucide `target`]
**Atração**
> Leads qualificados entrando todos os dias, no custo certo. Acaba a dependência de indicação e sorte.

**02 / QUALIFICAÇÃO** [ícone `message-circle`]
**Qualificação**
> Curioso e comprador são separados antes de chegar em você. Seu tempo só é gasto com lead pronto.

**03 / CONVERSÃO** [ícone `git-branch`]
**Conversão**
> Nenhum lead esquecido, nenhum follow-up perdido. O funil vira sistema, não memória.

**04 / ESCALA** [ícone `trending-up`]
**Escala**
> Seu sistema melhora todo mês sem você pensar nele. Crescimento deixa de depender da sua agenda.

**Fechamento centralizado (Inter Regular 17px):**
> Quatro contratos diferentes no mercado. Uma infraestrutura só aqui.

---

### 4.5 Seção 05 — Differentials (modo claro)

**Badge:** `POR QUE A OUTPOST`

**Headline:**
- Linha 1: "Por que escolher a Outpost"
- Linha 2: "em vez de montar isso por conta própria."

**Layout editorial vertical de 3 itens (refinados — contraste vs mercado):**

**01** (mono indigo)
**Foco vertical, não agência genérica**
> Agência tradicional roda o mesmo playbook para clínica, e-commerce e imobiliária. A gente conhece o ciclo de lead imobiliário, as objeções específicas, os CRMs do setor. Especialização não é discurso — é o que entra na qualificação da IA.

**02** (mono indigo)
**Infraestrutura, não ferramenta**
> SDR humano custa R$ 4-6k/mês, dá manutenção, sai de férias e quebra fim de semana. Software solto exige você operando. A Outpost é a operação completa instalada — tráfego, IA, CRM, dashboards — funcionando antes do mês 2.

**03** (mono indigo)
**Modelo de performance**
> Agência tradicional cobra fixo independente de você crescer. A gente cobra implementação, mensalidade e percentual sobre comissões geradas pelo sistema. Se a infraestrutura não performar, a gente não ganha essa parte.

---

### 4.6 Seção 06 — For Who (modo escuro)

**Badge:** `VERTICAIS`

**Headline:**
- Linha 1: "Cada vertical do mercado imobiliário"
- Linha 2: "tem uma operação. A gente constrói cada uma."

**Subheadline (max-width 580px):**
> Começamos pelo profissional que mais perde dinheiro com má estrutura: o corretor autônomo de alta performance. Em seguida, levamos o método para os demais segmentos.

**Grid 2x2:**

**Card 01 — ATIVO** (border 0.5px indigo)
- Tag: `● ATIVO` (mono indigo)
- Ícone Lucide `trophy`
- Título: **Corretores autônomos**
- Descrição: "Para quem já fatura 6 dígitos e quer escalar sem virar gerente de equipe."
- Link: "Saber mais →" (indigo)

**Cards 02, 03, 04 — EM BREVE** (opacity 0.7)
- Tag: `EM BREVE` (mono cinza)
- Ícones: `building-2`, `key-round`, `landmark`
- Títulos: Imobiliárias / Locação / Incorporadoras
- Descrições curtas
- Link: "Lista de espera →" (cinza)

**Descrições por nicho:**
- **Imobiliárias:** Para gestores que querem padronizar atendimento, dobrar produtividade do time e controlar o funil inteiro.
- **Locação:** Para operações que querem reduzir vacância, acelerar fechamento e automatizar documentação.
- **Incorporadoras:** Para quem lança empreendimentos e quer tratar cada VGV como máquina de conversão.

---

### 4.7 Seção 07 — Authority (modo claro)

**Badge:** `QUEM CONSTRÓI · O QUE FUNCIONA`

**Headline:**
- Linha 1: "Construído por quem viveu o problema."
- Linha 2: "Comprovado pelos números." (cor `--text-light-tertiary`)

**BLOCO 1 — FUNDADOR (2 colunas):**

**Coluna esquerda:** placeholder de foto P&B, aspect ratio 4:5, formato 480x600px.

**Coluna direita:**
- Nome: `[NOME DO FUNDADOR]` (Inter Semibold 28px) — placeholder
- Cargo: "Fundador · outpost group"
- Bio em 3 parágrafos placeholder com texto `[Lorem ipsum: bio do fundador — background, conexão com problema, visão da empresa]`
- Credenciais em mono uppercase: `EXPERIÊNCIA → [X+ anos] · [Y empresas] · [Z funis]`
- Ícones discretos LinkedIn + Email

**DIVISOR EDITORIAL:** linha horizontal 80px centralizada, com mono `A INFRAESTRUTURA` acima.

**BLOCO 2 — TECNOLOGIA:**

**Headline curta:** "O que a infraestrutura já comprovou."
**Subtítulo:** "Métricas medidas em ambiente de operação real. Auditáveis sob demanda em qualquer diagnóstico."

**Grid 2x2 de 4 metric cards (todos números em indigo — diferenciais positivos):**
1. `TEMPO DE RESPOSTA` / **27s** / "tempo médio da IA no WhatsApp em ambiente de teste contínuo"
2. `PRECISÃO` / **94%** / "taxa de acerto na qualificação automática (validada em 100+ conversas)"
3. `VOLUME SIMULTÂNEO` / **100+** / "conversas atendidas em paralelo sem queda de qualidade"
4. `IMPLEMENTAÇÃO` / **30d** / "prazo padrão da assinatura à operação completa"

**Texto de fechamento (Inter Regular 16px, max-width 600px, centralizado):**
> Essas métricas vêm de medições contínuas. **No diagnóstico, você vê tudo por dentro.** (última frase em primário)

---

### 4.8 Seção 08 — FAQ (modo escuro)

**Badge:** `DÚVIDAS FREQUENTES`

**Headline:**
- Linha 1: "Perguntas reais,"
- Linha 2: "respostas diretas."

**Accordion com 7 perguntas:**

**01. Quanto custa trabalhar com a Outpost?**
> Três componentes: taxa de implementação única (em torno de R$ 5k), mensalidade de operação e percentual sobre comissões geradas pelo sistema. Os valores finais são definidos no diagnóstico, de acordo com seu volume e complexidade de operação.

**02. Em quanto tempo começa a dar resultado?**
> Implementação leva 21 a 30 dias. A partir daí, os primeiros ajustes de funil aparecem em 30 a 60 dias. Resultado sustentável e escala, de 90 dias em diante.

**03. Preciso já ter CRM, tráfego pago, estrutura?**
> Não. Avaliamos no diagnóstico o que você já tem e o que precisa. Atendemos desde corretor que só tem WhatsApp até quem já usa CV CRM, Kommo ou RD Station.

**04. Vocês garantem resultado?**
> Garantimos processo, não número mágico. Nosso modelo de percentual sobre resultado já é a maior prova de que acreditamos no que entregamos — só crescemos se você crescer. No diagnóstico somos transparentes sobre o que é realista no seu caso.

**05. E se eu já tenho SDR humano?**
> Ótimo. A IA não substitui necessariamente seu SDR — muitas vezes potencializa. Ele passa a cuidar dos leads já qualificados, em vez de queimar tempo com curioso. Desenhamos isso juntos no diagnóstico.

**06. Funciona para corretor de alto padrão (imóveis R$ 3mi+)?**
> Sim. Na verdade, quanto maior o ticket, mais valor uma IA bem treinada agrega — porque cada lead perdido custa mais caro. A infraestrutura se adapta ao perfil do cliente final.

**07. Como funciona o formulário que vou preencher?**
> É um questionário curto (4-6 minutos) para entender seu volume atual, onde estão os gargalos e se faz sentido trabalharmos juntos. Se o perfil bater, você recebe na última tela o link para agendar o diagnóstico. Se não bater, te damos um plano de ação gratuito mesmo assim.

---

### 4.9 Seção 09 — Final CTA (modo escuro)

**Linha decorativa horizontal 40px indigo, centralizada (no topo da seção).**

**Frase de "ponto sem volta" (NOVA — Inter Regular 18px, cor `--text-dark-secondary`, max-width 520px, centralizado):**
> Você já entendeu o que está em jogo. A próxima decisão é simples.

**Headline grande (Inter Semibold 56px, centralizada):**
- Linha 1: "Você não precisa" (cor `--text-dark-primary`)
- Linha 2: "de mais um curso." (cor `--text-dark-primary`)
- Linha 3: "*Precisa de uma operação.*" (cor `--accent`, peso Regular, leve itálico se a fonte permitir)

**Subheadline (max-width 520px, centralizado):**
> Se você é corretor de alta performance e seu problema é atender todos os leads que chegam — a conversa começa com um diagnóstico. 4 minutos para preencher o formulário, 45 minutos de call, plano de ação saindo garantido.

**CTA único central:** botão pill indigo grande "Agendar diagnóstico →"

**Micro-copy (mono 11px, cor `--text-dark-meta`, centralizado):**
> ATENDEMOS 5 DIAGNÓSTICOS POR SEMANA · SÓ QUEM PREENCHE O FORMULÁRIO

---

### 4.10 Footer (modo escuro)

**Layout 4 colunas:**

**Coluna 1 (Marca):**
- Logo "outpost" (Inter Medium 20px)
- Tagline: "Infraestrutura de crescimento com IA para o mercado imobiliário."

**Coluna 2 — `EMPRESA`:**
Home · Ecossistema · Método · Sobre · Contato

**Coluna 3 — `PARA QUEM`:**
Corretores autônomos · Imobiliárias (em breve) · Locação (em breve) · Incorporadoras (em breve)

**Coluna 4 — `LEGAL`:**
Termos de uso · Política de privacidade · LGPD
+ ícones LinkedIn, Instagram (Lucide 16px)

**Base do footer (mono 10px, cor `--text-dark-meta`):**
> © 2026 OUTPOST GROUP · TODOS OS DIREITOS RESERVADOS

---

## 5. STACK TÉCNICA

- **Framework:** Next.js 14 (App Router)
- **Linguagem:** TypeScript estrito (zero `any`)
- **Styling:** Tailwind CSS com configuração customizada
- **Fontes:** next/font (Inter + JetBrains Mono)
- **Ícones:** lucide-react
- **Deploy alvo:** Vercel
- **Animações:** Intersection Observer nativo (sem libs)

Uso permitido de shadcn/ui (componentes copiados, não dependência runtime).

originUI (coss) e animatedUI podem ser utilizados como referência ou base,
desde que o código seja adaptado ao design system e não viole regras de segurança.

---

## 6. CTAs E LINKS EXTERNOS

Todo botão "Agendar diagnóstico" aponta para:
```
https://tally.so/r/PLACEHOLDER
```
Com `target="_blank" rel="noopener noreferrer"`.

A URL real do Tally será substituída após criação do formulário (próxima fase do projeto).

---

## 7. SEO E METADATA

```typescript
export const metadata: Metadata = {
  title: 'Outpost Group — Infraestrutura de crescimento com IA para o mercado imobiliário',
  description: 'Construímos a operação comercial de corretores de alta performance que querem escalar vendas sem contratar mais gente. Atração, qualificação por IA, conversão e análise como sistema único.',
  metadataBase: new URL('https://outpostgroup.com.br'),
  openGraph: {
    title: 'Outpost Group',
    description: 'Infraestrutura de crescimento com IA para o mercado imobiliário.',
    images: ['/og-image.png'],
    locale: 'pt_BR',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Outpost Group',
    description: 'Infraestrutura de crescimento com IA para o mercado imobiliário.',
    images: ['/og-image.png'],
  },
  robots: { index: true, follow: true },
};
```

`<html lang="pt-BR">`. Sitemap.xml e robots.txt via convenção Next.js 14.

---

## 8. PERFORMANCE

- Imagens via `next/image` com lazy loading default
- Vídeo da Seção 02: lazy load com poster, `preload="none"`
- Fontes precarregadas via `next/font` com `display: 'swap'`
- Target Lighthouse: 95+ Performance, 100 Accessibility, 100 SEO

---

## 9. RESPONSIVIDADE

Mobile-first com breakpoints Tailwind:
- `sm`: 640px
- `md`: 768px
- `lg`: 1024px
- `xl`: 1280px
- `2xl`: 1536px

**Container máximo:** 1280px (`max-w-screen-xl`) com padding lateral `px-6` desktop, `px-4` mobile.

**Ajustes obrigatórios em mobile:**
- Hero split 60/40 → empilhado vertical
- Grid 2x2 → 1 coluna
- Comparativo 2 colunas (Seção 03) → empilhado
- Tipografia: hero 64px → 36px; H2 44px → 28-32px
- Espaçamento vertical entre seções: 96-128px → 64-80px

---

## 10. ANIMAÇÕES

Use Intersection Observer nativo via hook customizado (`useIntersectionObserver` em `lib/hooks.ts`).

**Animação padrão de entrada:**
- Inicial: `opacity 0, translateY(8px)`
- Final: `opacity 1, translateY(0)`
- Duração: 600ms
- Easing: ease-out
- Threshold: 0.1
- Once: true

**Hovers:**
- Botões: transition 150ms na cor de fundo
- Links: transition 150ms no underline

**PROIBIDO:** parallax, partículas, gradient animado, scrollytelling, animação de mais de 600ms.

---

## 11. CRITÉRIOS DE QUALIDADE (CHECKLIST FINAL)

### Não produzir:
- ❌ Cores fora da paleta de 6 tons + indigo
- ❌ Serif em qualquer lugar
- ❌ Box-shadow em componentes de marketing
- ❌ Border-radius > 12px (exceto pill do CTA)
- ❌ Indigo em mais de 10% da composição
- ❌ Emoji
- ❌ Bullets coloridos
- ❌ Componentes inline com classes Tailwind enormes (refatore)
- ❌ console.log no código final
- ❌ `any` em TypeScript
- ❌ Comentários óbvios

### Produzir:
- ✅ Componentes pequenos, focados, reutilizáveis
- ✅ TypeScript com tipos explícitos
- ✅ Props com interfaces nomeadas
- ✅ Comentários SOMENTE onde lógica não é óbvia
- ✅ README com setup, dev, build, deploy
- ✅ .gitignore correto
- ✅ Scripts: dev, build, start, lint, type-check

---

## 12. ESTRUTURA DE PROJETO

```
outpost-site/
├── app/
│   ├── layout.tsx
│   ├── page.tsx
│   ├── globals.css
│   ├── sitemap.ts
│   ├── robots.ts
│   └── components/
│       ├── sections/
│       │   ├── Hero.tsx
│       │   ├── Demo.tsx
│       │   ├── HowItWorks.tsx
│       │   ├── Ecosystem.tsx
│       │   ├── Differentials.tsx
│       │   ├── ForWho.tsx
│       │   ├── Authority.tsx
│       │   ├── FAQ.tsx
│       │   └── FinalCTA.tsx
│       ├── ui/
│       │   ├── Button.tsx
│       │   ├── MetricCard.tsx
│       │   ├── Card.tsx
│       │   ├── Badge.tsx
│       │   └── StatusDot.tsx
│       ├── Header.tsx
│       └── Footer.tsx
├── lib/
│   ├── hooks.ts
│   └── utils.ts
├── public/
│   ├── founder-placeholder.jpg
│   ├── demo-poster.png
│   └── og-image.png
├── tailwind.config.ts
├── tsconfig.json
├── next.config.mjs
├── package.json
├── README.md
├── PROJECT_CONTEXT.md (este arquivo)
└── TASKS.md
```

---

## 13. REFERÊNCIAS VISUAIS

Quando em dúvida sobre um detalhe visual, consulte mentalmente estas marcas (ordem de prioridade):

1. **Anthropic** (anthropic.com) — referência primária para uso do indigo
2. **Linear** (linear.app) — referência para hierarquia tipográfica e dark mode
3. **Vercel** (vercel.com) — referência para densidade editorial
4. **Arc Browser** (arc.net) — referência para minimalismo confiante
5. **Rauno** (rauno.me) — referência para uso de mono e detalhes técnicos

Se um padrão dessas marcas conflitar com este documento, **este documento prevalece**.

---

## 14. PRÓXIMOS PASSOS APÓS HOME

Após home rodando localmente, em ordem:

1. Configurar formulário Tally (4-6 minutos, 10 perguntas qualificadoras)
2. Apontar CTAs para URL real do Tally
3. Subir para GitHub + deploy Vercel
4. Configurar domínio outpostgroup.com.br
5. Instalar Google Analytics, Microsoft Clarity, Meta Pixel
6. Substituir placeholders por conteúdo real (foto, vídeo, bio, métricas medidas)
7. Construir LP de corretores (página separada, mais agressiva)
8. Construir páginas internas: Ecossistema, Método, Sobre, Contato

---

## 15. SEGURANÇA E PRODUÇÃO (OBRIGATÓRIO)

> Esta seção define os requisitos mínimos de segurança para o site institucional da Outpost Group.
> Mesmo sendo uma aplicação majoritariamente estática, tratamos como infraestrutura pública exposta.

---

### 15.1 Princípios

1. **Menor superfície de ataque possível**

   * Sem backend custom desnecessário
   * Sem dependências externas não auditadas

2. **Default secure**

   * Tudo bloqueado por padrão, explicitamente liberado quando necessário

3. **Zero confiança em input externo**

   * Mesmo vindo de ferramentas como Tally

4. **Privacidade por design (LGPD)**

   * Coletar o mínimo possível
   * Transparência total sobre dados

---

### 15.2 Security Headers (Next.js)

Configurar em `next.config.mjs`:

```js
const securityHeaders = [
  { key: "X-DNS-Prefetch-Control", value: "on" },
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
];
```

---

### 15.3 Content Security Policy (CSP)

Adicionar header:

```http
Content-Security-Policy:
default-src 'self';
script-src 'self' 'unsafe-inline' https://tally.so;
style-src 'self' 'unsafe-inline';
img-src 'self' data:;
connect-src 'self';
frame-src https://tally.so;
```

⚠️ Regras:

* Nunca usar `*`
* Nunca liberar domínios não utilizados
* Ajustar conforme adicionar analytics

---

### 15.4 Proteção contra XSS

* Nunca usar `dangerouslySetInnerHTML`
* Não renderizar HTML vindo de APIs externas
* Sanitizar qualquer conteúdo dinâmico (futuro)

---

### 15.5 Links externos

Todos os links externos DEVEM ter:

```tsx
target="_blank" rel="noopener noreferrer"
```

---

### 15.6 Tally (Formulário)

Riscos:

* Spam
* Coleta de dados sensíveis
* Abuso de endpoint

Mitigações obrigatórias:

* Ativar proteção anti-spam no Tally
* Não coletar dados sensíveis (CPF, renda, etc.)
* Limitar formulário a:

  * Nome
  * Telefone
  * Volume de leads
  * Contexto operacional

---

### 15.7 LGPD e Privacidade

Obrigatório antes de produção:

* Página real de:

  * Política de Privacidade
  * Termos de Uso

* Informar:

  * Quais dados são coletados
  * Para qual finalidade
  * Tempo de retenção
  * Canal de exclusão

* Consentimento para cookies (se usar tracking)

---

### 15.8 Analytics e Tracking

Ao adicionar:

* Google Analytics
* Microsoft Clarity
* Meta Pixel

Regras:

1. Carregar scripts **apenas após consentimento**
2. Usar `async` ou `defer`
3. Nunca bloquear render inicial

---

### 15.9 Imagens e Assets

* Usar `next/image`
* Não permitir upload de usuário (neste projeto)
* Assets somente da pasta `/public`

---

### 15.10 Dependências

* Apenas:

  * Next.js
  * Tailwind
  * lucide-react

Regras:

* Toda nova dependência deve ser justificada
* Evitar libs com acesso a DOM direto
* Evitar libs de UI pesadas

---

### 15.11 Ambiente e Configuração

* `.env` nunca versionado
* Sem secrets no frontend
* URLs externas centralizadas em config

---

### 15.12 HTTPS e Domínio

* Forçar HTTPS (via Vercel automático)
* HSTS habilitado
* Domínio oficial:

  * `outpostgroup.com.br`

---

### 15.13 Proteções adicionais recomendadas (nível produção)

* Rate limiting (via Vercel ou proxy) — futuro
* WAF básico (Cloudflare recomendado)
* Monitoramento de uptime

---

### 15.14 Checklist final de segurança

Antes de deploy:

* [ ] Headers aplicados
* [ ] CSP funcionando sem erros no console
* [ ] Sem `dangerouslySetInnerHTML`
* [ ] Links externos seguros
* [ ] Tally protegido contra spam
* [ ] Política de privacidade criada
* [ ] Analytics condicionado a consentimento
* [ ] Lighthouse Best Practices ≥ 95

---

### Resumo

Este projeto:

* Não é só um site → é uma superfície pública
* Deve parecer simples → mas ser seguro por padrão

