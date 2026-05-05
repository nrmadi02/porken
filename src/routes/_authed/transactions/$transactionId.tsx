import { createFileRoute, useNavigate } from '@tanstack/react-router'
import { Button, Card, Descriptions, Flex, Table, Typography } from 'antd'
import type { TableColumnsType } from 'antd'
import { ArrowLeft } from 'lucide-react'
import { formatDate, formatRupiah } from '#/lib/format'
import { queryKeys } from '#/lib/queries/query-keys'
import { useTransactionById } from '#/lib/queries/transactions'
import { getTransactionById } from '#/lib/server/transactions.functions'

const { Title } = Typography

interface TransactionDetail {
  id: string
  date: string
  description: string
  referenceNo: string | null
  notes: string | null
  contactId: string | null
  contact: { id: string; name: string } | null
  lines: {
    id: string
    accountId: string
    debit: number
    credit: number
    description: string | null
    account: { id: string; code: string; name: string; type: string }
  }[]
}

export const Route = createFileRoute('/_authed/transactions/$transactionId')({
  component: TransactionDetailPage,
  loader: async ({ params, context }) => {
    const transaction = await getTransactionById({
      data: { id: params.transactionId },
    })
    context.queryClient.ensureQueryData({
      queryKey: queryKeys.transactions.detail(params.transactionId),
      queryFn: () => Promise.resolve(transaction),
    })
    return { transaction: transaction as unknown as TransactionDetail }
  },
})

function TransactionDetailPage() {
  const navigate = useNavigate()
  const params = Route.useParams()
  const { data: transaction, isLoading } = useTransactionById(params.transactionId)

  const tx = transaction as unknown as TransactionDetail | undefined

  if (isLoading || !tx) {
    return (
      <main style={{ maxWidth: 900, margin: '2rem auto', padding: '0 1rem' }}>
        <Card loading style={{ borderRadius: 12, minHeight: 400 }} />
      </main>
    )
  }

  const totalDebit = tx.lines.reduce((sum, line) => sum + line.debit, 0)
  const totalCredit = tx.lines.reduce((sum, line) => sum + line.credit, 0)

  const columns: TableColumnsType<TransactionDetail['lines'][number]> = [
    {
      title: 'Akun',
      key: 'account',
      render: (_, record) => `${record.account.code} - ${record.account.name}`,
    },
    {
      title: 'Debit',
      key: 'debit',
      width: 180,
      align: 'right',
      render: (_, record) => {
        const debit = record.debit
        return debit > 0 ? formatRupiah(debit) : '-'
      },
    },
    {
      title: 'Kredit',
      key: 'credit',
      width: 180,
      align: 'right',
      render: (_, record) => {
        const credit = record.credit
        return credit > 0 ? formatRupiah(credit) : '-'
      },
    },
  ]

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
          <Flex align="center" gap={8}>
            <Button
              type="text"
              icon={<ArrowLeft size={16} />}
              onClick={() => navigate({ to: '/transactions', search: { page: 1, pageSize: 20 } })}
            />
            <Title level={4} style={{ margin: 0 }}>
              Detail Transaksi
            </Title>
          </Flex>

          <Descriptions
            bordered
            column={1}
            size="small"
            style={{ borderTop: '1px solid var(--line)', paddingTop: '1.5rem' }}
          >
            <Descriptions.Item label="Tanggal">{formatDate(tx.date)}</Descriptions.Item>
            <Descriptions.Item label="Deskripsi">{tx.description}</Descriptions.Item>
            {tx.referenceNo && (
              <Descriptions.Item label="No. Referensi">{tx.referenceNo}</Descriptions.Item>
            )}
            {tx.contact && <Descriptions.Item label="Kontak">{tx.contact.name}</Descriptions.Item>}
            {tx.notes && <Descriptions.Item label="Catatan">{tx.notes}</Descriptions.Item>}
          </Descriptions>

          <Title level={5} style={{ marginTop: 8 }}>
            Jurnal
          </Title>

          <Table<TransactionDetail['lines'][number]>
            dataSource={tx.lines}
            columns={columns}
            rowKey="id"
            pagination={false}
            scroll={{ x: 540 }}
            summary={() => (
              <Table.Summary fixed>
                <Table.Summary.Row>
                  <Table.Summary.Cell index={0}>
                    <strong>Total</strong>
                  </Table.Summary.Cell>
                  <Table.Summary.Cell index={1} align="right">
                    <strong>{formatRupiah(totalDebit)}</strong>
                  </Table.Summary.Cell>
                  <Table.Summary.Cell index={2} align="right">
                    <strong>{formatRupiah(totalCredit)}</strong>
                  </Table.Summary.Cell>
                </Table.Summary.Row>
              </Table.Summary>
            )}
          />
        </Flex>
      </Card>
    </main>
  )
}
