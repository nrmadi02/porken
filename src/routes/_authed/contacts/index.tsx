import { createFileRoute, useRouter } from '@tanstack/react-router'
import { App as AntdApp, Button, Card, Flex, Form, Modal, Select, Typography } from 'antd'
import { Plus } from 'lucide-react'
import { useState } from 'react'
import { ContactForm } from '#/components/accounting/contact-form'
import type { ContactFormValues } from '#/components/accounting/contact-form'
import { ContactTable } from '#/components/accounting/contact-table'
import type { ContactType } from '#/generated/prisma/enums'
import {
  createContact,
  deleteContact,
  getContacts,
  updateContact,
} from '#/lib/server/contacts.functions'

const { Title } = Typography

const TYPE_FILTER_OPTIONS: { value: ContactType; label: string }[] = [
  { value: 'CUSTOMER' as ContactType, label: 'Pelanggan' },
  { value: 'SUPPLIER' as ContactType, label: 'Pemasok' },
  { value: 'BOTH' as ContactType, label: 'Keduanya' },
]

export const Route = createFileRoute('/_authed/contacts/')({
  component: ContactsListPage,
  loader: async () => {
    const contacts = await getContacts()
    return { contacts }
  },
})

function ContactsListPage() {
  const router = useRouter()
  const { message } = AntdApp.useApp()
  const { contacts } = Route.useLoaderData()

  const [typeFilter, setTypeFilter] = useState<ContactType | undefined>(undefined)
  const [modalOpen, setModalOpen] = useState(false)
  const [editingContact, setEditingContact] = useState<
    | {
        id: string
        name: string
        type: ContactType
        email: string | null
        phone: string | null
        address: string | null
        notes: string | null
      }
    | undefined
  >(undefined)
  const [submitting, setSubmitting] = useState(false)

  const [form] = Form.useForm<ContactFormValues>()

  const filteredContacts = typeFilter ? contacts.filter((c) => c.type === typeFilter) : contacts

  function handleOpenCreate() {
    setEditingContact(undefined)
    form.resetFields()
    setModalOpen(true)
  }

  function handleOpenEdit(contact: (typeof contacts)[number]) {
    setEditingContact({
      id: contact.id,
      name: contact.name,
      type: contact.type,
      email: contact.email,
      phone: contact.phone,
      address: contact.address,
      notes: contact.notes,
    })
    form.setFieldsValue({
      name: contact.name,
      type: contact.type,
      email: contact.email ?? undefined,
      phone: contact.phone ?? undefined,
      address: contact.address ?? undefined,
      notes: contact.notes ?? undefined,
    })
    setModalOpen(true)
  }

  async function handleSubmit(values: ContactFormValues) {
    setSubmitting(true)
    try {
      if (editingContact) {
        await updateContact({
          data: {
            id: editingContact.id,
            name: values.name,
            type: values.type,
            email: values.email,
            phone: values.phone,
            address: values.address,
            notes: values.notes,
          },
        })
        message.success('Kontak berhasil diperbarui')
      } else {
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
      }
      setModalOpen(false)
      setEditingContact(undefined)
      router.invalidate()
    } catch (err: unknown) {
      const errorMessage = err instanceof Error ? err.message : 'Terjadi kesalahan'
      message.error(errorMessage)
    } finally {
      setSubmitting(false)
    }
  }

  async function handleDelete(contact: (typeof contacts)[number]) {
    try {
      await deleteContact({ data: { id: contact.id } })
      message.success(`Kontak "${contact.name}" berhasil dihapus`)
      router.invalidate()
    } catch (err: unknown) {
      const errorMessage = err instanceof Error ? err.message : 'Gagal menghapus kontak'
      message.error(errorMessage)
    }
  }

  function handleModalClose() {
    setModalOpen(false)
    setEditingContact(undefined)
    form.resetFields()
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
              Daftar Kontak
            </Title>
            <Button type="primary" icon={<Plus size={14} />} onClick={handleOpenCreate}>
              Tambah Kontak
            </Button>
          </Flex>

          <Select
            allowClear
            placeholder="Filter berdasarkan tipe"
            style={{ width: 240 }}
            options={TYPE_FILTER_OPTIONS}
            value={typeFilter}
            onChange={setTypeFilter}
          />

          <ContactTable
            contacts={filteredContacts}
            onEdit={handleOpenEdit}
            onDelete={handleDelete}
          />
        </Flex>
      </Card>

      <Modal
        title={editingContact ? 'Edit Kontak' : 'Tambah Kontak Baru'}
        open={modalOpen}
        onCancel={handleModalClose}
        destroyOnClose
        footer={[
          <Button key="cancel" onClick={handleModalClose}>
            Batal
          </Button>,
          <Button key="submit" type="primary" loading={submitting} onClick={() => form.submit()}>
            {editingContact ? 'Simpan Perubahan' : 'Tambah'}
          </Button>,
        ]}
      >
        <ContactForm
          form={form}
          key={editingContact?.id ?? 'create'}
          initialValues={
            editingContact
              ? {
                  name: editingContact.name,
                  type: editingContact.type,
                  email: editingContact.email ?? undefined,
                  phone: editingContact.phone ?? undefined,
                  address: editingContact.address ?? undefined,
                  notes: editingContact.notes ?? undefined,
                }
              : undefined
          }
          onSubmit={handleSubmit}
          loading={submitting}
        />
      </Modal>
    </main>
  )
}
