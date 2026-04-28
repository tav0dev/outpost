# TASKS.md — Implementação Outpost Home

> Execute em ordem. Pause após cada etapa para validação. Não pule etapas.

---

## ETAPA 1 — Setup do projeto

* [ ] 1.1. Inicializar Next.js 14 com TypeScript:

```bash
npx create-next-app@latest . --typescript --tailwind --app --no-src-dir --import-alias "@/*"
```

* [ ] 1.2. Verificar versões: Next.js 14+, TypeScript 5+, Tailwind 3+
* [ ] 1.3. Instalar dependência única: `npm install lucide-react`
* [ ] 1.4. Criar estrutura de pastas conforme PROJECT_CONTEXT.md (seção 12)
* [ ] 1.5. Configurar `.gitignore` (incluir `.env*`, `.DS_Store`, `*.log`)
* [ ] 1.6. Configurar scripts no `package.json`: dev, build, start, lint, type-check
* [ ] 1.7. Inicializar git: `git init && git add . && git commit -m "initial setup"`

🛑 **PAUSE.**

---

## ETAPA 2 — Foundation (CSS + Layout + Segurança)

* [ ] 2.1. Criar `app/globals.css`
* [ ] 2.2. Configurar `tailwind.config.ts`
* [ ] 2.3. Criar `app/layout.tsx`
* [ ] 2.4. Criar `app/sitemap.ts`
* [ ] 2.5. Criar `app/robots.ts`
* [ ] 2.6. Criar `lib/hooks.ts`
* [ ] 2.7. Criar `lib/utils.ts`
* [ ] 2.8. Criar `next.config.mjs` com:

  * Security headers
  * Content Security Policy (CSP)
  * Configuração conforme PROJECT_CONTEXT.md seção 15

🛑 **PAUSE.**

---

## ETAPA 3 — Componentes UI base

(mantido igual — sem mudança)

🛑 **PAUSE.**

---

## ETAPA 4 — Header e Footer

(mantido igual)

🛑 **PAUSE.**

---

## ETAPA 5 — Seções

(mantido igual — conteúdo já está correto)

🛑 **PAUSE em cada subseção.**

---

## ETAPA 6 — Página principal

(mantido igual)

🛑 **PAUSE.**

---

## ETAPA 7 — Validação técnica

* [ ] 7.1. Type-check
* [ ] 7.2. Lint
* [ ] 7.3. Build
* [ ] 7.4. Rodar projeto
* [ ] 7.5. Responsividade
* [ ] 7.6. CTAs corretos
* [ ] 7.7. Ícones funcionando
* [ ] 7.8. Fontes carregando

### 🔐 Segurança

* [ ] 7.9. Verificar headers no DevTools (Network)
* [ ] 7.10. Verificar ausência de erros CSP no console

🛑 **PAUSE.**

---

## ETAPA 8 — Validação de design system e segurança

Checklist crítico:

* [ ] 8.1. Apenas 6 cores + indigo
* [ ] 8.2. Zero serif
* [ ] 8.3. Zero box-shadow
* [ ] 8.4. Border-radius correto
* [ ] 8.5. Bordas 0.5px
* [ ] 8.6. Indigo ≤ 10%
* [ ] 8.7. Zero emoji
* [ ] 8.8. Zero gradiente
* [ ] 8.9. Logo lowercase
* [ ] 8.10. Espaçamento correto
* [ ] 8.11. Tipografia correta
* [ ] 8.12. Mono controlado

### 🔐 Segurança

* [ ] 8.13. Nenhum uso de dangerouslySetInnerHTML
* [ ] 8.14. Nenhum HTML externo sendo renderizado
* [ ] 8.15. Links externos com rel="noopener noreferrer"

🛑 **PAUSE.**

---

## ETAPA 9 — Lighthouse

(mantido igual)

🛑 **PAUSE.**

---

## ETAPA 10 — README e finalização

* [ ] 10.1. Criar README
* [ ] 10.2. Commit final
* [ ] 10.3. Push GitHub (opcional)

### 🔐 Segurança

* [ ] 10.4. Documentar decisões de segurança (headers, CSP, LGPD)

---

✅ **HOME COMPLETA.**

