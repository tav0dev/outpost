function IconLinkedin() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect x="2" y="9" width="4" height="12" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  )
}

function IconInstagram() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
    </svg>
  )
}

function IconX() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.745l7.73-8.835L1.254 2.25H8.08l4.253 5.622 5.91-5.622Zm-1.161 17.52h1.833L7.084 4.126H5.117Z" />
    </svg>
  )
}

interface FooterLink {
  href: string
  label: string
  soon?: boolean
  external?: boolean
}

interface FooterColumn {
  heading: string
  links: FooterLink[]
}

const columns: FooterColumn[] = [
  {
    heading: 'EMPRESA',
    links: [
      { href: '#hero', label: 'Home' },
      { href: '#ecosystem', label: 'Ecossistema' },
      { href: '#how', label: 'Método' },
      { href: '#authority', label: 'Sobre' },
      { href: '#cta', label: 'Contato' },
    ],
  },
  {
    heading: 'PARA QUEM',
    links: [
      { href: '#forwho', label: 'Corretores autônomos' },
      { href: '#', label: 'Imobiliárias', soon: true },
      { href: '#', label: 'Locação', soon: true },
      { href: '#', label: 'Incorporadoras', soon: true },
    ],
  },
  {
    heading: 'LEGAL',
    links: [
      { href: '/termos', label: 'Termos de uso' },
      { href: '/privacidade', label: 'Política de privacidade' },
      { href: '/lgpd', label: 'LGPD' },
    ],
  },
]

const socials = [
  { href: 'https://linkedin.com/company/outpost-group', Icon: IconLinkedin, label: 'LinkedIn' },
  { href: 'https://instagram.com/outpostgroup', Icon: IconInstagram, label: 'Instagram' },
  { href: 'https://twitter.com/outpostgroup', Icon: IconX, label: 'X' },
]

export function Footer() {
  return (
    <footer className="bg-deep border-t border-hairline border-[var(--border-dark)]">
      <div className="max-w-7xl mx-auto px-6 md:px-12 py-16 md:py-20">

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-12 md:gap-8">

          {/* Coluna 1 — Marca */}
          <div className="flex flex-col gap-4">
            <span className="font-sans font-medium text-[20px] tracking-[-0.015em] text-dark-primary">
              outpost
            </span>
            <p className="font-sans text-[14px] leading-[1.6] text-dark-secondary max-w-[220px]">
              Infraestrutura de crescimento com IA para o mercado imobiliário.
            </p>
          </div>

          {/* Colunas 2–4 */}
          {columns.map((col) => (
            <div key={col.heading} className="flex flex-col gap-5">
              <span className="font-mono text-[11px] uppercase tracking-[0.25em] leading-none text-dark-meta">
                {col.heading}
              </span>
              <ul className="flex flex-col gap-3">
                {col.links.map((link) => (
                  <li key={link.label} className="flex items-center gap-2">
                    <a
                      href={link.href}
                      {...(link.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                      className="font-sans text-[14px] leading-none text-dark-secondary hover:text-dark-primary transition-colors"
                    >
                      {link.label}
                    </a>
                    {link.soon && (
                      <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-dark-meta">
                        em breve
                      </span>
                    )}
                  </li>
                ))}
              </ul>

              {col.heading === 'LEGAL' && (
                <div className="flex items-center gap-4 pt-1">
                  {socials.map(({ href, Icon, label }) => (
                    <a
                      key={label}
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={label}
                      className="text-dark-meta hover:text-dark-primary transition-colors"
                    >
                      <Icon />
                    </a>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Rodapé base */}
        <div className="mt-16 pt-8 border-t border-hairline border-[var(--border-dark)]">
          <p className="font-mono text-[10px] uppercase tracking-[0.2em] leading-none text-dark-meta">
            © 2026 OUTPOST GROUP · TODOS OS DIREITOS RESERVADOS
          </p>
        </div>

      </div>
    </footer>
  )
}
