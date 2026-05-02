import { Card, Col, Flex, Row, Typography } from 'antd'
import { motion } from 'framer-motion'
import { BarChart3, CloudCog, Code2, FileSpreadsheet, Zap } from 'lucide-react'
import { fadeInUp, staggerContainer, useScrollReveal } from './useScrollReveal'

const { Title, Paragraph } = Typography

const FEATURES = [
  {
    icon: <BarChart3 size={26} />,
    title: 'Laporan Otomatis',
    desc: 'Laba/Rugi, Neraca, dan Arus Kas yang ter-generate otomatis dari data transaksi Anda — dalam 1 klik.',
    colorClass: 'icon-container--indigo',
    color: '#6366f1',
    span: 8,
  },
  {
    icon: <Zap size={26} />,
    title: 'Pencatatan Cerdas',
    desc: 'Input transaksi dengan kategorisasi otomatis menggunakan AI. Hemat waktu, minim error.',
    colorClass: 'icon-container--emerald',
    color: '#10b981',
    span: 8,
  },
  {
    icon: <CloudCog size={26} />,
    title: 'Dashboard Real-time',
    desc: 'Update keuangan bisnis secara live. Pantau cashflow, profit, dan expense kapan saja.',
    colorClass: 'icon-container--amber',
    color: '#f59e0b',
    span: 8,
  },
  {
    icon: <FileSpreadsheet size={26} />,
    title: 'Export & Integrasi',
    desc: 'Export ke PDF, Excel, CSV. Integrasi langsung dengan bank dan payment gateway populer.',
    colorClass: 'icon-container--rose',
    color: '#ef4444',
    span: 12,
  },
  {
    icon: <Code2 size={26} />,
    title: 'Type-Safe & Secure',
    desc: 'Dibangun dengan TanStack Start — end-to-end type safety dari server hingga client. Data terenkripsi.',
    colorClass: 'icon-container--violet',
    color: '#8b5cf6',
    span: 12,
  },
]

export default function FeaturesSection() {
  const { ref, isInView } = useScrollReveal()

  return (
    <section className="landing-section landing-section--features">
      <div className="landing-container">
        <motion.div
          ref={ref}
          variants={staggerContainer}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
        >
          {/* Section Header */}
          <motion.div variants={fadeInUp} style={{ textAlign: 'center', marginBottom: 52 }}>
            <div className="island-kicker" style={{ marginBottom: 10, color: '#6366f1' }}>
              Fitur Unggulan
            </div>
            <Title
              level={2}
              style={{
                fontSize: 'clamp(1.75rem, 4vw, 2.5rem)',
                fontWeight: 800,
                marginBottom: 12,
                marginTop: 0,
                letterSpacing: '-0.01em',
              }}
            >
              Semua yang Bisnis Anda Butuhkan
            </Title>
            <div className="section-divider" style={{ marginBottom: 16 }} />
            <Paragraph
              style={{
                color: 'var(--sea-ink-soft)',
                maxWidth: 520,
                margin: '0 auto',
                fontSize: '1.05rem',
                lineHeight: 1.65,
              }}
            >
              Dari pencatatan hingga laporan final — semua otomatis dan akurat.
            </Paragraph>
          </motion.div>

          {/* Bento Grid: 3+2 layout */}
          <Row gutter={[20, 20]}>
            {/* First row: 3 equal cards */}
            {FEATURES.slice(0, 3).map((f) => (
              <Col key={f.title} xs={24} sm={12} lg={8}>
                <motion.div variants={fadeInUp}>
                  <Card
                    hoverable
                    className="glass-card"
                    style={{ height: '100%', border: 'none', borderRadius: 16 }}
                    styles={{
                      body: { padding: 28 },
                    }}
                  >
                    <div className={`icon-container ${f.colorClass}`} style={{ marginBottom: 18 }}>
                      <span
                        style={{
                          color: f.color,
                          position: 'relative',
                          zIndex: 1,
                        }}
                      >
                        {f.icon}
                      </span>
                    </div>
                    <Title level={4} style={{ marginTop: 0, marginBottom: 8, fontWeight: 700 }}>
                      {f.title}
                    </Title>
                    <Paragraph
                      style={{
                        color: 'var(--sea-ink-soft)',
                        margin: 0,
                        lineHeight: 1.65,
                      }}
                    >
                      {f.desc}
                    </Paragraph>
                  </Card>
                </motion.div>
              </Col>
            ))}

            {/* Second row: 2 wider cards */}
            {FEATURES.slice(3).map((f) => (
              <Col key={f.title} xs={24} sm={12}>
                <motion.div variants={fadeInUp}>
                  <Card
                    hoverable
                    className="glass-card"
                    style={{ height: '100%', border: 'none', borderRadius: 16 }}
                    styles={{
                      body: { padding: 28 },
                    }}
                  >
                    <Flex align="flex-start" gap={18}>
                      <div className={`icon-container ${f.colorClass}`} style={{ flexShrink: 0 }}>
                        <span
                          style={{
                            color: f.color,
                            position: 'relative',
                            zIndex: 1,
                          }}
                        >
                          {f.icon}
                        </span>
                      </div>
                      <div>
                        <Title
                          level={4}
                          style={{
                            marginTop: 0,
                            marginBottom: 8,
                            fontWeight: 700,
                          }}
                        >
                          {f.title}
                        </Title>
                        <Paragraph
                          style={{
                            color: 'var(--sea-ink-soft)',
                            margin: 0,
                            lineHeight: 1.65,
                          }}
                        >
                          {f.desc}
                        </Paragraph>
                      </div>
                    </Flex>
                  </Card>
                </motion.div>
              </Col>
            ))}
          </Row>
        </motion.div>
      </div>
    </section>
  )
}
