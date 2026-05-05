import { createFileRoute } from '@tanstack/react-router'
import { Card, DatePicker, Flex, Statistic, Table, Typography, theme } from 'antd'
import type { ColumnsType } from 'antd/es/table'
import dayjs from 'dayjs'
import { AlertTriangle, CheckCircle2 } from 'lucide-react'
import { useState } from 'react'
import { ReportHeader } from '#/components/accounting/report-header'
import { formatRupiah } from '#/lib/format'
import { queryKeys } from '#/lib/queries/query-keys'
import { useBalanceSheet } from '#/lib/queries/reports'
import { getBalanceSheet } from '#/lib/server/reports.functions'

const { Text } = Typography

interface AccountRow {
  accountId: string
  code: string
  name: string
  amount: number
}

export const Route = createFileRoute('/_authed/reports/balance-sheet')({
  component: BalanceSheetPage,
  loader: async ({ context }) => {
    const now = dayjs()
    const result = await getBalanceSheet({
      data: { asOfDate: now.endOf('day').toISOString() },
    })
    context.queryClient.ensureQueryData({
      queryKey: queryKeys.reports.balanceSheet(now.endOf('day').toISOString()),
      queryFn: () => Promise.resolve(result),
    })
    return { result }
  },
})

function BalanceSheetPage() {
  const { token } = theme.useToken()

  const [asOfDate, setAsOfDate] = useState<dayjs.Dayjs>(dayjs())

  const { data: report, isLoading, error } = useBalanceSheet(asOfDate.endOf('day').toISOString())

  function handleDateChange(date: dayjs.Dayjs | null) {
    if (date) {
      setAsOfDate(date)
    }
  }

  const accountColumns: ColumnsType<AccountRow> = [
    {
      title: 'Kode',
      dataIndex: 'code',
      key: 'code',
      width: 100,
      render: (code: string) => code || '-',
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

  function sectionCard(title: string, data: AccountRow[], total: number, color: string) {
    return (
      <Card
        title={
          <Flex align="center" gap={8}>
            <div
              style={{
                width: 8,
                height: 8,
                borderRadius: '50%',
                background: color,
              }}
            />
            <span>{title}</span>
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
          dataSource={data}
          columns={accountColumns}
          rowKey="accountId"
          pagination={false}
          size="small"
          summary={() => (
            <Table.Summary.Row>
              <Table.Summary.Cell index={0} colSpan={2}>
                <Text strong>Total {title}</Text>
              </Table.Summary.Cell>
              <Table.Summary.Cell index={2} align="right">
                <Text strong style={{ color }}>
                  {formatRupiah(total)}
                </Text>
              </Table.Summary.Cell>
            </Table.Summary.Row>
          )}
        />
      </Card>
    )
  }

  return (
    <main>
      <Flex vertical gap={20}>
        <ReportHeader
          title="Laporan Neraca"
          description="Posisi keuangan berupa aset, kewajiban, dan modal pada tanggal tertentu."
        >
          <Flex align="center" gap={12}>
            <Text type="secondary">Per Tanggal:</Text>
            <DatePicker
              value={asOfDate}
              onChange={handleDateChange}
              format="DD/MM/YYYY"
              placeholder="Pilih tanggal"
              style={{ width: 180 }}
            />
          </Flex>
        </ReportHeader>

        {!report && !isLoading && (
          <Card
            style={{
              borderRadius: 12,
              textAlign: 'center',
              padding: 40,
            }}
          >
            <Text type="secondary">Pilih tanggal untuk menampilkan laporan neraca.</Text>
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
            {/* Date info */}
            <Card
              size="small"
              style={{
                borderRadius: 8,
                background: `${token.colorBgLayout}`,
              }}
            >
              <Text type="secondary">
                Per Tanggal: {dayjs(report.asOfDate).format('DD MMMM YYYY')}
              </Text>
            </Card>

            {/* Assets */}
            {sectionCard('Aset', report.assets, report.totalAssets, token.colorPrimary)}

            {/* Liabilities */}
            {sectionCard(
              'Kewajiban',
              report.liabilities,
              report.totalLiabilities,
              token.colorError,
            )}

            {/* Equity */}
            {sectionCard('Modal', report.equity, report.totalEquity, token.colorSuccess)}

            {/* Balance validation */}
            <Card style={{ borderRadius: 12 }}>
              <Flex vertical gap={16}>
                <Flex
                  justify="space-between"
                  align="center"
                  style={{
                    padding: '12px 16px',
                    background: `${token.colorBgLayout}`,
                    borderRadius: 8,
                  }}
                >
                  <Text strong>Total Aset</Text>
                  <Text strong>{formatRupiah(report.totalAssets)}</Text>
                </Flex>
                <Flex
                  justify="space-between"
                  align="center"
                  style={{
                    padding: '12px 16px',
                    background: `${token.colorBgLayout}`,
                    borderRadius: 8,
                  }}
                >
                  <Text strong>Total Kewajiban + Modal</Text>
                  <Text strong>{formatRupiah(report.totalLiabilities + report.totalEquity)}</Text>
                </Flex>

                <Flex
                  justify="center"
                  align="center"
                  gap={12}
                  style={{
                    padding: '16px',
                    borderRadius: 8,
                    background: report.isBalanced
                      ? `${token.colorSuccess}10`
                      : `${token.colorError}10`,
                    border: `2px solid ${
                      report.isBalanced ? `${token.colorSuccess}40` : `${token.colorError}40`
                    }`,
                  }}
                >
                  {report.isBalanced ? (
                    <>
                      <CheckCircle2 size={22} style={{ color: token.colorSuccess }} />
                      <Statistic
                        title={
                          <Text strong style={{ color: token.colorSuccess }}>
                            Neraca Seimbang
                          </Text>
                        }
                        value={report.totalAssets}
                        prefix="Rp"
                        valueStyle={{
                          color: token.colorSuccess,
                          fontWeight: 700,
                          fontSize: 18,
                        }}
                      />
                    </>
                  ) : (
                    <>
                      <AlertTriangle size={22} style={{ color: token.colorError }} />
                      <Statistic
                        title={
                          <Text strong style={{ color: token.colorError }}>
                            Neraca Tidak Seimbang
                          </Text>
                        }
                        value={Math.abs(
                          report.totalAssets - (report.totalLiabilities + report.totalEquity),
                        )}
                        prefix="Selisih: Rp"
                        valueStyle={{
                          color: token.colorError,
                          fontWeight: 700,
                          fontSize: 18,
                        }}
                      />
                    </>
                  )}
                </Flex>
              </Flex>
            </Card>
          </Flex>
        )}
      </Flex>
    </main>
  )
}
