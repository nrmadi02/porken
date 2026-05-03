import { createFileRoute, useRouter } from '@tanstack/react-router'
import { App as AntdApp, Button, Card, Flex, Form, Modal, Select, Typography } from 'antd'
import { Plus } from 'lucide-react'
import { useState } from 'react'
import { AccountForm } from '#/components/accounting/account-form'
import type { AccountFormValues } from '#/components/accounting/account-form'
import { AccountTable } from '#/components/accounting/account-table'
import type { AccountType } from '#/generated/prisma/enums'
import {
  createAccount,
  deleteAccount,
  getAccounts,
  updateAccount,
} from '#/lib/server/accounts.functions'

const { Title } = Typography

const TYPE_FILTER_OPTIONS: { value: AccountType; label: string }[] = [
  { value: 'ASSET' as AccountType, label: 'Aset' },
  { value: 'LIABILITY' as AccountType, label: 'Kewajiban' },
  { value: 'EQUITY' as AccountType, label: 'Ekuitas' },
  { value: 'REVENUE' as AccountType, label: 'Pendapatan' },
  { value: 'EXPENSE' as AccountType, label: 'Beban' },
]

export const Route = createFileRoute('/_authed/accounts/')({
  component: AccountsListPage,
  loader: async () => {
    const accounts = await getAccounts()
    return { accounts }
  },
})

function AccountsListPage() {
  const router = useRouter()
  const { message } = AntdApp.useApp()
  const { accounts } = Route.useLoaderData()

  const [typeFilter, setTypeFilter] = useState<AccountType | undefined>(undefined)
  const [modalOpen, setModalOpen] = useState(false)
  const [editingAccount, setEditingAccount] = useState<
    | {
        id: string
        code: string
        name: string
        type: AccountType
        description: string | null
      }
    | undefined
  >(undefined)
  const [submitting, setSubmitting] = useState(false)

  const [form] = Form.useForm<AccountFormValues>()

  const filteredAccounts = typeFilter ? accounts.filter((a) => a.type === typeFilter) : accounts

  function handleOpenCreate() {
    setEditingAccount(undefined)
    form.resetFields()
    setModalOpen(true)
  }

  function handleOpenEdit(account: (typeof accounts)[number]) {
    setEditingAccount({
      id: account.id,
      code: account.code,
      name: account.name,
      type: account.type,
      description: account.description,
    })
    setModalOpen(true)
  }

  async function handleSubmit(values: AccountFormValues) {
    setSubmitting(true)
    try {
      if (editingAccount) {
        await updateAccount({
          data: {
            id: editingAccount.id,
            code: values.code,
            name: values.name,
            description: values.description,
          },
        })
        message.success('Akun berhasil diperbarui')
      } else {
        await createAccount({
          data: {
            code: values.code,
            name: values.name,
            type: values.type,
            description: values.description,
          },
        })
        message.success('Akun berhasil ditambahkan')
      }
      setModalOpen(false)
      setEditingAccount(undefined)
      router.invalidate()
    } catch (err: unknown) {
      const errorMessage = err instanceof Error ? err.message : 'Terjadi kesalahan'
      message.error(errorMessage)
    } finally {
      setSubmitting(false)
    }
  }

  async function handleDelete(account: (typeof accounts)[number]) {
    try {
      await deleteAccount({ data: { id: account.id } })
      message.success(`Akun "${account.name}" berhasil dihapus`)
      router.invalidate()
    } catch (err: unknown) {
      const errorMessage = err instanceof Error ? err.message : 'Gagal menghapus akun'
      message.error(errorMessage)
    }
  }

  function handleModalClose() {
    setModalOpen(false)
    setEditingAccount(undefined)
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
              Daftar Akun (Chart of Accounts)
            </Title>
            <Button type="primary" icon={<Plus size={14} />} onClick={handleOpenCreate}>
              Tambah Akun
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

          <AccountTable
            accounts={filteredAccounts}
            onEdit={handleOpenEdit}
            onDelete={handleDelete}
          />
        </Flex>
      </Card>

      <Modal
        title={editingAccount ? 'Edit Akun' : 'Tambah Akun Baru'}
        open={modalOpen}
        onCancel={handleModalClose}
        destroyOnClose
        footer={[
          <Button key="cancel" onClick={handleModalClose}>
            Batal
          </Button>,
          <Button key="submit" type="primary" loading={submitting} onClick={() => form.submit()}>
            {editingAccount ? 'Simpan Perubahan' : 'Tambah'}
          </Button>,
        ]}
      >
        <AccountForm
          form={form}
          key={editingAccount?.id ?? 'create'}
          initialValues={
            editingAccount
              ? {
                  code: editingAccount.code,
                  name: editingAccount.name,
                  type: editingAccount.type,
                  description: editingAccount.description ?? undefined,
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
