import { Link } from '@tanstack/react-router'

const FOOTER_LINKS = {
  Navigasi: [
    { label: 'Dashboard', href: '/dashboard' },
    { label: 'Fitur', href: '#features' },
    { label: 'Cara Kerja', href: '#how-it-works' },
    { label: 'Tentang', href: '/about' },
  ],
  Bantuan: [
    { label: 'Dokumentasi', href: '#' },
    { label: 'Kontak', href: '#' },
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
              Sistem keuangan internal untuk pencatatan dan pelaporan transaksi.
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
              Porken Internal System
            </span>
          </div>
        </div>
      </div>
    </footer>
  )
}
