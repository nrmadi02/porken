import { Flex, Typography } from 'antd'
import { useTheme } from '#/integrations/theme-provider'

const { Title, Text } = Typography

interface AuthPageLayoutProps {
  children: React.ReactNode
}

export default function AuthPageLayout({ children }: AuthPageLayoutProps) {
  const { resolved } = useTheme()

  return (
    <div
      className="landing-section landing-hero-gradient"
      style={{
        minHeight: 'calc(100vh - 64px - 80px)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Decorative Orbs */}
      <div className="deco-orb deco-orb--1" />
      <div className="deco-orb deco-orb--2" />

      {/* Glass Card */}
      <div
        className="rise-in"
        style={{
          width: '100%',
          maxWidth: 420,
          padding: '2.5rem',
          borderRadius: 20,
          border: '1px solid var(--glass-border)',
          background: resolved === 'dark' ? 'rgba(16, 30, 34, 0.75)' : 'rgba(255, 255, 255, 0.82)',
          backdropFilter: 'blur(20px)',
          WebkitBackdropFilter: 'blur(20px)',
          boxShadow: '0 8px 32px rgba(30, 90, 72, 0.08), 0 0 0 1px rgba(99, 102, 241, 0.06)',
          position: 'relative',
          zIndex: 1,
        }}
      >
        {/* Logo */}
        <Flex vertical align="center" style={{ marginBottom: 8 }}>
          <Flex
            align="center"
            gap={8}
            style={{
              padding: '6px 16px',
              borderRadius: 9999,
              border: '1px solid var(--chip-line)',
              backgroundColor: 'var(--chip-bg)',
              boxShadow: '0 4px 16px rgba(30,90,72,0.06)',
              marginBottom: 16,
            }}
          >
            <span
              style={{
                display: 'inline-block',
                width: 8,
                height: 8,
                borderRadius: '50%',
                background: 'linear-gradient(90deg, #6366f1, #818cf8)',
              }}
            />
            <span style={{ fontSize: 14, fontWeight: 600, color: 'var(--sea-ink)' }}>Porken</span>
          </Flex>

          <Title
            level={3}
            style={{
              margin: 0,
              fontFamily: '"Fraunces", Georgia, serif',
              color: 'var(--sea-ink)',
              textAlign: 'center',
            }}
          >
            Selamat Datang
          </Title>
          <Text
            style={{
              color: 'var(--sea-ink-soft)',
              fontSize: 14,
              textAlign: 'center',
            }}
          >
            Masuk ke akun Anda untuk melanjutkan
          </Text>
        </Flex>

        {/* Form Content */}
        <div style={{ marginTop: 24 }}>{children}</div>
      </div>
    </div>
  )
}
