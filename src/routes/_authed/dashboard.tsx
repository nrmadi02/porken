import { useNavigate } from '@tanstack/react-router'
import { createFileRoute } from '@tanstack/react-router'
import { Button, Col, Empty, Flex, Row, Statistic, Table, Typography, theme } from 'antd'
import type { TableColumnsType } from 'antd'
import { ArrowRight, BarChart3, DollarSign, Plus, TrendingDown, TrendingUp, Wallet } from 'lucide-react'
import { formatDateShort, formatRupiah } from '#/lib/format'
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
      icon: <TrendingUp size={22} style={{ color: '#10b981' }} />,
      iconClass: 'kpi-icon-wrap--emerald',
      valueColor: '#10b981',
    },
    {
      title: 'Total Pengeluaran',
      value: stats.totalExpenses,
      prefix: 'Rp',
      icon: <TrendingDown size={22} style={{ color: '#ef4444' }} />,
      iconClass: 'kpi-icon-wrap--rose',
      valueColor: '#ef4444',
    },
    {
      title: 'Laba/Rugi Bersih',
      value: stats.netIncome,
      prefix: 'Rp',
      icon: <DollarSign size={22} style={{ color: '#6366f1' }} />,
      iconClass: 'kpi-icon-wrap--indigo',
      valueColor: stats.netIncome >= 0 ? '#6366f1' : '#ef4444',
    },
    {
      title: 'Saldo Kas',
      value: stats.cashBalance,
      prefix: 'Rp',
      icon: <Wallet size={22} style={{ color: '#f59e0b' }} />,
      iconClass: 'kpi-icon-wrap--amber',
      valueColor: '#f59e0b',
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
      render: (amount: number) => (
        <Text strong style={{ color: token.colorText }}>
          {formatRupiah(amount)}
        </Text>
      ),
    },
  ]

  return (
    <Flex vertical gap={28}>
      {/* Welcome */}
      <div>
        <Title level={3} style={{ margin: 0, fontWeight: 700 }}>
          Selamat Datang,{' '}
          <span
            style={{
              background: 'linear-gradient(135deg, #6366f1, #818cf8)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
            }}
          >
            {firstName}
          </span>
          !
        </Title>
        <Paragraph type="secondary" style={{ margin: '6px 0 0', fontSize: 15 }}>
          Berikut ringkasan keuangan Anda hari ini.
        </Paragraph>
      </div>

      {/* KPI Cards */}
      <Row gutter={[16, 16]}>
        {statCards.map((stat) => (
          <Col key={stat.title} xs={24} sm={12} lg={6}>
            <div className="dashboard-card" style={{ padding: '20px 22px' }}>
              <Flex align="center" justify="space-between" style={{ marginBottom: 14 }}>
                <Text type="secondary" style={{ fontSize: 13, fontWeight: 500 }}>
                  {stat.title}
                </Text>
                <div className={`kpi-icon-wrap ${stat.iconClass}`}>{stat.icon}</div>
              </Flex>
              <Statistic
                value={stat.value}
                prefix={stat.prefix}
                formatter={(val) => (
                  <span style={{ fontSize: 24, fontWeight: 700, color: stat.valueColor }}>
                    {typeof val === 'number' ? formatRupiah(val) : val}
                  </span>
                )}
                valueStyle={{ margin: 0, lineHeight: 1.2 }}
              />
            </div>
          </Col>
        ))}
      </Row>

      {/* Recent Transactions */}
      <div className="dashboard-card">
        <div
          style={{
            padding: '16px 22px',
            borderBottom: `1px solid ${token.colorBorderSecondary}`,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          <Text strong style={{ fontSize: 15 }}>
            Transaksi Terakhir
          </Text>
          <Button
            type="link"
            size="small"
            icon={<ArrowRight size={14} />}
            iconPosition="end"
            onClick={() => navigate({ to: '/transactions' })}
          >
            Lihat Semua
          </Button>
        </div>
        <div style={{ padding: '8px 0' }}>
          {recentTransactions.length === 0 ? (
            <Empty
              description="Belum ada transaksi"
              image={Empty.PRESENTED_IMAGE_SIMPLE}
              style={{ padding: '40px 0' }}
            />
          ) : (
            <Table<RecentTransaction>
              dataSource={recentTransactions}
              columns={recentColumns}
              rowKey="id"
              pagination={false}
              size="small"
              style={{ padding: '0 22px' }}
            />
          )}
        </div>
      </div>

      {/* Quick Actions */}
      <div className="dashboard-card" style={{ padding: '16px 22px' }}>
        <Text strong style={{ fontSize: 15, display: 'block', marginBottom: 14 }}>
          Aksi Cepat
        </Text>
        <Flex gap={12} wrap="wrap">
          <Button
            type="primary"
            icon={<Plus size={16} />}
            size="large"
            style={{
              borderRadius: 10,
              background: 'linear-gradient(135deg, #6366f1, #818cf8)',
              border: 'none',
              boxShadow: '0 4px 14px rgba(99,102,241,0.25)',
            }}
            onClick={() => navigate({ to: '/transactions/new' })}
          >
            Tambah Transaksi
          </Button>
          <Button
            icon={<BarChart3 size={16} />}
            size="large"
            style={{ borderRadius: 10 }}
            onClick={() => navigate({ to: '/reports/profit-loss' })}
          >
            Lihat Laporan
          </Button>
        </Flex>
      </div>
    </Flex>
  )
}
