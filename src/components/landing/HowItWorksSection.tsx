import { Card, Col, Row, Typography } from 'antd'
import { motion } from 'framer-motion'
import { FileText, Landmark, Zap } from 'lucide-react'
import { fadeInUp, staggerContainer, useScrollReveal } from './useScrollReveal'

const { Title, Paragraph, Text } = Typography

const STEPS = [
  {
    icon: <Landmark size={30} />,
    num: '01',
    title: 'Hubungkan Akun',
    desc: 'Integrasikan akun bank atau kas Anda. Atau mulai dari nol — tanpa integrasi juga bisa.',
    detail: 'BCA · Mandiri · BNI · BRI',
    color: '#6366f1',
    colorBg: 'rgba(99, 102, 241, 0.1)',
  },
  {
    icon: <Zap size={30} />,
    num: '02',
    title: 'Input Transaksi',
    desc: 'Catat transaksi manual atau import dari CSV. AI kategorisasi otomatis menghemat waktu Anda.',
    detail: 'Manual · CSV · Auto-categorize',
    color: '#10b981',
    colorBg: 'rgba(16, 185, 129, 0.1)',
  },
  {
    icon: <FileText size={30} />,
    num: '03',
    title: 'Generate Laporan',
    desc: 'Laporan keuangan lengkap siap dalam hitungan detik. Laba/Rugi, Neraca, Arus Kas — semua otomatis.',
    detail: 'Laba/Rugi · Neraca · Arus Kas',
    color: '#f59e0b',
    colorBg: 'rgba(245, 158, 11, 0.1)',
  },
]

export default function HowItWorksSection() {
  const { ref, isInView } = useScrollReveal()

  return (
    <section className="landing-section landing-section--how">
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
              Cara Kerja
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
              3 Langkah Menuju Laporan Otomatis
            </Title>
            <div className="section-divider" style={{ marginBottom: 16 }} />
            <Paragraph
              style={{
                color: 'var(--sea-ink-soft)',
                maxWidth: 480,
                margin: '0 auto',
                lineHeight: 1.65,
              }}
            >
              Tanpa setup rumit. Tanpa keahlian akuntansi. Cukup 3 langkah sederhana.
            </Paragraph>
          </motion.div>

          {/* Steps */}
          <Row gutter={[28, 28]} justify="center">
            {STEPS.map((step, i) => (
              <Col key={step.num} xs={24} sm={8} style={{ position: 'relative' }}>
                <motion.div variants={fadeInUp}>
                  <Card
                    className="gradient-border-card"
                    style={{
                      textAlign: 'center',
                      height: '100%',
                      border: 'none',
                      background: 'var(--glass-bg)',
                    }}
                    styles={{ body: { padding: '32px 24px' } }}
                  >
                    {/* Step Number */}
                    <Text
                      style={{
                        fontSize: '0.65rem',
                        fontWeight: 800,
                        letterSpacing: '0.15em',
                        color: step.color,
                        display: 'block',
                        marginBottom: 20,
                        textTransform: 'uppercase',
                      }}
                    >
                      Langkah {step.num}
                    </Text>

                    {/* Icon Circle */}
                    <div
                      style={{
                        width: 72,
                        height: 72,
                        borderRadius: '50%',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        margin: '0 auto 22px',
                        background: step.colorBg,
                        border: `1.5px solid color-mix(in oklab, ${step.color} 20%, transparent)`,
                        color: step.color,
                        position: 'relative',
                      }}
                    >
                      {/* Glow behind circle */}
                      <div
                        style={{
                          position: 'absolute',
                          inset: -8,
                          borderRadius: '50%',
                          background: `radial-gradient(circle, ${step.color}08, transparent 70%)`,
                          pointerEvents: 'none',
                        }}
                      />
                      <span style={{ position: 'relative', zIndex: 1 }}>{step.icon}</span>
                    </div>

                    <Title
                      level={4}
                      style={{
                        marginTop: 0,
                        marginBottom: 10,
                        fontWeight: 700,
                      }}
                    >
                      {step.title}
                    </Title>
                    <Paragraph
                      style={{
                        color: 'var(--sea-ink-soft)',
                        margin: '0 0 16px',
                        lineHeight: 1.65,
                        fontSize: '0.92rem',
                      }}
                    >
                      {step.desc}
                    </Paragraph>

                    {/* Detail Tag */}
                    <div
                      style={{
                        fontSize: '0.75rem',
                        color: step.color,
                        fontWeight: 600,
                        background: step.colorBg,
                        borderRadius: 8,
                        padding: '6px 14px',
                        display: 'inline-block',
                        letterSpacing: '0.02em',
                      }}
                    >
                      {step.detail}
                    </div>
                  </Card>

                  {/* Connector Arrow (desktop only) */}
                  {i < STEPS.length - 1 && <div className="step-connector" />}
                </motion.div>
              </Col>
            ))}
          </Row>
        </motion.div>
      </div>
    </section>
  )
}
