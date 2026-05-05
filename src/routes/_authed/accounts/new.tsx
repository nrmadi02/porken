import { createFileRoute, useNavigate } from '@tanstack/react-router'
import { App as AntdApp, Button, Card, Flex, Form, Typography } from 'antd'
import { ArrowLeft } from 'lucide-react'
import { AccountForm } from '#/components/accounting/account-form'
import type { AccountFormValues } from '#/components/accounting/account-form'
import { useCreateAccount } from '#/lib/mutations/accounts'

const { Title } = Typography

export const Route = createFileRoute('/_authed/accounts/new')({
  component: CreateAccountPage,
})

function CreateAccountPage() {
  const navigate = useNavigate()
  const { message } = AntdApp.useApp()
  const createMutation = useCreateAccount()
  const [form] = Form.useForm<AccountFormValues>()

  async function handleSubmit(values: AccountFormValues) {
    try {
      await createMutation.mutateAsync({
        data: {
          code: values.code,
          name: values.name,
          type: values.type,
          description: values.description,
        },
      })
      message.success('Akun berhasil ditambahkan')
      navigate({ to: '/accounts' as const, search: { page: 1, pageSize: 20 } })
    } catch (err: unknown) {
      const errorMessage = err instanceof Error ? err.message : 'Terjadi kesalahan'
      message.error(errorMessage)
    }
  }

  return (
    <main style={{ maxWidth: 600, margin: '2rem auto', padding: '0 1rem' }}>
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
                navigate({ to: '/accounts' as const, search: { page: 1, pageSize: 20 } })
              }
            />
            <Title level={4} style={{ margin: 0 }}>
              Tambah Akun Baru
            </Title>
          </Flex>

          <div
            style={{
              borderTop: '1px solid var(--line)',
              paddingTop: 16,
            }}
          >
            <AccountForm form={form} onSubmit={handleSubmit} loading={createMutation.isPending} />

            <Flex justify="flex-end" gap={8} style={{ marginTop: 8 }}>
              <Button
                onClick={() =>
                  navigate({ to: '/accounts' as const, search: { page: 1, pageSize: 20 } })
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
