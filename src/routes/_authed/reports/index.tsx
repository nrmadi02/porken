import { createFileRoute, useNavigate } from '@tanstack/react-router'
import { Button, Card, Col, Flex, Row, Typography, theme } from 'antd'
import { BarChart3, Scale, TrendingUp, Wallet } from 'lucide-react'

const { Title, Paragraph, Text } = Typography

export const Route = createFileRoute('/_authed/reports/')({
  component: ReportsHubPage,
})

interface ReportCardProps {
  icon: React.ReactNode
  title: string
  description: string
  route: string
  color: string
}

function ReportCard({ icon, title, description, route, color }: ReportCardProps) {
  const navigate = useNavigate()
  const { token } = theme.useToken()

  return (
    <Card
      hoverable
      style={{
        borderRadius: 12,
        border: `1px solid ${token.colorBorderSecondary}`,
        transition: 'transform 200ms ease, box-shadow 200ms ease',
      }}
      styles={{
        body: { padding: 24 },
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.transform = 'translateY(-2px)'
        e.currentTarget.style.boxShadow = '0 8px 24px rgba(0,0,0,0.08)'
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = 'translateY(0)'
        e.currentTarget.style.boxShadow = 'none'
      }}
    >
      <Flex vertical gap={16}>
        <div
          style={{
            width: 48,
            height: 48,
            borderRadius: 12,
            background: `${color}15`,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          {icon}
        </div>
        <div>
          <Title level={5} style={{ margin: 0 }}>
            {title}
          </Title>
          <Paragraph type="secondary" style={{ margin: '4px 0 0', fontSize: 13 }}>
            {description}
          </Paragraph>
        </div>
        <Button type="primary" block onClick={() => navigate({ to: route as string })}>
          Lihat Laporan
        </Button>
      </Flex>
    </Card>
  )
}

function ReportsHubPage() {
  const { token } = theme.useToken()

  const reports = [
    {
      icon: <TrendingUp size={24} style={{ color: token.colorSuccess }} />,
      title: 'Laporan Laba/Rugi',
      description:
        'Lihat ringkasan pendapatan dan beban untuk mengetahui laba atau rugi bersih periode tertentu.',
      route: '/reports/profit-loss',
      color: token.colorSuccess,
    },
    {
      icon: <Scale size={24} style={{ color: token.colorPrimary }} />,
      title: 'Laporan Neraca',
      description: 'Lihat posisi keuangan berupa aset, kewajiban, dan modal pada tanggal tertentu.',
      route: '/reports/balance-sheet',
      color: token.colorPrimary,
    },
    {
      icon: <Wallet size={24} style={{ color: token.colorWarning }} />,
      title: 'Laporan Arus Kas',
      description:
        'Lihat ringkasan arus kas masuk dan keluar dari aktivitas operasi, investasi, dan pendanaan.',
      route: '/reports/cash-flow',
      color: token.colorWarning,
    },
  ]

  return (
    <main>
      <Flex vertical gap={24}>
        <Flex align="center" gap={12}>
          <div
            style={{
              width: 40,
              height: 40,
              borderRadius: 10,
              background: `${token.colorPrimary}15`,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <BarChart3 size={22} style={{ color: token.colorPrimary }} />
          </div>
          <div>
            <Title level={4} style={{ margin: 0 }}>
              Laporan Keuangan
            </Title>
            <Text type="secondary" style={{ fontSize: 13 }}>
              Pilih jenis laporan yang ingin Anda lihat
            </Text>
          </div>
        </Flex>

        <Row gutter={[16, 16]}>
          {reports.map((report) => (
            <Col key={report.route} xs={24} md={8}>
              <ReportCard {...report} />
            </Col>
          ))}
        </Row>
      </Flex>
    </main>
  )
}
