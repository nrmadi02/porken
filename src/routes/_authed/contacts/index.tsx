import { createFileRoute } from '@tanstack/react-router'
import { App as AntdApp, Button, Card, Flex, Form, Modal, Select, Typography } from 'antd'
import { Plus } from 'lucide-react'
import type { Key } from 'react'
import { useState } from 'react'
import { ContactForm } from '#/components/accounting/contact-form'
import type { ContactFormValues } from '#/components/accounting/contact-form'
import { ContactTable } from '#/components/accounting/contact-table'
import type { ContactRow } from '#/components/accounting/contact-table'
import type { ContactType } from '#/generated/prisma/enums'
import { useCreateContact, useDeleteContact, useUpdateContact } from '#/lib/mutations/contacts'
import { useContacts } from '#/lib/queries/contacts'
import { queryKeys } from '#/lib/queries/query-keys'
import { DEFAULT_PAGE_SIZE } from '#/lib/search-params'
import { getContacts } from '#/lib/server/contacts.functions'
import { type ContactsSearch, contactsSearchSchema } from '#/lib/server/schemas/contacts.schemas'

const { Title } = Typography

const TYPE_FILTER_OPTIONS: { value: ContactType; label: string }[] = [
  { value: 'CUSTOMER' as ContactType, label: 'Pelanggan' },
  { value: 'SUPPLIER' as ContactType, label: 'Pemasok' },
  { value: 'BOTH' as ContactType, label: 'Keduanya' },
]

export const Route = createFileRoute('/_authed/contacts/')({
  validateSearch: contactsSearchSchema,
  loaderDeps: ({ search }) => ({ search }),
  loader: async ({ context, deps: { search } }) => {
    const result = await getContacts({ data: search })
    context.queryClient.ensureQueryData({
      queryKey: queryKeys.contacts.list(search),
      queryFn: () => Promise.resolve(result),
    })
    return result
  },
  component: ContactsListPage,
})

function ContactsListPage() {
  const navigate = Route.useNavigate()
  const search = Route.useSearch()
  const { message } = AntdApp.useApp()

  const { page, pageSize, type } = search

  const { data: result, isFetching } = useContacts(search)

  const createMutation = useCreateContact()
  const updateMutation = useUpdateContact()
  const deleteMutation = useDeleteContact()

  const contacts = result?.data ?? []
  const total = result?.total ?? 0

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

  const [form] = Form.useForm<ContactFormValues>()

  function handleTypeFilterChange(value: ContactType | undefined) {
    navigate({
      search: (prev: ContactsSearch) => ({
        ...prev,
        type: value,
        page: 1,
      }),
      replace: true,
    })
  }

  function handleTableChange(
    pagination: { current?: number; pageSize?: number },
    sorter:
      | { field?: Key | readonly Key[]; order?: 'ascend' | 'descend' | null }
      | { field?: Key | readonly Key[]; order?: 'ascend' | 'descend' | null }[],
  ) {
    const updates: Partial<ContactsSearch> = {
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
      search: (prev: ContactsSearch) => ({ ...prev, ...updates }),
      replace: true,
    })
  }

  function handleOpenCreate() {
    setEditingContact(undefined)
    form.resetFields()
    setModalOpen(true)
  }

  function handleOpenEdit(contact: ContactRow) {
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
    try {
      if (editingContact) {
        await updateMutation.mutateAsync({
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
      }
      setModalOpen(false)
      setEditingContact(undefined)
    } catch (err: unknown) {
      const errorMessage = err instanceof Error ? err.message : 'Terjadi kesalahan'
      message.error(errorMessage)
    }
  }

  async function handleDelete(contact: ContactRow) {
    try {
      await deleteMutation.mutateAsync({ data: { id: contact.id } })
      message.success(`Kontak "${contact.name}" berhasil dihapus`)
    } catch (err: unknown) {
      const errorMessage = err instanceof Error ? err.message : 'Gagal menghapus kontak'
      message.error(errorMessage)
    }
  }

  const isSubmitting = createMutation.isPending || updateMutation.isPending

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
            value={type}
            onChange={handleTypeFilterChange}
          />

          <ContactTable
            data={contacts}
            total={total}
            page={page}
            pageSize={pageSize}
            loading={isFetching}
            onChange={handleTableChange}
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
          <Button key="submit" type="primary" loading={isSubmitting} onClick={() => form.submit()}>
            {editingContact ? 'Simpan Perubahan' : 'Tambah'}
          </Button>,
        ]}
      >
        <ContactForm
          form={form}
          key={editingContact?.id ?? 'create'}
          onSubmit={handleSubmit}
          loading={isSubmitting}
        />
      </Modal>
    </main>
  )
}
