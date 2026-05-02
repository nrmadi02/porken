import { Card, Col, Flex, Row, Tag, Typography } from 'antd'
import { motion } from 'framer-motion'
import { Code2, LayoutGrid, Server, Shield } from 'lucide-react'
import { fadeInLeft, fadeInRight, staggerContainer, useScrollReveal } from './useScrollReveal'

const { Title, Paragraph } = Typography

const STACK_ITEMS = [
  {
    icon: <Shield size={22} />,
    title: 'Type Safety End-to-End',
    desc: 'TypeScript dari server functions ke React components.',
    color: '#6366f1',
    colorBg: 'rgba(99, 102, 241, 0.1)',
  },
  {
    icon: <Server size={22} />,
    title: 'SSR & Streaming',
    desc: 'First load cepat. SEO-friendly dan performant.',
    color: '#10b981',
    colorBg: 'rgba(16, 185, 129, 0.1)',
  },
  {
    icon: <LayoutGrid size={22} />,
    title: 'Ant Design v6',
    desc: '60+ komponen enterprise-grade siap pakai.',
    color: '#f59e0b',
    colorBg: 'rgba(245, 158, 11, 0.1)',
  },
  {
    icon: <Code2 size={22} />,
    title: 'Full-Stack TypeScript',
    desc: 'Satu bahasa, satu type system. Server-to-client.',
    color: '#8b5cf6',
    colorBg: 'rgba(139, 92, 246, 0.1)',
  },
]

const CODE_LINES = [
  {
    id: 'c1',
    tokens: [{ text: '// Server function — type-safe', cls: 'comment' }],
  },
  {
    id: 'c2',
    tokens: [
      { text: 'const', cls: 'keyword' },
      { text: ' getReport = ', cls: '' },
      { text: 'createServerFn', cls: 'fn' },
      { text: '()', cls: '' },
    ],
  },
  {
    id: 'c3',
    tokens: [
      { text: '  .', cls: '' },
      { text: 'validator', cls: 'fn' },
      { text: '((d: ', cls: '' },
      { text: 'ReportQuery', cls: 'type' },
      { text: ') => d)', cls: '' },
    ],
  },
  {
    id: 'c4',
    tokens: [
      { text: '  .', cls: '' },
      { text: 'handler', cls: 'fn' },
      { text: '(', cls: '' },
      { text: 'async', cls: 'keyword' },
      { text: ' ({ data }) => {', cls: '' },
    ],
  },
  {
    id: 'c5',
    tokens: [
      { text: '    ', cls: '' },
      { text: 'const', cls: 'keyword' },
      { text: ' report = ', cls: '' },
      { text: 'await', cls: 'keyword' },
      { text: ' db', cls: '' },
    ],
  },
  {
    id: 'c6',
    tokens: [
      { text: '      .report.', cls: '' },
      { text: 'findMany', cls: 'fn' },
      { text: '({', cls: '' },
    ],
  },
  {
    id: 'c7',
    tokens: [{ text: '        where: { period: data.period }', cls: '' }],
  },
  { id: 'c8', tokens: [{ text: '      })', cls: '' }] },
  {
    id: 'c9',
    tokens: [
      { text: '    ', cls: '' },
      { text: 'return', cls: 'keyword' },
      { text: ' report ', cls: '' },
      { text: '// auto-typed!', cls: 'comment' },
    ],
  },
  { id: 'c10', tokens: [{ text: '  })', cls: '' }] },
]

