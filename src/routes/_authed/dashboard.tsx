import { useNavigate } from '@tanstack/react-router'
import { createFileRoute } from '@tanstack/react-router'
import { Button, Col, Empty, Flex, Row, Table, Typography, theme } from 'antd'
import type { TableColumnsType } from 'antd'
import {
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  BarChart3,
  DollarSign,
  Plus,
  TrendingDown,
  TrendingUp,
  Wallet,
} from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { formatDateShort, formatRupiah } from '#/lib/format'
import { useDashboardStats, useRecentTransactions } from '#/lib/queries/dashboard'
import { queryKeys } from '#/lib/queries/query-keys'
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

export const Route = createFileRoute('/_authed/dashboard')({
  component: DashboardPage,
  loader: async ({ context }) => {
    const [stats, recentTransactions] = await Promise.all([
      getDashboardStats(),
      getRecentTransactions(),
    ])
    // Hydrate React Query cache dari SSR data
    context.queryClient.ensureQueryData({
      queryKey: queryKeys.dashboard.stats(),
      queryFn: () => Promise.resolve(stats),
    })
    context.queryClient.ensureQueryData({
      queryKey: queryKeys.dashboard.recentTransactions(),
      queryFn: () => Promise.resolve(recentTransactions),
    })
    return { stats, recentTransactions }
  },
})

/* ─── Animated Number Hook ─── */
function useCountUp(target: number, duration = 800) {
  const [display, setDisplay] = useState(0)
  const startRef = useRef<number | null>(null)
  const fromRef = useRef(0)

  useEffect(() => {
    fromRef.current = display
    startRef.current = null

    const step = (ts: number) => {
      if (startRef.current === null) startRef.current = ts
      const progress = Math.min((ts - startRef.current) / duration, 1)
      const eased = 1 - Math.pow(1 - progress, 3)
      setDisplay(fromRef.current + (target - fromRef.current) * eased)
      if (progress < 1) requestAnimationFrame(step)
    }

    requestAnimationFrame(step)
  }, [target, duration])

  return Math.round(display)
}

function AnimatedValue({ value, color }: { value: number; color: string }) {
  const animated = useCountUp(value)
  return (
    <span style={{ fontSize: 24, fontWeight: 700, color, lineHeight: 1.2 }}>
      {formatRupiah(animated)}
    </span>
  )
}

/* ─── Trend Badge Component ─── */
function TrendBadge({
  direction,
  value,
}: {
  direction: 'up' | 'down' | 'neutral'
  value: string
}) {
  if (direction === 'neutral') {
    return (
      <span
        className="trend-badge"
        style={{ background: 'rgba(148,163,184,0.12)', color: '#64748b' }}
      >
        {value}
      </span>
    )
  }

  return (
    <span className={`trend-badge trend-badge--${direction}`}>
      {direction === 'up' ? <ArrowUpRight size={12} /> : <ArrowDownRight size={12} />}
      {value}
    </span>
  )
}

function DashboardPage() {
  const { user } = Route.useRouteContext()
  const navigate = useNavigate()
  const { token } = theme.useToken()

  const { data: stats } = useDashboardStats()
  const { data: recentTransactions, isLoading: transactionsLoading } = useRecentTransactions()

  const firstName = user.name?.split(' ')[0] ?? 'User'

  const safeStats = stats ?? { totalRevenue: 0, totalExpenses: 0, netIncome: 0, cashBalance: 0 }
  const safeTransactions = recentTransactions ?? []

  const statCards = [
    {
      title: 'Total Pendapatan',
      value: safeStats.totalRevenue,
      icon: <TrendingUp size={22} style={{ color: '#10b981' }} />,
      iconClass: 'kpi-icon-wrap--emerald',
      valueColor: '#10b981',
      trend: { direction: 'up' as const, value: '12.5%' },
    },
    {
      title: 'Total Pengeluaran',
      value: safeStats.totalExpenses,
      icon: <TrendingDown size={22} style={{ color: '#ef4444' }} />,
      iconClass: 'kpi-icon-wrap--rose',
      valueColor: '#ef4444',
      trend: { direction: 'down' as const, value: '8.2%' },
    },
    {
      title: 'Laba/Rugi Bersih',
      value: safeStats.netIncome,
      icon: <DollarSign size={22} style={{ color: '#6366f1' }} />,
      iconClass: 'kpi-icon-wrap--indigo',
      valueColor: safeStats.netIncome >= 0 ? '#6366f1' : '#ef4444',
      trend: {
        direction: safeStats.netIncome >= 0 ? ('up' as const) : ('down' as const),
        value: '23.1%',
      },
    },
    {
      title: 'Saldo Kas',
      value: safeStats.cashBalance,
      icon: <Wallet size={22} style={{ color: '#f59e0b' }} />,
      iconClass: 'kpi-icon-wrap--amber',
      valueColor: '#f59e0b',
      trend: { direction: 'up' as const, value: '5.4%' },
    },
  ]

  const recentColumns: TableColumnsType<RecentTransaction> = [
    {
      title: 'Tanggal',
      dataIndex: 'date',
      key: 'date',
      width: 120,
      render: (date: string) => (
        <Text style={{ color: token.colorTextSecondary, fontSize: 13 }}>
          {formatDateShort(date)}
        </Text>
      ),
    },
    {
      title: 'Deskripsi',
      dataIndex: 'description',
      key: 'description',
      ellipsis: true,
      render: (desc: string) => (
        <Text style={{ fontWeight: 500, color: token.colorText }}>{desc}</Text>
      ),
    },
    {
      title: 'Jumlah',
      dataIndex: 'totalDebit',
      key: 'totalDebit',
      width: 180,
      align: 'right' as const,
      render: (amount: number) => (
        <Text strong style={{ color: token.colorText, fontSize: 14 }}>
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

              <AnimatedValue value={stat.value} color={stat.valueColor} />

              <div style={{ marginTop: 10 }}>
                <TrendBadge direction={stat.trend.direction} value={stat.trend.value} />
                <Text type="secondary" style={{ fontSize: 12, marginLeft: 8 }}>
                  dari bulan lalu
                </Text>
              </div>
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
            onClick={() => navigate({ to: '/transactions', search: { page: 1, pageSize: 20 } })}
          >
            Lihat Semua
          </Button>
        </div>
        <div style={{ padding: '8px 0' }}>
          {transactionsLoading ? (
            <div style={{ textAlign: 'center', padding: '40px 0' }}>
              <Text type="secondary">Memuat...</Text>
            </div>
          ) : safeTransactions.length === 0 ? (
            <Empty
              description="Belum ada transaksi"
              image={Empty.PRESENTED_IMAGE_SIMPLE}
              style={{ padding: '40px 0' }}
            />
          ) : (
            <Table<RecentTransaction>
              dataSource={safeTransactions}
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
