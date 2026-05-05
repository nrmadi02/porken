import { createFileRoute } from '@tanstack/react-router'
import { Card, DatePicker, Flex, Statistic, Table, Typography, theme } from 'antd'
import type { ColumnsType } from 'antd/es/table'
import dayjs from 'dayjs'
import { TrendingDown, TrendingUp } from 'lucide-react'
import { useState } from 'react'
import { ReportHeader } from '#/components/accounting/report-header'
import { formatRupiah } from '#/lib/format'
import { queryKeys } from '#/lib/queries/query-keys'
import { useProfitLoss } from '#/lib/queries/reports'
import { getProfitLoss } from '#/lib/server/reports.functions'

const { Text } = Typography
const { RangePicker } = DatePicker

interface AccountRow {
  accountId: string
  code: string
  name: string
  amount: number
}

function getCurrentMonthRange(): [dayjs.Dayjs, dayjs.Dayjs] {
  return [dayjs().startOf('month'), dayjs().endOf('month')]
}

export const Route = createFileRoute('/_authed/reports/profit-loss')({
  component: ProfitLossPage,
  loader: async ({ context }) => {
    const [start, end] = getCurrentMonthRange()
    const result = await getProfitLoss({
      data: {
        dateFrom: start.startOf('day').toISOString(),
        dateTo: end.endOf('day').toISOString(),
      },
    })
    // Hydrate React Query cache dari SSR
    context.queryClient.ensureQueryData({
      queryKey: queryKeys.reports.profitLoss(
        start.startOf('day').toISOString(),
        end.endOf('day').toISOString(),
      ),
      queryFn: () => Promise.resolve(result),
    })
    return { result }
  },
})

