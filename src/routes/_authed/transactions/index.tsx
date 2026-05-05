import { createFileRoute } from '@tanstack/react-router'
import { App as AntdApp, Button, Card, DatePicker, Flex, Typography } from 'antd'
import dayjs from 'dayjs'
import { Plus } from 'lucide-react'
import type { Key } from 'react'
import { TransactionTable } from '#/components/accounting/transaction-table'
import type { TransactionWithLines } from '#/components/accounting/transaction-table'
import { useDeleteTransaction } from '#/lib/mutations/transactions'
import { queryKeys } from '#/lib/queries/query-keys'
import { useTransactionsFiltered } from '#/lib/queries/transactions'
import { DEFAULT_PAGE_SIZE } from '#/lib/search-params'
import {
  type TransactionsSearch,
  transactionsSearchSchema,
} from '#/lib/server/schemas/transactions.schemas'
import { getTransactionsFiltered } from '#/lib/server/transactions.functions'

const { Title } = Typography
const { RangePicker } = DatePicker

export const Route = createFileRoute('/_authed/transactions/')({
  validateSearch: transactionsSearchSchema,
  loaderDeps: ({ search }) => ({ search }),
  loader: async ({ context, deps: { search } }) => {
    const result = await getTransactionsFiltered({
      data: {
        dateFrom: search.dateFrom,
        dateTo: search.dateTo,
        page: search.page,
        pageSize: search.pageSize,
        sortField: search.sortField,
        sortOrder: search.sortOrder,
      },
    })
    context.queryClient.ensureQueryData({
      queryKey: queryKeys.transactions.filtered(search),
      queryFn: () => Promise.resolve(result),
    })
    return result
  },
  component: TransactionsListPage,
})

function TransactionsListPage() {
  const navigate = Route.useNavigate()
  const search = Route.useSearch()
  const { message } = AntdApp.useApp()

  const { page, pageSize, dateFrom, dateTo } = search

  const { data: result, isFetching } = useTransactionsFiltered(search)

  const deleteMutation = useDeleteTransaction()

  const transactions = result?.data ?? []
  const total = result?.total ?? 0

  const dateRange: [dayjs.Dayjs, dayjs.Dayjs] | null =
    dateFrom && dateTo ? [dayjs(dateFrom), dayjs(dateTo)] : null

  function handleDateRangeChange(dates: [dayjs.Dayjs | null, dayjs.Dayjs | null] | null) {
    if (dates?.[0] && dates?.[1]) {
      navigate({
        search: (prev: TransactionsSearch) => ({
          ...prev,
          dateFrom: dates[0]!.toISOString(),
          dateTo: dates[1]!.toISOString(),
          page: 1,
        }),
        replace: true,
      })
    } else {
      navigate({
        search: (prev: TransactionsSearch) => ({
          ...prev,
          dateFrom: undefined,
          dateTo: undefined,
          page: 1,
        }),
        replace: true,
      })
    }
  }

  function handleTableChange(
    pagination: { current?: number; pageSize?: number },
    sorter:
      | { field?: Key | readonly Key[]; order?: 'ascend' | 'descend' | null }
      | { field?: Key | readonly Key[]; order?: 'ascend' | 'descend' | null }[],
  ) {
    const updates: Partial<TransactionsSearch> = {
      page: pagination.current ?? 1,
      pageSize: pagination.pageSize ?? DEFAULT_PAGE_SIZE,
    }

    if (!Array.isArray(sorter)) {
      if (sorter.field && sorter.order) {
        updates.sortField = sorter.field as string
        updates.sortOrder = sorter.order === 'ascend' ? 'asc' : 'desc'
      } else {
        updates.sortField = undefined
        updates.sortOrder = undefined
      }
    }

    navigate({
      search: (prev: TransactionsSearch) => ({ ...prev, ...updates }),
      replace: true,
    })
  }

  async function handleDelete(transaction: TransactionWithLines) {
    try {
      await deleteMutation.mutateAsync({ data: { id: transaction.id } })
      message.success(`Transaksi "${transaction.description}" berhasil dihapus`)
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
              onClick={() => navigate({ to: '/transactions/new' })}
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

          <TransactionTable
            data={transactions}
            total={total}
            page={page}
            pageSize={pageSize}
            loading={isFetching}
            onChange={handleTableChange}
            onDelete={handleDelete}
          />
        </Flex>
      </Card>
    </main>
  )
}
