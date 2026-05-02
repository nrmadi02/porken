import { Button, Card, Col, Flex, Row, Typography } from 'antd'
import { motion } from 'framer-motion'
import { Check, Crown, Minus } from 'lucide-react'
import { fadeInUp, staggerContainer, useScrollReveal } from './useScrollReveal'

const { Title, Paragraph, Text } = Typography

const PLANS = [
  {
    name: 'Starter',
    price: 'Rp 0',
    period: '/bulan',
    desc: 'Untuk freelancer & bisnis yang baru mulai.',
    popular: false,
    cta: 'Mulai Gratis',
    ctaType: 'default' as const,
    features: [
      { text: '1 bisnis', included: true },
      { text: 'Laporan Laba/Rugi dasar', included: true },
      { text: 'Export PDF', included: true },
      { text: '100 transaksi/bulan', included: true },
      { text: 'Integrasi bank', included: false },
      { text: 'Multi-user', included: false },
      { text: 'API access', included: false },
    ],
  },
  {
    name: 'Pro',
    price: 'Rp 299K',
    period: '/bulan',
    desc: 'Untuk bisnis yang bertumbuh. Paket terlengkap.',
    popular: true,
    cta: 'Coba Gratis 14 Hari',
    ctaType: 'primary' as const,
    features: [
      { text: 'Unlimited bisnis', included: true },
      { text: 'Semua laporan (L/R, Neraca, Arus Kas)', included: true },
      { text: 'Export PDF, Excel, CSV', included: true },
      { text: 'Unlimited transaksi', included: true },
      { text: 'Integrasi bank', included: true },
      { text: 'Multi-user (5 seat)', included: true },
      { text: 'API access', included: false },
    ],
  },
  {
    name: 'Enterprise',
    price: 'Custom',
    period: '',
    desc: 'Untuk organisasi besar dengan kebutuhan khusus.',
    popular: false,
    cta: 'Hubungi Sales',
    ctaType: 'default' as const,
    features: [
      { text: 'Unlimited bisnis', included: true },
      { text: 'Semua laporan + custom report', included: true },
      { text: 'Export semua format', included: true },
      { text: 'Unlimited transaksi', included: true },
      { text: 'Integrasi bank + payment gateway', included: true },
      { text: 'Unlimited user', included: true },
      { text: 'Full API access + webhook', included: true },
    ],
  },
]

