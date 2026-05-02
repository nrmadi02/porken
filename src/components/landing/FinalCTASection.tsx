import { Button, Divider, Flex, Typography } from 'antd'
import { motion } from 'framer-motion'
import { ArrowRight, Phone, Settings, ShieldCheck, XCircle } from 'lucide-react'
import { fadeInUp, useScrollReveal } from './useScrollReveal'

const { Title, Text } = Typography

export default function FinalCTASection() {
  const { ref, isInView } = useScrollReveal()

  return (
    <section className="landing-section landing-section--cta" style={{ position: 'relative' }}>
      <div className="landing-container">
        <motion.div
          ref={ref}
          variants={fadeInUp}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          style={{ textAlign: 'center', maxWidth: 680, margin: '0 auto' }}
        >
          <div className="island-kicker" style={{ marginBottom: 12, color: '#6366f1' }}>
            Mulai Sekarang
          </div>

          <Title
            level={2}
            style={{
              fontSize: 'clamp(1.8rem, 4.5vw, 2.8rem)',
              fontWeight: 800,
              marginBottom: 16,
              marginTop: 0,
              letterSpacing: '-0.01em',
              lineHeight: 1.15,
            }}
          >
            Siap <span className="gradient-text">Otomatisasi</span> Laporan Keuangan Anda?
          </Title>

          <div className="section-divider" style={{ marginBottom: 20 }} />

          <Text
            style={{
              display: 'block',
              color: 'var(--sea-ink-soft)',
              fontSize: '1.1rem',
              marginBottom: 36,
              lineHeight: 1.65,
            }}
          >
            Bergabung dengan 500+ bisnis yang sudah menggunakan Porken untuk laporan keuangan
            otomatis.
          </Text>

          <Flex wrap="wrap" justify="center" gap={12} style={{ marginBottom: 32 }}>
            <Button
              type="primary"
              size="large"
              icon={<ArrowRight size={16} />}
              iconPosition="end"
              className="glow-btn"
              style={{
                height: 52,
                borderRadius: 12,
                fontWeight: 600,
                paddingInline: 28,
                fontSize: '1rem',
              }}
            >
              Mulai Gratis
            </Button>
            <Button
              size="large"
              icon={<Phone size={16} />}
              style={{
                height: 52,
                borderRadius: 12,
                fontWeight: 600,
                paddingInline: 24,
                fontSize: '1rem',
                borderColor: 'var(--chip-line)',
                background: 'var(--chip-bg)',
                backdropFilter: 'blur(8px)',
              }}
            >
              Hubungi Sales
            </Button>
          </Flex>

          <Divider style={{ margin: '0 auto 24px', maxWidth: 200, borderColor: 'var(--line)' }} />

          <Flex wrap="wrap" gap={16} justify="center">
            <span className="landing-trust-badge">
              <ShieldCheck size={14} /> Tanpa kartu kredit
            </span>
            <span className="landing-trust-badge">
              <Settings size={14} /> Setup 5 menit
            </span>
            <span className="landing-trust-badge">
              <XCircle size={14} /> Batal kapan saja
            </span>
          </Flex>
        </motion.div>
      </div>
    </section>
  )
}
