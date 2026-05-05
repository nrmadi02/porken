import { createFileRoute, useNavigate } from '@tanstack/react-router'
import { App as AntdApp, Button, Card, Flex, Form, Typography } from 'antd'
import { ArrowLeft } from 'lucide-react'
import { ContactForm } from '#/components/accounting/contact-form'
import type { ContactFormValues } from '#/components/accounting/contact-form'
import { useCreateContact } from '#/lib/mutations/contacts'

const { Title } = Typography

export const Route = createFileRoute('/_authed/contacts/new')({
  component: CreateContactPage,
})

function CreateContactPage() {
  const navigate = useNavigate()
  const { message } = AntdApp.useApp()
  const createMutation = useCreateContact()
  const [form] = Form.useForm<ContactFormValues>()

  async function handleSubmit(values: ContactFormValues) {
    try {
      await createMutation.mutateAsync({
        data: {
          name: values.name,
          type: values.type,
          email: values.email,
          phone: values.phone,
          address: values.address,
          notes: values.notes,
        },
      })
      message.success('Kontak berhasil ditambahkan')
      navigate({ to: '/contacts' as const, search: { page: 1, pageSize: 20 } })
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
                navigate({ to: '/contacts' as const, search: { page: 1, pageSize: 20 } })
              }
            />
            <Title level={4} style={{ margin: 0 }}>
              Tambah Kontak Baru
            </Title>
          </Flex>

          <div
            style={{
              borderTop: '1px solid var(--line)',
              paddingTop: 16,
            }}
          >
            <ContactForm form={form} onSubmit={handleSubmit} loading={createMutation.isPending} />

            <Flex justify="flex-end" gap={8} style={{ marginTop: 8 }}>
              <Button
                onClick={() =>
                  navigate({ to: '/contacts' as const, search: { page: 1, pageSize: 20 } })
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
