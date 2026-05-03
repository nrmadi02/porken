import { useNavigate } from '@tanstack/react-router'
import { createFileRoute } from '@tanstack/react-router'
import { Button, Card, Col, Empty, Flex, Row, Statistic, Table, Typography, theme } from 'antd'
import type { TableColumnsType } from 'antd'
import { BarChart3, DollarSign, Plus, TrendingDown, TrendingUp, Wallet } from 'lucide-react'
import { formatDateShort } from '#/lib/format'
import { formatRupiah } from '#/lib/format'
import { getDashboardStats, getRecentTransactions } from '#/lib/server/dashboard.functions'

const { Title, Paragraph, Text } = Typography

interface RecentTransaction {
  id: string
  date: string
  description: string
  referenceNo: string | null
  totalDebit: number
  lines: {
    id: string
    accountId: string
    accountName: string
    accountCode: string
    debit: number
    credit: number
  }[]
}

interface DashboardLoaderData {
  stats: {
    totalRevenue: number
    totalExpenses: number
    netIncome: number
    cashBalance: number
  }
  recentTransactions: RecentTransaction[]
}

export const Route = createFileRoute('/_authed/dashboard')({
  component: DashboardPage,
  loader: async () => {
    const [stats, recentTransactions] = await Promise.all([
      getDashboardStats(),
      getRecentTransactions(),
    ])
    return { stats, recentTransactions }
  },
})

function DashboardPage() {
  const { user } = Route.useRouteContext()
  const { stats, recentTransactions } = Route.useLoaderData() as DashboardLoaderData
  const navigate = useNavigate()
  const { token } = theme.useToken()

  const firstName = user.name?.split(' ')[0] ?? 'User'

  const statCards = [
    {
      title: 'Total Pendapatan',
      value: stats.totalRevenue,
      prefix: 'Rp',
      icon: <TrendingUp size={20} style={{ color: token.colorSuccess }} />,
      valueStyle: { color: token.colorSuccess },
    },
    {
      title: 'Total Pengeluaran',
      value: stats.totalExpenses,
      prefix: 'Rp',
      icon: <TrendingDown size={20} style={{ color: token.colorError }} />,
      valueStyle: { color: token.colorError },
    },
    {
      title: 'Laba/Rugi Bersih',
      value: stats.netIncome,
      prefix: 'Rp',
      icon: <DollarSign size={20} style={{ color: token.colorPrimary }} />,
      valueStyle: {
        color: stats.netIncome >= 0 ? token.colorPrimary : token.colorError,
      },
    },
    {
      title: 'Saldo Kas',
      value: stats.cashBalance,
      prefix: 'Rp',
      icon: <Wallet size={20} style={{ color: token.colorWarning }} />,
      valueStyle: { color: token.colorWarning },
    },
  ]

  const recentColumns: TableColumnsType<RecentTransaction> = [
    {
      title: 'Tanggal',
      dataIndex: 'date',
      key: 'date',
      width: 120,
      render: (date: string) => formatDateShort(date),
    },
    {
      title: 'Deskripsi',
      dataIndex: 'description',
      key: 'description',
      ellipsis: true,
    },
    {
      title: 'Jumlah',
      dataIndex: 'totalDebit',
      key: 'totalDebit',
      width: 180,
      align: 'right' as const,
      render: (amount: number) => formatRupiah(amount),
    },
  ]

  return (
    <Flex vertical gap={24}>
      <div>
        <Title level={3} style={{ margin: 0 }}>
          Selamat Datang, {firstName}!
        </Title>
        <Paragraph type="secondary" style={{ margin: '4px 0 0' }}>
          Berikut ringkasan keuangan Anda hari ini.
        </Paragraph>
      </div>

      <Row gutter={[16, 16]}>
        {statCards.map((stat) => (
          <Col key={stat.title} xs={24} sm={12} lg={6}>
            <Card
              style={{ borderRadius: 12 }}
              styles={{
                body: { padding: '20px 24px' },
              }}
            >
              <Flex align="center" justify="space-between" style={{ marginBottom: 8 }}>
                <Text type="secondary" style={{ fontSize: 13 }}>
                  {stat.title}
                </Text>
                <div
                  style={{
                    width: 36,
                    height: 36,
                    borderRadius: 8,
                    background: `${stat.valueStyle.color}15`,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  {stat.icon}
                </div>
              </Flex>
              <Statistic
                value={stat.value}
                prefix={stat.prefix}
                valueStyle={{ fontSize: 22, fontWeight: 700, ...stat.valueStyle }}
              />
            </Card>
          </Col>
        ))}
      </Row>

      <Card
        title="Transaksi Terakhir"
        style={{ borderRadius: 12 }}
        styles={{
          header: { borderBottom: `1px solid ${token.colorBorderSecondary}` },
        }}
        extra={
          <Button
            type="link"
            size="small"
            onClick={() => navigate({ to: '/transactions' as string })}
          >
            Lihat Semua
          </Button>
        }
      >
        {recentTransactions.length === 0 ? (
          <Empty description="Belum ada transaksi" image={Empty.PRESENTED_IMAGE_SIMPLE} />
        ) : (
          <Table<RecentTransaction>
            dataSource={recentTransactions}
            columns={recentColumns}
            rowKey="id"
            pagination={false}
            size="small"
          />
        )}
      </Card>

      <Card
        title="Aksi Cepat"
        style={{ borderRadius: 12 }}
        styles={{
          header: { borderBottom: `1px solid ${token.colorBorderSecondary}` },
        }}
      >
        <Flex gap={12} wrap="wrap">
          <Button
            type="primary"
            icon={<Plus size={16} />}
            onClick={() => navigate({ to: '/transactions' as string })}
          >
            Tambah Transaksi
          </Button>
          <Button
            icon={<BarChart3 size={16} />}
            onClick={() => navigate({ to: '/reports/profit-loss' as string })}
          >
            Lihat Laporan
          </Button>
        </Flex>
      </Card>
    </Flex>
  )
}
