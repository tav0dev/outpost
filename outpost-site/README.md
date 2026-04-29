# Outpost Group — Site Institucional

Site institucional da [Outpost Group](https://outpostgroup.com.br): infraestrutura de crescimento com IA para o mercado imobiliário.

## Stack

- **Framework:** Next.js 16 (App Router, Turbopack)
- **Linguagem:** TypeScript 5+
- **Styling:** Tailwind CSS v4
- **Fontes:** next/font — Inter + JetBrains Mono (self-hosted)
- **Ícones:** lucide-react
- **Componentes:** shadcn/ui (adaptado ao design system)
- **Deploy alvo:** Vercel

## Setup

```bash
npm install
```

## Desenvolvimento

```bash
npm run dev
```

Acesse [http://localhost:3000](http://localhost:3000).

## Build e produção

```bash
npm run build
npm run start
```

## Validação

```bash
npm run type-check   # TypeScript sem emissão
npm run lint         # ESLint
```

## Deploy

O deploy é feito via Vercel conectado ao repositório GitHub. Push para `main` dispara deploy automático.

Antes do deploy, substitua os placeholders:
- `https://tally.so/r/PLACEHOLDER` → URL real do formulário Tally
- Foto e bio do fundador em `Authority.tsx`
- URL do vídeo demo em `Demo.tsx`

## Segurança

### Security headers

Configurados em `next.config.ts` para todas as rotas:

| Header | Valor |
|--------|-------|
| `Strict-Transport-Security` | `max-age=63072000; includeSubDomains; preload` |
| `X-Frame-Options` | `SAMEORIGIN` |
| `X-Content-Type-Options` | `nosniff` |
| `Referrer-Policy` | `strict-origin-when-cross-origin` |
| `Permissions-Policy` | `camera=(), microphone=(), geolocation=()` |

### Content Security Policy

```
default-src 'self'
script-src 'self' 'unsafe-inline' https://tally.so
style-src 'self' 'unsafe-inline'
font-src 'self'
img-src 'self' data: blob:
connect-src 'self'
frame-src https://tally.so
```

Fontes são self-hosted via `next/font` — nenhum domínio externo de fonte é necessário.

### XSS

- Nenhum uso de `dangerouslySetInnerHTML`
- Nenhum HTML externo renderizado
- Todos os links externos têm `rel="noopener noreferrer"`

### LGPD

Antes de produção com analytics:
- Criar páginas de Política de Privacidade e Termos de Uso
- Condicionar scripts de tracking a consentimento explícito
- Analytics (GA, Clarity, Meta Pixel) só carregam após opt-in
