import { Link } from '@tanstack/react-router'
import { Space } from 'antd'

const FOOTER_LINKS = {
  Produk: [
    { label: 'Fitur', href: '#features' },
    { label: 'Harga', href: '#pricing' },
    { label: 'Cara Kerja', href: '#how-it-works' },
    { label: 'Integrasi', href: '#features' },
  ],
  Resource: [
    { label: 'Dokumentasi', href: '#' },
    { label: 'Blog', href: '#' },
    { label: 'Changelog', href: '#' },
    { label: 'API Reference', href: '#' },
  ],
  Perusahaan: [
    { label: 'Tentang', href: '/about' },
    { label: 'Karir', href: '#' },
    { label: 'Kontak', href: '#' },
    { label: 'Partner', href: '#' },
  ],
  Legal: [
    { label: 'Privacy Policy', href: '#' },
    { label: 'Terms of Service', href: '#' },
    { label: 'Cookie Policy', href: '#' },
  ],
}

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="site-footer px-4 pb-14 pt-10 text-(--sea-ink-soft)">
      <div className="landing-container">
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))',
            gap: 32,
            marginBottom: 40,
          }}
        >
          <div>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 8,
                marginBottom: 16,
              }}
            >
              <span
                style={{
                  width: 8,
                  height: 8,
                  borderRadius: '50%',
                  background: 'linear-gradient(90deg, #6366f1, #818cf8)',
                  display: 'inline-block',
                }}
              />
              <span
                style={{
                  fontWeight: 700,
                  fontSize: '1rem',
                  color: 'var(--sea-ink)',
                }}
              >
                Porken
              </span>
            </div>
            <p
              style={{
                margin: 0,
                fontSize: '0.85rem',
                lineHeight: 1.6,
                maxWidth: 220,
              }}
            >
              Laporan keuangan otomatis, akurat, dan real-time untuk bisnis Indonesia.
            </p>
          </div>
          {Object.entries(FOOTER_LINKS).map(([category, links]) => (
            <div key={category}>
              <h4
                style={{
                  margin: '0 0 12px',
                  fontSize: '0.82rem',
                  fontWeight: 700,
                  letterSpacing: '0.1em',
                  textTransform: 'uppercase',
                  color: 'var(--sea-ink)',
                }}
              >
                {category}
              </h4>
              <ul
                style={{
                  margin: 0,
                  padding: 0,
                  listStyle: 'none',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 8,
                }}
              >
                {links.map((link) => (
                  <li key={link.label}>
                    {link.href.startsWith('#') || link.href === '#' ? (
                      <a
                        href={link.href}
                        style={{
                          color: 'var(--sea-ink-soft)',
                          textDecoration: 'none',
                          fontSize: '0.85rem',
                          transition: 'color 180ms ease',
                        }}
                        onMouseEnter={(e) => {
                          e.currentTarget.style.color = 'var(--lagoon-deep)'
                        }}
                        onMouseLeave={(e) => {
                          e.currentTarget.style.color = 'var(--sea-ink-soft)'
                        }}
                      >
                        {link.label}
                      </a>
                    ) : (
                      <Link
                        to={link.href}
                        style={{
                          color: 'var(--sea-ink-soft)',
                          textDecoration: 'none',
                          fontSize: '0.85rem',
                        }}
                      >
                        {link.label}
                      </Link>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div
          style={{
            borderTop: '1px solid var(--line)',
            paddingTop: 20,
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: 16,
          }}
        >
          <p style={{ margin: 0, fontSize: '0.82rem' }}>
            &copy; {year} Porken. All rights reserved.
          </p>
          <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
            <span className="island-kicker" style={{ margin: 0 }}>
              Built with TanStack Start
            </span>
            <Space size={8}>
              <a
                href="https://github.com/TanStack"
                target="_blank"
                rel="noreferrer"
                style={{
                  color: 'var(--sea-ink-soft)',
                  transition: 'color 180ms ease',
                }}
              >
                <span className="sr-only">GitHub</span>
                <svg viewBox="0 0 16 16" aria-hidden="true" width="20" height="20">
                  <path
                    fill="currentColor"
                    d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.012 8.012 0 0 0 16 8c0-4.42-3.58-8-8-8z"
                  />
                </svg>
              </a>
              <a
                href="https://x.com/tan_stack"
                target="_blank"
                rel="noreferrer"
                style={{
                  color: 'var(--sea-ink-soft)',
                  transition: 'color 180ms ease',
                }}
              >
                <span className="sr-only">X (Twitter)</span>
                <svg viewBox="0 0 16 16" aria-hidden="true" width="20" height="20">
                  <path
                    fill="currentColor"
                    d="M12.6 1h2.2L10 6.48 15.64 15h-4.41L7.78 9.82 3.23 15H1l5.14-5.84L.72 1h4.52l3.12 4.73L12.6 1zm-.77 12.67h1.22L4.57 2.26H3.26l8.57 11.41z"
                  />
                </svg>
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noreferrer"
                style={{
                  color: 'var(--sea-ink-soft)',
                  transition: 'color 180ms ease',
                }}
              >
                <span className="sr-only">LinkedIn</span>
                <svg
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                  width="20"
                  height="20"
                  fill="currentColor"
                >
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                </svg>
              </a>
            </Space>
          </div>
        </div>
      </div>
    </footer>
  )
}
