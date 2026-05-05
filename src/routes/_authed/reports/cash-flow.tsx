import { createFileRoute } from '@tanstack/react-router'
import { Card, DatePicker, Flex, Statistic, Table, Tag, Typography, theme } from 'antd'
import type { ColumnsType } from 'antd/es/table'
import dayjs from 'dayjs'
import { ArrowDownRight, ArrowUpRight, Wallet } from 'lucide-react'
import { useState } from 'react'
import { ReportHeader } from '#/components/accounting/report-header'
import { formatRupiah } from '#/lib/format'
import { queryKeys } from '#/lib/queries/query-keys'
import { useCashFlow } from '#/lib/queries/reports'
import { getCashFlow } from '#/lib/server/reports.functions'

const { Text } = Typography
const { RangePicker } = DatePicker

interface CashFlowRow {
  category: string
  description: string
  amount: number
}

function getCurrentMonthRange(): [dayjs.Dayjs, dayjs.Dayjs] {
  return [dayjs().startOf('month'), dayjs().endOf('month')]
}

export const Route = createFileRoute('/_authed/reports/cash-flow')({
  component: CashFlowPage,
  loader: async ({ context }) => {
    const [start, end] = getCurrentMonthRange()
    const result = await getCashFlow({
      data: {
        dateFrom: start.startOf('day').toISOString(),
        dateTo: end.endOf('day').toISOString(),
      },
    })
    context.queryClient.ensureQueryData({
      queryKey: queryKeys.reports.cashFlow(
        start.startOf('day').toISOString(),
        end.endOf('day').toISOString(),
      ),
      queryFn: () => Promise.resolve(result),
    })
    return { result }
  },
})