export default function TechStackSection() {
  const { ref, isInView } = useScrollReveal()

  return (
    <section className="landing-section landing-section--tech">
      <div className="landing-container">
        <motion.div
          ref={ref}
          variants={staggerContainer}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
        >
          {/* Section Header */}
          <motion.div variants={fadeInLeft} style={{ textAlign: 'center', marginBottom: 52 }}>
            <div className="island-kicker" style={{ marginBottom: 10, color: '#6366f1' }}>
              Teknologi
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
              Dibangun dengan Stack Modern
            </Title>
            <div className="section-divider" style={{ marginBottom: 16 }} />
            <Paragraph
              style={{
                color: 'var(--sea-ink-soft)',
                maxWidth: 560,
                margin: '0 auto',
                lineHeight: 1.65,
              }}
            >
              TanStack Start + Ant Design. Type-safe, performant, dan maintainable.
            </Paragraph>
          </motion.div>

          <Row gutter={[32, 32]} align="middle">
            {/* Stack Info Cards */}
            <Col xs={24} lg={13}>
              <motion.div variants={fadeInLeft}>
                <Row gutter={[16, 16]}>
                  {STACK_ITEMS.map((item) => (
                    <Col key={item.title} xs={12}>
                      <Card
                        className="glass-card"
                        style={{
                          height: '100%',
                          border: 'none',
                          borderRadius: 14,
                        }}
                        styles={{ body: { padding: '20px 18px' } }}
                      >
                        <div
                          style={{
                            width: 40,
                            height: 40,
                            borderRadius: 10,
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            background: item.colorBg,
                            color: item.color,
                            marginBottom: 14,
                          }}
                        >
                          {item.icon}
                        </div>
                        <Title
                          level={5}
                          style={{
                            marginTop: 0,
                            marginBottom: 6,
                            fontWeight: 700,
                            fontSize: '0.92rem',
                          }}
                        >
                          {item.title}
                        </Title>
                        <Paragraph
                          style={{
                            color: 'var(--sea-ink-soft)',
                            margin: 0,
                            fontSize: '0.82rem',
                            lineHeight: 1.55,
                          }}
                        >
                          {item.desc}
                        </Paragraph>
                      </Card>
                    </Col>
                  ))}
                </Row>
              </motion.div>
            </Col>

            {/* Code Block */}
            <Col xs={24} lg={11}>
              <motion.div variants={fadeInRight}>
                <div className="landing-code-block">
                  {/* Window Dots */}
                  <Flex gap={6} style={{ marginBottom: 16 }}>
                    <span
                      style={{
                        width: 10,
                        height: 10,
                        borderRadius: '50%',
                        background: '#ef4444',
                        display: 'inline-block',
                      }}
                    />
                    <span
                      style={{
                        width: 10,
                        height: 10,
                        borderRadius: '50%',
                        background: '#f59e0b',
                        display: 'inline-block',
                      }}
                    />
                    <span
                      style={{
                        width: 10,
                        height: 10,
                        borderRadius: '50%',
                        background: '#10b981',
                        display: 'inline-block',
                      }}
                    />
                  </Flex>

                  <pre
                    style={{
                      margin: 0,
                      fontFamily: 'inherit',
                      fontSize: 'inherit',
                      lineHeight: 'inherit',
                      whiteSpace: 'pre-wrap',
                    }}
                  >
                    {CODE_LINES.map((line) => (
                      <span key={line.id}>
                        {line.tokens.map((t, ti) => {
                          const key = `tk-${line.id}-${ti}-${t.text.slice(0, 8)}`
                          return t.cls ? (
                            <span key={key} className={t.cls}>
                              {t.text}
                            </span>
                          ) : (
                            <span key={key}>{t.text}</span>
                          )
                        })}
                        {'\n'}
                      </span>
                    ))}
                  </pre>
                </div>

                {/* Tech Tags */}
                <Flex wrap="wrap" gap={8} style={{ marginTop: 20 }}>
                  <Tag
                    color="blue"
                    style={{
                      borderRadius: 6,
                      paddingInline: 10,
                      fontWeight: 600,
                    }}
                  >
                    TanStack Start
                  </Tag>
                  <Tag
                    color="green"
                    style={{
                      borderRadius: 6,
                      paddingInline: 10,
                      fontWeight: 600,
                    }}
                  >
                    Ant Design
                  </Tag>
                  <Tag
                    color="purple"
                    style={{
                      borderRadius: 6,
                      paddingInline: 10,
                      fontWeight: 600,
                    }}
                  >
                    TypeScript
                  </Tag>
                  <Tag
                    color="orange"
                    style={{
                      borderRadius: 6,
                      paddingInline: 10,
                      fontWeight: 600,
                    }}
                  >
                    Prisma
                  </Tag>
                </Flex>
              </motion.div>
            </Col>
          </Row>
        </motion.div>
      </div>
    </section>
  )
}
