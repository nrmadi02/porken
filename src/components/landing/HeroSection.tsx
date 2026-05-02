import { Button, Col, Flex, Grid, Row, Statistic, Tag, Typography } from 'antd'
import { motion } from 'framer-motion'
import {
  ArrowRight,
  Banknote,
  PlayCircle,
  ShieldCheck,
  ShoppingCart,
  Sparkles,
  TrendingUp,
} from 'lucide-react'
import { fadeInUp, staggerContainer, useScrollReveal } from './useScrollReveal'

const { useBreakpoint } = Grid
const { Title, Text } = Typography

const MOCK_TRANSACTIONS = [
  {
    key: 1,
    desc: 'Penjualan Online',
    category: 'Pendapatan',
    amount: 15000000,
    icon: <TrendingUp size={14} />,
  },
  {
    key: 2,
    desc: 'Bahan Baku',
    category: 'Beban',
    amount: -4200000,
    icon: <ShoppingCart size={14} />,
  },
  {
    key: 3,
    desc: 'Sewa Ruko',
    category: 'Beban',
    amount: -3500000,
    icon: <Banknote size={14} />,
  },
  {
    key: 4,
    desc: 'Jasa Konsultasi',
    category: 'Pendapatan',
    amount: 8500000,
    icon: <TrendingUp size={14} />,
  },
]

function formatCurrency(n: number) {
  const abs = Math.abs(n)
  const prefix = n < 0 ? '-' : ''
  if (abs >= 1_000_000) return `${prefix}Rp ${(abs / 1_000_000).toFixed(1)}jt`
  return `${prefix}Rp ${abs.toLocaleString('id-ID')}`
}

const STATS = [
  {
    title: 'Total Pendapatan',
    value: 23500000,
    icon: <TrendingUp size={16} />,
    color: '#10b981',
  },
  {
    title: 'Total Pengeluaran',
    value: 7700000,
    icon: <ShoppingCart size={16} />,
    color: '#ef4444',
  },
  {
    title: 'Laba Bersih',
    value: 15800000,
    icon: <Banknote size={16} />,
    color: '#6366f1',
  },
]