export default function PricingSection() {
  const { ref, isInView } = useScrollReveal()

  return (
    <section className="landing-section landing-section--pricing">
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
              Harga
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
              Pilih Paket yang Tepat untuk Anda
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
              Mulai gratis, upgrade kapan saja. Tanpa kartu kredit untuk trial.
            </Paragraph>
          </motion.div>

          {/* Pricing Cards */}
          <Row gutter={[24, 24]} align="stretch" justify="center">
            {PLANS.map((plan) => (
              <Col
                key={plan.name}
                xs={24}
                sm={8}
                style={{ maxWidth: plan.popular ? undefined : 380 }}
              >
                <motion.div variants={fadeInUp} style={{ height: '100%' }}>
                  <Card
                    className={plan.popular ? 'pricing-popular' : 'glass-card'}
                    style={{
                      height: '100%',
                      display: 'flex',
                      flexDirection: 'column',
                      border: plan.popular ? undefined : 'none',
                      borderRadius: 16,
                      position: 'relative',
                      overflow: 'visible',
                    }}
                    styles={{
                      body: {
                        padding: 28,
                        flex: 1,
                        display: 'flex',
                        flexDirection: 'column',
                      },
                    }}
                  >
                    {/* Popular Badge */}
                    {plan.popular && (
                      <div
                        style={{
                          alignSelf: 'flex-start',
                          marginBottom: 16,
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: 6,
                          padding: '5px 14px',
                          borderRadius: 8,
                          fontWeight: 700,
                          letterSpacing: '0.06em',
                          fontSize: '0.72rem',
                          color: '#fff',
                          background: 'var(--gradient-primary)',
                          boxShadow: '0 4px 14px rgba(99, 102, 241, 0.35)',
                        }}
                      >
                        <Crown size={12} /> MOST POPULAR
                      </div>
                    )}

                    {/* Plan Name */}
                    <Title
                      level={3}
                      style={{
                        marginTop: plan.popular ? 0 : 28,
                        marginBottom: 4,
                        fontWeight: 800,
                        color: plan.popular ? '#fff' : undefined,
                      }}
                    >
                      {plan.name}
                    </Title>

                    {/* Description */}
                    <Paragraph
                      style={{
                        color: plan.popular
                          ? 'color-mix(in oklab, #fff 75%, transparent)'
                          : 'var(--sea-ink-soft)',
                        margin: '0 0 20px',
                        fontSize: '0.9rem',
                        lineHeight: 1.5,
                      }}
                    >
                      {plan.desc}
                    </Paragraph>

                    {/* Price */}
                    <div style={{ marginBottom: 28 }}>
                      <Text
                        style={{
                          fontSize: 'clamp(1.9rem, 3.2vw, 2.8rem)',
                          fontWeight: 800,
                          color: plan.popular ? '#fff' : 'var(--sea-ink)',
                          textShadow: plan.popular ? '0 2px 20px rgba(99, 102, 241, 0.3)' : 'none',
                        }}
                      >
                        {plan.price}
                      </Text>
                      {plan.period && (
                        <Text
                          style={{
                            color: plan.popular
                              ? 'color-mix(in oklab, #fff 65%, transparent)'
                              : 'var(--sea-ink-soft)',
                            fontSize: '0.9rem',
                            marginLeft: 2,
                          }}
                        >
                          {plan.period}
                        </Text>
                      )}
                    </div>

                    {/* Features */}
                    <div style={{ flex: 1 }}>
                      {plan.features.map((f) => (
                        <Flex
                          key={f.text}
                          align="center"
                          gap={10}
                          style={{
                            padding: '8px 0',
                            fontSize: '0.88rem',
                            color: f.included
                              ? plan.popular
                                ? '#fff'
                                : 'var(--sea-ink)'
                              : plan.popular
                                ? 'color-mix(in oklab, #fff 55%, transparent)'
                                : 'var(--sea-ink-soft)',
                            opacity: f.included ? 1 : plan.popular ? 0.45 : 0.45,
                          }}
                        >
                          {f.included ? (
                            <div
                              style={{
                                width: plan.popular ? 22 : 18,
                                height: plan.popular ? 22 : 18,
                                borderRadius: '50%',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                background: plan.popular
                                  ? 'rgba(255, 255, 255, 0.2)'
                                  : 'rgba(16, 185, 129, 0.12)',
                                flexShrink: 0,
                              }}
                            >
                              <Check
                                size={plan.popular ? 13 : 11}
                                color={plan.popular ? '#fff' : '#10b981'}
                                strokeWidth={3}
                              />
                            </div>
                          ) : (
                            <div
                              style={{
                                width: plan.popular ? 22 : 18,
                                height: plan.popular ? 22 : 18,
                                borderRadius: '50%',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                flexShrink: 0,
                              }}
                            >
                              <Minus
                                size={plan.popular ? 13 : 11}
                                color={
                                  plan.popular
                                    ? 'color-mix(in oklab, #fff 50%, transparent)'
                                    : 'var(--sea-ink-soft)'
                                }
                              />
                            </div>
                          )}
                          <span>{f.text}</span>
                        </Flex>
                      ))}
                    </div>

                    {/* CTA Button */}
                    <Button
                      type={plan.ctaType}
                      size="large"
                      block
                      className={plan.popular ? 'glow-btn' : ''}
                      style={{
                        marginTop: 24,
                        fontWeight: 700,
                        height: 50,
                        borderRadius: 12,
                        fontSize: '0.95rem',
                        letterSpacing: '0.01em',
                      }}
                    >
                      {plan.cta}
                    </Button>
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