function CashFlowPage() {
  const { token } = theme.useToken()

  const [dateRange, setDateRange] = useState<[dayjs.Dayjs, dayjs.Dayjs]>(getCurrentMonthRange())

  const {
    data: report,
    isLoading,
    error,
  } = useCashFlow(
    dateRange[0].startOf('day').toISOString(),
    dateRange[1].endOf('day').toISOString(),
  )

  function handleDateChange(dates: [dayjs.Dayjs | null, dayjs.Dayjs | null] | null) {
    // biome-ignore lint/complexity/useOptionalChain: <explanation>
    if (dates && dates[0] && dates[1]) {
      setDateRange([dates[0], dates[1]])
    }
  }

  const flowColumns: ColumnsType<CashFlowRow> = [
    {
      title: 'Kategori',
      dataIndex: 'category',
      key: 'category',
      width: 200,
      render: (cat: string) => {
        const color =
          cat.includes('Pendapatan') || cat.includes('Pendanaan')
            ? token.colorSuccess
            : cat.includes('Beban')
              ? token.colorError
              : token.colorPrimary
        return <Tag color={color}>{cat}</Tag>
      },
    },
    {
      title: 'Deskripsi',
      dataIndex: 'description',
      key: 'description',
    },
    {
      title: 'Jumlah',
      dataIndex: 'amount',
      key: 'amount',
      align: 'right',
      render: (val: number) => formatRupiah(val),
    },
  ]

  return (
    <main>
      <Flex vertical gap={20}>
        <ReportHeader
          title="Laporan Arus Kas"
          description="Ringkasan arus kas masuk dan keluar dari aktivitas operasi, investasi, dan pendanaan."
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
            <Text type="secondary">Pilih periode untuk menampilkan laporan arus kas.</Text>
          </Card>
        )}

        {isLoading && <Card loading style={{ borderRadius: 12, minHeight: 200 }} />}

        {error && !isLoading && (
          <Card style={{ borderRadius: 12, textAlign: 'center', padding: 40 }}>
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

            {/* Summary cards */}
            <Flex gap={16} wrap>
              <Card
                style={{ borderRadius: 12, flex: 1, minWidth: 200 }}
                styles={{ body: { padding: '16px 20px' } }}
              >
                <Flex align="center" gap={12}>
                  <div
                    style={{
                      width: 40,
                      height: 40,
                      borderRadius: 8,
                      background: `${token.colorSuccess}15`,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    <ArrowUpRight size={20} style={{ color: token.colorSuccess }} />
                  </div>
                  <Statistic
                    title="Total Kas Masuk"
                    value={report.totalInflow}
                    prefix="Rp"
                    valueStyle={{
                      color: token.colorSuccess,
                      fontWeight: 700,
                      fontSize: 18,
                    }}
                  />
                </Flex>
              </Card>

              <Card
                style={{ borderRadius: 12, flex: 1, minWidth: 200 }}
                styles={{ body: { padding: '16px 20px' } }}
              >
                <Flex align="center" gap={12}>
                  <div
                    style={{
                      width: 40,
                      height: 40,
                      borderRadius: 8,
                      background: `${token.colorError}15`,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    <ArrowDownRight size={20} style={{ color: token.colorError }} />
                  </div>
                  <Statistic
                    title="Total Kas Keluar"
                    value={report.totalOutflow}
                    prefix="Rp"
                    valueStyle={{
                      color: token.colorError,
                      fontWeight: 700,
                      fontSize: 18,
                    }}
                  />
                </Flex>
              </Card>

              <Card
                style={{ borderRadius: 12, flex: 1, minWidth: 200 }}
                styles={{ body: { padding: '16px 20px' } }}
              >
                <Flex align="center" gap={12}>
                  <div
                    style={{
                      width: 40,
                      height: 40,
                      borderRadius: 8,
                      background: `${token.colorPrimary}15`,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    <Wallet size={20} style={{ color: token.colorPrimary }} />
                  </div>
                  <Statistic
                    title="Arus Kas Bersih"
                    value={report.netOperatingCashFlow}
                    prefix="Rp"
                    valueStyle={{
                      color:
                        report.netOperatingCashFlow >= 0 ? token.colorSuccess : token.colorError,
                      fontWeight: 700,
                      fontSize: 18,
                    }}
                  />
                </Flex>
              </Card>
            </Flex>

            {/* Inflows table */}
            <Card
              title={
                <Flex align="center" gap={8}>
                  <ArrowUpRight size={18} style={{ color: token.colorSuccess }} />
                  <span>Arus Kas Masuk</span>
                </Flex>
              }
              style={{ borderRadius: 12 }}
              styles={{
                header: {
                  borderBottom: `1px solid ${token.colorBorderSecondary}`,
                },
              }}
            >
              {report.inflows.length > 0 ? (
                <Table
                  dataSource={report.inflows}
                  columns={flowColumns}
                  rowKey={(row) => `${row.category}-${row.description}`}
                  pagination={false}
                  size="small"
                  summary={() => (
                    <Table.Summary.Row>
                      <Table.Summary.Cell index={0} colSpan={2}>
                        <Text strong>Total Kas Masuk</Text>
                      </Table.Summary.Cell>
                      <Table.Summary.Cell index={2} align="right">
                        <Text strong style={{ color: token.colorSuccess }}>
                          {formatRupiah(report.totalInflow)}
                        </Text>
                      </Table.Summary.Cell>
                    </Table.Summary.Row>
                  )}
                />
              ) : (
                <Text type="secondary">Tidak ada arus kas masuk pada periode ini.</Text>
              )}
            </Card>

            {/* Outflows table */}
            <Card
              title={
                <Flex align="center" gap={8}>
                  <ArrowDownRight size={18} style={{ color: token.colorError }} />
                  <span>Arus Kas Keluar</span>
                </Flex>
              }
              style={{ borderRadius: 12 }}
              styles={{
                header: {
                  borderBottom: `1px solid ${token.colorBorderSecondary}`,
                },
              }}
            >
              {report.outflows.length > 0 ? (
                <Table
                  dataSource={report.outflows}
                  columns={flowColumns}
                  rowKey={(row) => `${row.category}-${row.description}`}
                  pagination={false}
                  size="small"
                  summary={() => (
                    <Table.Summary.Row>
                      <Table.Summary.Cell index={0} colSpan={2}>
                        <Text strong>Total Kas Keluar</Text>
                      </Table.Summary.Cell>
                      <Table.Summary.Cell index={2} align="right">
                        <Text strong style={{ color: token.colorError }}>
                          {formatRupiah(report.totalOutflow)}
                        </Text>
                      </Table.Summary.Cell>
                    </Table.Summary.Row>
                  )}
                />
              ) : (
                <Text type="secondary">Tidak ada arus kas keluar pada periode ini.</Text>
              )}
            </Card>
          </Flex>
        )}
      </Flex>
    </main>
  )
}
