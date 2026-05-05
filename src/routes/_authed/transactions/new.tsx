import { createFileRoute, useNavigate } from '@tanstack/react-router'
import { App as AntdApp, Button, Card, Flex, Form, Typography } from 'antd'
import { ArrowLeft } from 'lucide-react'
import { TransactionForm } from '#/components/accounting/transaction-form'
import type { TransactionFormValues } from '#/components/accounting/transaction-form'
import { useCreateTransaction } from '#/lib/mutations/transactions'
import { useAccountsByType } from '#/lib/queries/accounts'
import { useCategories } from '#/lib/queries/categories'
import { useContacts } from '#/lib/queries/contacts'
import { queryKeys } from '#/lib/queries/query-keys'
import { getAccountsByType } from '#/lib/server/accounts.functions'
import { getCategories } from '#/lib/server/categories.functions'
import { getContacts } from '#/lib/server/contacts.functions'

const { Title } = Typography

export const Route = createFileRoute('/_authed/transactions/new')({
  component: CreateTransactionPage,
  loader: async ({ context }) => {
    const [cashAccounts, categories, contacts] = await Promise.all([
      getAccountsByType({ data: { type: 'ASSET' } }),
      getCategories(),
      getContacts({ data: { page: 1, pageSize: 100 } }),
    ])
    context.queryClient.ensureQueryData({
      queryKey: queryKeys.accounts.byType('ASSET'),
      queryFn: () => Promise.resolve(cashAccounts),
    })
    context.queryClient.ensureQueryData({
      queryKey: queryKeys.categories.list(),
      queryFn: () => Promise.resolve(categories),
    })
    context.queryClient.ensureQueryData({
      queryKey: queryKeys.contacts.list({ page: 1, pageSize: 100 }),
      queryFn: () => Promise.resolve(contacts),
    })
    return { cashAccounts, categories, contacts }
  },
})

function CreateTransactionPage() {
  const navigate = useNavigate()
  const { message } = AntdApp.useApp()
  const createMutation = useCreateTransaction()
  const [form] = Form.useForm<TransactionFormValues>()

  const { data: cashAccounts } = useAccountsByType()
  const { data: categories } = useCategories()
  const { data: contactsResult } = useContacts({ page: 1, pageSize: 100 })

  const safeAccounts = cashAccounts ?? []
  const safeCategories = categories ?? []
  const safeContacts = contactsResult?.data ?? []

  async function handleSubmit(values: TransactionFormValues) {
    try {
      await createMutation.mutateAsync({
        data: {
          date: values.date.toISOString(),
          type: values.type,
          amount: values.amount,
          targetAccountId: values.cashAccountId,
          categoryId: values.categoryId,
          contactId: values.contactId,
          description: values.description,
          referenceNo: values.referenceNo,
          notes: values.notes,
        },
      })
      message.success('Transaksi berhasil ditambahkan')
      navigate({ to: '/transactions' as const, search: { page: 1, pageSize: 20 } })
    } catch (err: unknown) {
      const errorMessage = err instanceof Error ? err.message : 'Terjadi kesalahan'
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
          <Flex align="center" gap={8}>
            <Button
              type="text"
              icon={<ArrowLeft size={16} />}
              onClick={() =>
                navigate({ to: '/transactions' as const, search: { page: 1, pageSize: 20 } })
              }
            />
            <Title level={4} style={{ margin: 0 }}>
              Tambah Transaksi Baru
            </Title>
          </Flex>

          <div
            style={{
              borderTop: '1px solid var(--line)',
              paddingTop: 16,
            }}
          >
            <TransactionForm
              form={form}
              accounts={safeAccounts}
              categories={safeCategories}
              contacts={safeContacts}
              onSubmit={handleSubmit}
              loading={createMutation.isPending}
            />

            <Flex justify="flex-end" gap={8} style={{ marginTop: 8 }}>
              <Button
                onClick={() =>
                  navigate({ to: '/transactions' as const, search: { page: 1, pageSize: 20 } })
                }
              >
                Batal
              </Button>
              <Button
                type="primary"
                loading={createMutation.isPending}
                onClick={() => form.submit()}
              >
                Simpan
              </Button>
            </Flex>
          </div>
        </Flex>
      </Card>
    </main>
  )
}
