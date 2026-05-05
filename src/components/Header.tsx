import { Link } from '@tanstack/react-router'
import { Button, Drawer, Flex, Grid, Typography } from 'antd'
import { ArrowRight, Menu as MenuIcon, X } from 'lucide-react'
import { useState } from 'react'
import BetterAuthHeader from '../integrations/better-auth/header-user.tsx'
import ThemeToggle from './ThemeToggle'

const { useBreakpoint } = Grid

const NAV_ITEMS = [
  { key: 'features', label: 'Fitur', href: '/#features' },
  { key: 'how-it-works', label: 'Cara Kerja', href: '/#how-it-works' },
  { key: 'tech-stack', label: 'Teknologi', href: '/#tech-stack' },
  { key: 'dashboard', label: 'Dashboard', href: '/dashboard' },
]

export default function Header() {
  const [drawerOpen, setDrawerOpen] = useState(false)
  const screens = useBreakpoint()
  const isMobile = !screens.sm

  return (
    <header
      style={{
        position: 'sticky',
        top: 0,
        zIndex: 50,
        borderBottom: '1px solid var(--line)',
        backgroundColor: 'var(--header-bg)',
        backdropFilter: 'blur(16px)',
        WebkitBackdropFilter: 'blur(16px)',
      }}
    >
      <Flex
        align="center"
        justify="space-between"
        style={{
          width: 'min(1120px, calc(100% - 2rem))',
          marginInline: 'auto',
          paddingBlock: isMobile ? 10 : 12,
          gap: 12,
        }}
      >
        {/* Logo */}
        <Link
          to="/"
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 8,
            borderRadius: 9999,
            border: '1px solid var(--chip-line)',
            backgroundColor: 'var(--chip-bg)',
            padding: isMobile ? '6px 12px' : '8px 16px',
            fontSize: 14,
            fontWeight: 600,
            color: 'var(--sea-ink)',
            textDecoration: 'none',
            whiteSpace: 'nowrap',
            boxShadow: '0 4px 16px rgba(30,90,72,0.06)',
            transition: 'transform 180ms ease, box-shadow 180ms ease',
            flexShrink: 0,
          }}
        >
          <span
            style={{
              display: 'inline-block',
              width: 8,
              height: 8,
              borderRadius: '50%',
              background: 'linear-gradient(90deg, #6366f1, #818cf8)',
              flexShrink: 0,
            }}
          />
          Porken
        </Link>

        {/* Desktop Navigation */}
        {!isMobile && (
          <nav
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 4,
              flex: 'auto',
              minWidth: 0,
            }}
          >
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.key}
                to={item.href}
                className="nav-link"
                style={{ padding: '4px 10px', fontSize: 14 }}
              >
                {item.label}
              </Link>
            ))}
            <Link
              to="/about"
              className="nav-link"
              activeProps={{ className: 'nav-link is-active' }}
              style={{ padding: '4px 10px', fontSize: 14 }}
            >
              Tentang
            </Link>
          </nav>
        )}

        {/* Right actions */}
        <Flex align="center" gap={8} style={{ flexShrink: 0 }}>
          {!isMobile && <BetterAuthHeader />}
          <ThemeToggle />
          {!isMobile && (
            <Link to="/dashboard">
              <Button
                type="primary"
                icon={<ArrowRight size={14} />}
                iconPosition="end"
                size="middle"
              >
                Dashboard
              </Button>
            </Link>
          )}
          {isMobile && (
            <Button
              type="text"
              icon={drawerOpen ? <X size={20} /> : <MenuIcon size={20} />}
              onClick={() => setDrawerOpen(!drawerOpen)}
              aria-label={drawerOpen ? 'Tutup menu' : 'Buka menu'}
              style={{ color: 'var(--sea-ink)' }}
            />
          )}
        </Flex>
      </Flex>

      {/* Mobile Drawer */}
      <Drawer
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        placement="right"
        size={280}
        title={
          <Typography.Text strong style={{ fontSize: 16 }}>
            Menu
          </Typography.Text>
        }
        styles={{
          body: { padding: 0 },
          header: {
            borderBottom: '1px solid var(--line)',
            backgroundColor: 'var(--header-bg)',
          },
        }}
      >
        <Flex vertical style={{ padding: 16 }}>
          {NAV_ITEMS.map((item) => (
            <a
              key={item.key}
              href={item.href}
              onClick={() => setDrawerOpen(false)}
              style={{
                display: 'block',
                padding: '12px 16px',
                color: 'var(--sea-ink)',
                textDecoration: 'none',
                fontSize: 15,
                fontWeight: 500,
                borderRadius: 8,
                transition: 'background-color 180ms ease',
              }}
            >
              {item.label}
            </a>
          ))}
          <Link
            to="/about"
            onClick={() => setDrawerOpen(false)}
            style={{
              display: 'block',
              padding: '12px 16px',
              color: 'var(--sea-ink)',
              textDecoration: 'none',
              fontSize: 15,
              fontWeight: 500,
              borderRadius: 8,
            }}
          >
            Tentang
          </Link>

          <div
            style={{
              marginTop: 16,
              borderTop: '1px solid var(--line)',
              paddingTop: 16,
            }}
          >
            <BetterAuthHeader />
          </div>

          <Link to="/dashboard" onClick={() => setDrawerOpen(false)}>
            <Button
              type="primary"
              icon={<ArrowRight size={14} />}
              iconPosition="end"
              size="large"
              block
              style={{ marginTop: 12 }}
            >
              Dashboard
            </Button>
          </Link>
        </Flex>
      </Drawer>
    </header>
  )
}
