import { createFileRoute, useNavigate } from '@tanstack/react-router'
import { App as AntdApp, Button, Card, Flex, Form, Typography } from 'antd'
import { ArrowLeft } from 'lucide-react'
import { useState } from 'react'
import { TransactionForm } from '#/components/accounting/transaction-form'
import type { TransactionFormValues } from '#/components/accounting/transaction-form'
import { getAccountsByType } from '#/lib/server/accounts.functions'
import { getCategories } from '#/lib/server/categories.functions'
import { getContacts } from '#/lib/server/contacts.functions'
import { createSimpleTransaction } from '#/lib/server/transactions.functions'

const { Title } = Typography

export const Route = createFileRoute('/_authed/transactions/new')({
  component: CreateTransactionPage,
  loader: async () => {
    const [cashAccounts, categories, contacts] = await Promise.all([
      getAccountsByType({ data: { type: 'ASSET' } }),
      getCategories(),
      getContacts(),
    ])
    return { cashAccounts, categories, contacts }
  },
})

function CreateTransactionPage() {
  const navigate = useNavigate()
  const { message } = AntdApp.useApp()
  const { cashAccounts, categories, contacts } = Route.useLoaderData()
  const [submitting, setSubmitting] = useState(false)
  const [form] = Form.useForm<TransactionFormValues>()

  async function handleSubmit(values: TransactionFormValues) {
    setSubmitting(true)
    try {
      await createSimpleTransaction({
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
      navigate({ to: '/transactions' as string })
    } catch (err: unknown) {
      const errorMessage = err instanceof Error ? err.message : 'Terjadi kesalahan'
      message.error(errorMessage)
    } finally {
      setSubmitting(false)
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
              onClick={() => navigate({ to: '/transactions' as string })}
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
              accounts={cashAccounts}
              categories={categories}
              contacts={contacts}
              onSubmit={handleSubmit}
              loading={submitting}
            />

            <Flex justify="flex-end" gap={8} style={{ marginTop: 8 }}>
              <Button onClick={() => navigate({ to: '/transactions' as string })}>Batal</Button>
              <Button type="primary" loading={submitting} onClick={() => form.submit()}>
                Simpan
              </Button>
            </Flex>
          </div>
        </Flex>
      </Card>
    </main>
  )
}
