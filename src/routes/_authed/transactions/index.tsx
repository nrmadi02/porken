import { createFileRoute, useNavigate, useRouter } from '@tanstack/react-router'
import { App as AntdApp, Button, Card, DatePicker, Flex, Typography } from 'antd'
import dayjs from 'dayjs'
import { Plus } from 'lucide-react'
import { useState } from 'react'
import { TransactionTable } from '#/components/accounting/transaction-table'
import type { TransactionWithLines } from '#/components/accounting/transaction-table'
import { deleteTransaction, getTransactionsFiltered } from '#/lib/server/transactions.functions'

const { Title } = Typography
const { RangePicker } = DatePicker

function getCurrentMonthRange(): [dayjs.Dayjs, dayjs.Dayjs] {
  const start = dayjs().startOf('month')
  const end = dayjs().endOf('month')
  return [start, end]
}

export const Route = createFileRoute('/_authed/transactions/')({
  component: TransactionsListPage,
  loader: async () => {
    const [start, end] = getCurrentMonthRange()
    const transactions = await getTransactionsFiltered({
      data: {
        dateFrom: start.toISOString(),
        dateTo: end.toISOString(),
      },
    })
    return { transactions }
  },
})

function TransactionsListPage() {
  const router = useRouter()
  const navigate = useNavigate()
  const { message } = AntdApp.useApp()
  const { transactions: initialTransactions } = Route.useLoaderData()

  const [transactions, setTransactions] = useState(initialTransactions.data)
  const [dateRange, setDateRange] = useState<[dayjs.Dayjs, dayjs.Dayjs] | null>(
    getCurrentMonthRange(),
  )

  async function handleDateRangeChange(dates: [dayjs.Dayjs | null, dayjs.Dayjs | null] | null) {
    // biome-ignore lint/complexity/useOptionalChain: <explanation>
    if (dates && dates[0] && dates[1]) {
      const range: [dayjs.Dayjs, dayjs.Dayjs] = [dates[0], dates[1]]
      setDateRange(range)
      try {
        const result = await getTransactionsFiltered({
          data: {
            dateFrom: range[0].toISOString(),
            dateTo: range[1].toISOString(),
          },
        })
        setTransactions(result.data)
      } catch (err: unknown) {
        const errorMessage = err instanceof Error ? err.message : 'Gagal memuat transaksi'
        message.error(errorMessage)
      }
    } else {
      setDateRange(null)
      try {
        const result = await getTransactionsFiltered({
          data: {
            dateFrom: undefined,
            dateTo: undefined,
          },
        })
        setTransactions(result.data)
      } catch (err: unknown) {
        const errorMessage = err instanceof Error ? err.message : 'Gagal memuat transaksi'
        message.error(errorMessage)
      }
    }
  }

  async function handleDelete(transaction: TransactionWithLines) {
    try {
      await deleteTransaction({ data: { id: transaction.id } })
      message.success(`Transaksi "${transaction.description}" berhasil dihapus`)
      setTransactions((prev) => prev.filter((t) => t.id !== transaction.id))
      router.invalidate()
    } catch (err: unknown) {
      const errorMessage = err instanceof Error ? err.message : 'Gagal menghapus transaksi'
      message.error(errorMessage)
    }
  }

  return (
    <main style={{ margin: '0 auto' }}>
      <Card
        style={{
          borderRadius: 12,
          border: '1px solid var(--line)',
          boxShadow: '0 2px 8px rgba(0,0,0,0.04)',
        }}
      >
        <Flex vertical gap={16}>
          <Flex justify="space-between" align="center" wrap gap={12}>
            <Title level={4} style={{ margin: 0 }}>
              Daftar Transaksi
            </Title>
            <Button
              type="primary"
              icon={<Plus size={14} />}
              onClick={() => navigate({ to: '/transactions/new' as string })}
            >
              Tambah Transaksi
            </Button>
          </Flex>

          <RangePicker
            value={dateRange}
            onChange={handleDateRangeChange}
            format="DD/MM/YYYY"
            placeholder={['Tanggal awal', 'Tanggal akhir']}
            style={{ width: 300 }}
            allowClear
          />

          <TransactionTable transactions={transactions} onDelete={handleDelete} />
        </Flex>
      </Card>
    </main>
  )
}
