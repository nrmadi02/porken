import { createFileRoute, useNavigate } from '@tanstack/react-router'
import { App as AntdApp, Button, Card, Flex, Form, Typography } from 'antd'
import { ArrowLeft } from 'lucide-react'
import { useState } from 'react'
import { ContactForm } from '#/components/accounting/contact-form'
import type { ContactFormValues } from '#/components/accounting/contact-form'
import { createContact } from '#/lib/server/contacts.functions'

const { Title } = Typography

export const Route = createFileRoute('/_authed/contacts/new')({
  component: CreateContactPage,
})

function CreateContactPage() {
  const navigate = useNavigate()
  const { message } = AntdApp.useApp()
  const [submitting, setSubmitting] = useState(false)
  const [form] = Form.useForm<ContactFormValues>()

  async function handleSubmit(values: ContactFormValues) {
    setSubmitting(true)
    try {
      await createContact({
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
      navigate({ to: '/contacts' as string })
    } catch (err: unknown) {
      const errorMessage = err instanceof Error ? err.message : 'Terjadi kesalahan'
      message.error(errorMessage)
    } finally {
      setSubmitting(false)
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
              onClick={() => navigate({ to: '/contacts' as string })}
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
            <ContactForm form={form} onSubmit={handleSubmit} loading={submitting} />

            <Flex justify="flex-end" gap={8} style={{ marginTop: 8 }}>
              <Button onClick={() => navigate({ to: '/contacts' as string })}>Batal</Button>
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
