# TASKS.md — Implementação Outpost Home

> Execute em ordem. Pause após cada etapa para validação. Não pule etapas.

---

## ETAPA 1 — Setup do projeto

* [ ] 1.1. Inicializar Next.js 14 com TypeScript:

```bash
npx create-next-app@latest . --typescript --tailwind --app --no-src-dir --import-alias "@/*"
```

* [ ] 1.2. Verificar versões: Next.js 14+, TypeScript 5+, Tailwind 3+

* [ ] 1.3. Instalar dependência base:

```bash
npm install lucide-react
```

* [ ] 1.4. Inicializar shadcn/ui:

```bash
npx shadcn-ui@latest init
```

* [ ] 1.5. Criar estrutura de pastas conforme PROJECT_CONTEXT.md

* [ ] 1.6. Configurar `.gitignore` (incluir `.env*`, `.DS_Store`, `*.log`)

* [ ] 1.7. Configurar scripts no `package.json`: dev, build, start, lint, type-check

* [ ] 1.8. Inicializar git:

```bash
git init && git add . && git commit -m "initial setup"
```

🛑 **PAUSE**

---

## ETAPA 2 — Foundation (CSS + Layout + Segurança)

* [ ] 2.1. Criar `app/globals.css` com:

  * CSS variables da paleta
  * Tailwind base/components/utilities

* [ ] 2.2. Configurar `tailwind.config.ts`:

  * Cores via CSS variables
  * Font families (Inter, JetBrains Mono)
  * borderWidth hairline

* [ ] 2.3. Criar `app/layout.tsx`:

  * next/font (Inter + JetBrains Mono)
  * `<html lang="pt-BR">`
  * metadata SEO

* [ ] 2.4. Criar `app/sitemap.ts`

* [ ] 2.5. Criar `app/robots.ts`

* [ ] 2.6. Criar `lib/hooks.ts` (`useIntersectionObserver`)

* [ ] 2.7. Criar `lib/utils.ts` (`cn` helper)

* [ ] 2.8. Criar `next.config.mjs` com:

  * Security headers
  * Content Security Policy (CSP)
  * Configuração conforme PROJECT_CONTEXT.md seção 15

🛑 **PAUSE**

---

## ETAPA 3 — Componentes UI base

Criar os seguintes componentes em `app/components/ui/`:

* [ ] 3.1. Button.tsx (primary, secondary, link)

* [ ] 3.2. Badge.tsx

* [ ] 3.3. StatusDot.tsx

* [ ] 3.4. Card.tsx

* [ ] 3.5. MetricCard.tsx

* [ ] 3.6. Adaptar componentes do shadcn/ui ao design system:

  * Remover estilos padrão
  * Aplicar cores e tipografia do projeto
  * Garantir ausência de shadows, gradientes e estilos externos

🛑 **PAUSE**

---

## ETAPA 4 — Header e Footer

* [ ] 4.1. Criar `Header.tsx`:

  * logo "outpost"
  * indicador `● OPERACIONAL`

* [ ] 4.2. Criar `Footer.tsx`:

  * 4 colunas (Empresa, Para quem, Legal, Marca)
  * links institucionais
  * redes sociais

🛑 **PAUSE**

---

## ETAPA 5 — Seções

Criar em `app/components/sections/`:

### 5.1 Hero

* [ ] layout split (texto + mock)
* [ ] CTA principal + link secundário
* [ ] mock WhatsApp
* [ ] indicador de tempo

🛑

### 5.2 Demo

* [ ] frase de tensão
* [ ] container de vídeo
* [ ] grid de métricas

🛑

### 5.3 How It Works

* [ ] comparativo 2 colunas
* [ ] cards contrastantes
* [ ] texto de ruptura

🛑

### 5.4 Ecosystem

* [ ] grid 2x2
* [ ] ícones lucide
* [ ] textos de outcome

🛑

### 5.5 Differentials

* [ ] layout editorial
* [ ] 3 blocos comparativos

🛑

### 5.6 For Who

* [ ] grid 2x2
* [ ] estado ativo + em breve

🛑

### 5.7 Authority

* [ ] bloco fundador
* [ ] métricas técnicas

🛑

### 5.8 FAQ

* [ ] accordion custom
* [ ] 7 perguntas

🛑

### 5.9 Final CTA

* [ ] headline forte
* [ ] CTA único
* [ ] micro-copy

🛑

---

## ETAPA 6 — Página principal

* [ ] 6.1. Criar `app/page.tsx`

* [ ] 6.2. Importar todas as seções

* [ ] 6.3. Garantir ordem correta:
  Hero → Demo → How It Works → Ecosystem → Differentials → For Who → Authority → FAQ → CTA → Footer

🛑

---

## ETAPA 7 — Validação técnica

* [ ] 7.1. Type-check (`tsc --noEmit`)

* [ ] 7.2. Lint (`npm run lint`)

* [ ] 7.3. Build (`npm run build`)

* [ ] 7.4. Rodar projeto (`npm run dev`)

* [ ] 7.5. Testar responsividade

* [ ] 7.6. Validar CTAs

* [ ] 7.7. Validar ícones e fontes

### 🔐 Segurança

* [ ] 7.8. Verificar headers (DevTools → Network)
* [ ] 7.9. Verificar ausência de erros CSP no console

🛑

---

## ETAPA 8 — Validação de design system e segurança

* [ ] 8.1. Apenas 6 cores + indigo
* [ ] 8.2. Sem serif
* [ ] 8.3. Sem box-shadow
* [ ] 8.4. Border-radius ≤ 12px
* [ ] 8.5. Bordas 0.5px
* [ ] 8.6. Uso correto do indigo
* [ ] 8.7. Sem emoji
* [ ] 8.8. Sem gradiente
* [ ] 8.9. Logo lowercase
* [ ] 8.10. Espaçamento correto
* [ ] 8.11. Tipografia correta
* [ ] 8.12. Uso correto de mono

### 🔐 Segurança

* [ ] 8.13. Nenhum uso de `dangerouslySetInnerHTML`
* [ ] 8.14. Nenhum HTML externo sendo renderizado
* [ ] 8.15. Links externos com `rel="noopener noreferrer"`

🛑

---

## ETAPA 9 — Lighthouse

* [ ] 9.1. Performance ≥ 95
* [ ] 9.2. Accessibility = 100
* [ ] 9.3. SEO = 100

🛑

---

## ETAPA 10 — Finalização

* [ ] 10.1. Criar `README.md` com:

  * setup
  * desenvolvimento
  * build
  * deploy

* [ ] 10.2. Commit final

* [ ] 10.3. Push GitHub

### 🔐 Segurança

* [ ] 10.4. Documentar decisões de segurança (headers, CSP, LGPD)

---

✅ **HOME COMPLETA**

