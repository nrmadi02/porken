import { Avatar, Card, Col, Flex, Rate, Row, Typography } from 'antd'
import { motion } from 'framer-motion'
import { fadeInUp, staggerContainer, useScrollReveal } from './useScrollReveal'

const { Title, Paragraph, Text } = Typography

const TESTIMONIALS = [
  {
    name: 'Sarah Wijaya',
    role: 'Owner',
    company: 'Toko Batik Nusantara',
    quote:
      'Sebelum pakai Porken, saya butuh 2 hari untuk menyusun laporan keuangan. Sekarang cuma 5 menit. Luar biasa!',
    rating: 5,
    initials: 'SW',
    color: '#6366f1',
    colorBg: 'rgba(99, 102, 241, 0.1)',
  },
  {
    name: 'Budi Santoso',
    role: 'Finance Manager',
    company: 'PT Maju Bersama',
    quote:
      'Integrasi bank dan auto-categorization benar-benar menghemat waktu tim finance kami. ROI-nya jelas terasa.',
    rating: 5,
    initials: 'BS',
    color: '#10b981',
    colorBg: 'rgba(16, 185, 129, 0.1)',
  },
  {
    name: 'Rina Pratiwi',
    role: 'Freelance Accountant',
    company: 'Independent',
    quote:
      'Saya kelola 12 klien sekaligus dengan Porken. Dashboard real-time dan export PDF membuat pekerjaan jadi sangat efisien.',
    rating: 5,
    initials: 'RP',
    color: '#f59e0b',
    colorBg: 'rgba(245, 158, 11, 0.1)',
  },
]

export default function TestimonialsSection() {
  const { ref, isInView } = useScrollReveal()

  return (
    <section className="landing-section landing-section--testimonials">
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
              Testimoni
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
              Dipercaya oleh Ratusan Bisnis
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
              Dengarkan langsung dari pengguna yang sudah merasakan manfaatnya.
            </Paragraph>
          </motion.div>

          {/* Testimonial Cards */}
          <Row gutter={[24, 24]}>
            {TESTIMONIALS.map((t) => (
              <Col key={t.name} xs={24} sm={8}>
                <motion.div variants={fadeInUp}>
                  <Card
                    className="glass-card"
                    style={{
                      height: '100%',
                      border: 'none',
                      borderRadius: 16,
                      position: 'relative',
                      overflow: 'hidden',
                    }}
                    styles={{ body: { padding: '32px 28px' } }}
                  >
                    {/* Decorative Quote Mark */}
                    <div
                      className="quote-mark"
                      style={{
                        position: 'absolute',
                        top: 12,
                        right: 20,
                      }}
                    >
                      &ldquo;
                    </div>

                    {/* Stars */}
                    <Rate
                      disabled
                      defaultValue={t.rating}
                      style={{ fontSize: 14, marginBottom: 20 }}
                    />

                    {/* Quote */}
                    <Paragraph
                      style={{
                        color: 'var(--sea-ink)',
                        fontSize: '0.95rem',
                        lineHeight: 1.7,
                        marginBottom: 24,
                        position: 'relative',
                        zIndex: 1,
                      }}
                    >
                      &ldquo;{t.quote}&rdquo;
                    </Paragraph>

                    {/* Author */}
                    <Flex align="center" gap={12}>
                      <div
                        style={{
                          position: 'relative',
                          flexShrink: 0,
                        }}
                      >
                        {/* Gradient ring around avatar */}
                        <div
                          style={{
                            width: 48,
                            height: 48,
                            borderRadius: '50%',
                            padding: 2,
                            background: `linear-gradient(135deg, ${t.color}, color-mix(in oklab, ${t.color} 50%, white))`,
                          }}
                        >
                          <Avatar
                            size={44}
                            style={{
                              background: t.colorBg,
                              color: t.color,
                              fontWeight: 700,
                              fontSize: '0.95rem',
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                            }}
                          >
                            {t.initials}
                          </Avatar>
                        </div>
                      </div>
                      <div>
                        <Text strong style={{ display: 'block', fontSize: '0.9rem' }}>
                          {t.name}
                        </Text>
                        <Text
                          style={{
                            color: 'var(--sea-ink-soft)',
                            fontSize: '0.8rem',
                          }}
                        >
                          {t.role}, {t.company}
                        </Text>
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