function ProfitLossPage() {
  const { token } = theme.useToken()

  const [dateRange, setDateRange] = useState<[dayjs.Dayjs, dayjs.Dayjs]>(getCurrentMonthRange())

  const {
    data: report,
    isLoading,
    error,
  } = useProfitLoss(
    dateRange[0].startOf('day').toISOString(),
    dateRange[1].endOf('day').toISOString(),
  )

  function handleDateChange(dates: [dayjs.Dayjs | null, dayjs.Dayjs | null] | null) {
    // biome-ignore lint/complexity/useOptionalChain: <explanation>
    if (dates && dates[0] && dates[1]) {
      setDateRange([dates[0], dates[1]])
    }
  }

  const accountColumns: ColumnsType<AccountRow> = [
    {
      title: 'Kode',
      dataIndex: 'code',
      key: 'code',
      width: 100,
    },
    {
      title: 'Nama Akun',
      dataIndex: 'name',
      key: 'name',
    },
    {
      title: 'Jumlah',
      dataIndex: 'amount',
      key: 'amount',
      align: 'right',
      render: (val: number) => formatRupiah(val),
    },
  ]

  const summaryRow = (label: string, value: number, color: string) => (
    <Flex
      justify="space-between"
      align="center"
      style={{
        padding: '12px 16px',
        background: `${color}08`,
        borderRadius: 8,
        border: `1px solid ${color}20`,
      }}
    >
      <Text strong style={{ fontSize: 14, color }}>
        {label}
      </Text>
      <Text strong style={{ fontSize: 16, color }}>
        {formatRupiah(value)}
      </Text>
    </Flex>
  )

  return (
    <main>
      <Flex vertical gap={20}>
        <ReportHeader
          title="Laporan Laba/Rugi"
          description="Ringkasan pendapatan dan beban untuk menghitung laba atau rugi bersih."
        >
          <RangePicker
            value={dateRange}
            onChange={handleDateChange}
            format="DD/MM/YYYY"
            placeholder={['Tanggal awal', 'Tanggal akhir']}
            style={{ width: 300 }}
          />
        </ReportHeader>

        {!report && !isLoading && (
          <Card
            style={{
              borderRadius: 12,
              textAlign: 'center',
              padding: 40,
            }}
          >
            <Text type="secondary">Pilih periode untuk menampilkan laporan laba/rugi.</Text>
          </Card>
        )}

        {isLoading && <Card loading style={{ borderRadius: 12, minHeight: 200 }} />}

        {error && !isLoading && (
          <Card
            style={{
              borderRadius: 12,
              textAlign: 'center',
              padding: 40,
            }}
          >
            <Text type="danger">Gagal memuat laporan: {error.message}</Text>
          </Card>
        )}

        {report && !isLoading && (
          <Flex vertical gap={16}>
            {/* Period info */}
            <Card
              size="small"
              style={{
                borderRadius: 8,
                background: `${token.colorBgLayout}`,
              }}
            >
              <Text type="secondary">
                Periode: {dayjs(report.period.from).format('DD MMMM YYYY')} -{' '}
                {dayjs(report.period.to).format('DD MMMM YYYY')}
              </Text>
            </Card>

            {/* Revenue section */}
            <Card
              title={
                <Flex align="center" gap={8}>
                  <TrendingUp size={18} style={{ color: token.colorSuccess }} />
                  <span>Pendapatan</span>
                </Flex>
              }
              style={{ borderRadius: 12 }}
              styles={{
                header: {
                  borderBottom: `1px solid ${token.colorBorderSecondary}`,
                },
              }}
            >
              <Table
                dataSource={report.revenue}
                columns={accountColumns}
                rowKey="accountId"
                pagination={false}
                size="small"
                summary={() => (
                  <Table.Summary.Row>
                    <Table.Summary.Cell index={0} colSpan={2}>
                      <Text strong>Total Pendapatan</Text>
                    </Table.Summary.Cell>
                    <Table.Summary.Cell index={2} align="right">
                      <Text strong style={{ color: token.colorSuccess }}>
                        {formatRupiah(report.totalRevenue)}
                      </Text>
                    </Table.Summary.Cell>
                  </Table.Summary.Row>
                )}
              />
            </Card>

            {/* Expenses section */}
            <Card
              title={
                <Flex align="center" gap={8}>
                  <TrendingDown size={18} style={{ color: token.colorError }} />
                  <span>Beban</span>
                </Flex>
              }
              style={{ borderRadius: 12 }}
              styles={{
                header: {
                  borderBottom: `1px solid ${token.colorBorderSecondary}`,
                },
              }}
            >
              <Table
                dataSource={report.expenses}
                columns={accountColumns}
                rowKey="accountId"
                pagination={false}
                size="small"
                summary={() => (
                  <Table.Summary.Row>
                    <Table.Summary.Cell index={0} colSpan={2}>
                      <Text strong>Total Beban</Text>
                    </Table.Summary.Cell>
                    <Table.Summary.Cell index={2} align="right">
                      <Text strong style={{ color: token.colorError }}>
                        {formatRupiah(report.totalExpenses)}
                      </Text>
                    </Table.Summary.Cell>
                  </Table.Summary.Row>
                )}
              />
            </Card>

            {/* Net Income Summary */}
            <Card style={{ borderRadius: 12 }}>
              <Flex vertical gap={12}>
                {summaryRow('Total Pendapatan', report.totalRevenue, token.colorSuccess)}
                {summaryRow('Total Beban', report.totalExpenses, token.colorError)}
                <Flex
                  justify="space-between"
                  align="center"
                  style={{
                    padding: '16px',
                    background: `${token.colorPrimary}10`,
                    borderRadius: 8,
                    border: `2px solid ${token.colorPrimary}40`,
                  }}
                >
                  <Statistic
                    title={
                      <Text strong style={{ color: token.colorPrimary }}>
                        {report.netIncome >= 0 ? 'Laba Bersih' : 'Rugi Bersih'}
                      </Text>
                    }
                    value={Math.abs(report.netIncome)}
                    prefix={report.netIncome >= 0 ? 'Rp' : '(Rp'}
                    suffix={report.netIncome < 0 ? ')' : ''}
                    valueStyle={{
                      color: report.netIncome >= 0 ? token.colorSuccess : token.colorError,
                      fontWeight: 700,
                      fontSize: 20,
                    }}
                  />
                </Flex>
              </Flex>
            </Card>
          </Flex>
        )}
      </Flex>
    </main>
  )
}