export default function HeroSection() {
  const { ref, isInView } = useScrollReveal()
  const screens = useBreakpoint()
  const isMobile = !screens.md

  return (
    <section
      className="landing-section landing-section--hero"
      style={{ paddingTop: '4rem', paddingBottom: '5rem' }}
    >
      <div className="landing-container">
        <motion.div
          ref={ref}
          variants={staggerContainer}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
        >
          {/* Hero Content */}
          <motion.div
            variants={fadeInUp}
            style={{ textAlign: 'center', maxWidth: 760, margin: '0 auto' }}
          >
            <Tag
              color="blue"
              icon={<Sparkles size={12} />}
              style={{
                marginBottom: 16,
                padding: '4px 14px',
                borderRadius: 9999,
                fontSize: '0.75rem',
                fontWeight: 600,
                letterSpacing: '0.04em',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '8px',
                maxWidth: 'fit-content',
                margin: '0 auto',
              }}
            >
              Laporan Keuangan Otomatis
            </Tag>

            <Title
              level={1}
              style={{
                fontSize: 'clamp(2.2rem, 5.5vw, 3.8rem)',
                fontWeight: 800,
                lineHeight: 1.08,
                marginBottom: 20,
                marginTop: 0,
                letterSpacing: '-0.02em',
              }}
            >
              Laporan Keuangan <span className="gradient-text">Otomatis</span> dalam Hitungan Detik
            </Title>

            <Text
              style={{
                display: 'block',
                fontSize: 'clamp(1rem, 2vw, 1.2rem)',
                color: 'var(--sea-ink-soft)',
                maxWidth: 560,
                margin: '0 auto 32px',
                lineHeight: 1.65,
              }}
            >
              Porken mengubah pencatatan transaksi menjadi laporan Laba/Rugi, Neraca, dan Arus Kas
              yang akurat — tanpa keahlian akuntansi.
            </Text>

            <Flex wrap="wrap" justify="center" gap={12}>
              <Button
                type="primary"
                size="large"
                icon={<ArrowRight size={16} />}
                iconPosition="end"
                className="glow-btn"
                style={{
                  height: 48,
                  borderRadius: 12,
                  fontWeight: 600,
                  paddingInline: 24,
                }}
              >
                Coba Gratis 14 Hari
              </Button>
              <Button
                size="large"
                icon={<PlayCircle size={16} />}
                style={{
                  height: 48,
                  borderRadius: 12,
                  fontWeight: 600,
                  borderColor: 'var(--chip-line)',
                  background: 'var(--chip-bg)',
                  backdropFilter: 'blur(8px)',
                }}
              >
                Lihat Demo
              </Button>
            </Flex>

            <Flex wrap="wrap" justify="center" gap={10} style={{ marginTop: 28 }}>
              {[
                { text: '500+ bisnis aktif', icon: <ShieldCheck size={13} /> },
                { text: '4.9/5 rating', icon: <Sparkles size={13} /> },
                { text: 'Setup 5 menit', icon: <Sparkles size={13} /> },
              ].map((t) => (
                <span key={t.text} className="landing-trust-badge">
                  {t.icon} {t.text}
                </span>
              ))}
            </Flex>
          </motion.div>

          {/* Dashboard Mockup */}
          <motion.div variants={fadeInUp} style={{ marginTop: 56 }}>
            <div className="landing-mockup" style={{ maxWidth: 920, margin: '0 auto' }}>
              {/* Stats Row */}
              <div
                style={{
                  padding: isMobile ? '16px' : '20px 24px',
                  display: 'grid',
                  gridTemplateColumns: isMobile ? '1fr' : 'repeat(3, 1fr)',
                  gap: 16,
                  borderBottom: '1px solid var(--line)',
                  background: 'var(--surface-strong)',
                }}
              >
                {STATS.map((stat) => (
                  <div key={stat.title} className="stat-glow" style={{ color: stat.color }}>
                    <Statistic
                      title={
                        <span style={{ fontSize: '0.78rem', fontWeight: 600 }}>{stat.title}</span>
                      }
                      value={stat.value}
                      prefix={stat.icon}
                      precision={0}
                      valueStyle={{
                        color: stat.color,
                        fontSize: 'clamp(1rem, 2vw, 1.3rem)',
                        fontWeight: 700,
                      }}
                      formatter={(v) => `Rp ${Number(v).toLocaleString('id-ID')}`}
                    />
                  </div>
                ))}
              </div>

              {/* Transactions Table */}
              <div
                style={{
                  padding: isMobile ? '12px 16px 16px' : '0 24px 20px',
                  background: 'var(--surface-strong)',
                }}
              >
                <Row
                  style={{
                    fontSize: '0.78rem',
                    borderBottom: '1px solid var(--line)',
                    paddingBottom: 10,
                    paddingTop: isMobile ? 8 : 16,
                    color: 'var(--sea-ink-soft)',
                    fontWeight: 600,
                  }}
                >
                  <Col span={10}>Transaksi</Col>
                  <Col span={7}>Kategori</Col>
                  <Col span={7} style={{ textAlign: 'right' }}>
                    Jumlah
                  </Col>
                </Row>
                {MOCK_TRANSACTIONS.map((tx, i) => (
                  <Row
                    key={tx.key}
                    align="middle"
                    style={{
                      padding: '12px 0',
                      borderBottom:
                        i < MOCK_TRANSACTIONS.length - 1
                          ? '1px solid color-mix(in oklab, var(--line) 50%, transparent)'
                          : 'none',
                      fontSize: '0.85rem',
                    }}
                  >
                    <Col span={10}>
                      <Flex align="center" gap={8}>
                        <div
                          style={{
                            width: 28,
                            height: 28,
                            borderRadius: 8,
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            background:
                              tx.amount >= 0 ? 'rgba(16, 185, 129, 0.1)' : 'rgba(239, 68, 68, 0.1)',
                            color: tx.amount >= 0 ? '#10b981' : '#ef4444',
                            flexShrink: 0,
                          }}
                        >
                          {tx.icon}
                        </div>
                        <Text style={{ fontWeight: 500 }}>{tx.desc}</Text>
                      </Flex>
                    </Col>
                    <Col span={7}>
                      <Tag
                        style={{
                          borderRadius: 6,
                          fontSize: '0.75rem',
                          fontWeight: 500,
                          background:
                            tx.category === 'Pendapatan'
                              ? 'rgba(16, 185, 129, 0.08)'
                              : 'rgba(239, 68, 68, 0.08)',
                          color: tx.category === 'Pendapatan' ? '#10b981' : '#ef4444',
                          border: 'none',
                        }}
                      >
                        {tx.category}
                      </Tag>
                    </Col>
                    <Col span={7} style={{ textAlign: 'right' }}>
                      <Text
                        strong
                        style={{
                          color: tx.amount >= 0 ? '#10b981' : '#ef4444',
                          fontWeight: 600,
                        }}
                      >
                        {formatCurrency(tx.amount)}
                      </Text>
                    </Col>
                  </Row>
                ))}
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
