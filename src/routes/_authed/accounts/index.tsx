import { createFileRoute } from '@tanstack/react-router'
import { App as AntdApp, Button, Card, Flex, Form, Modal, Select, Typography } from 'antd'
import { Plus } from 'lucide-react'
import type { Key } from 'react'
import { useState } from 'react'
import { AccountForm } from '#/components/accounting/account-form'
import type { AccountFormValues } from '#/components/accounting/account-form'
import { AccountTable } from '#/components/accounting/account-table'
import type { LedgerAccountRow } from '#/components/accounting/account-table'
import type { AccountType } from '#/generated/prisma/enums'
import { useCreateAccount, useDeleteAccount, useUpdateAccount } from '#/lib/mutations/accounts'
import { useAccounts } from '#/lib/queries/accounts'
import { queryKeys } from '#/lib/queries/query-keys'
import { DEFAULT_PAGE_SIZE } from '#/lib/search-params'
import { getAccounts } from '#/lib/server/accounts.functions'
import { type AccountsSearch, accountsSearchSchema } from '#/lib/server/schemas/accounts.schemas'

const { Title } = Typography

const TYPE_FILTER_OPTIONS: { value: AccountType; label: string }[] = [
  { value: 'ASSET' as AccountType, label: 'Aset' },
  { value: 'LIABILITY' as AccountType, label: 'Kewajiban' },
  { value: 'EQUITY' as AccountType, label: 'Ekuitas' },
  { value: 'REVENUE' as AccountType, label: 'Pendapatan' },
  { value: 'EXPENSE' as AccountType, label: 'Beban' },
]

export const Route = createFileRoute('/_authed/accounts/')({
  validateSearch: accountsSearchSchema,
  loaderDeps: ({ search }) => ({ search }),
  loader: async ({ context, deps: { search } }) => {
    const result = await getAccounts({ data: search })
    context.queryClient.ensureQueryData({
      queryKey: queryKeys.accounts.list(search),
      queryFn: () => Promise.resolve(result),
    })
    return result
  },
  component: AccountsListPage,
})

function AccountsListPage() {
  const navigate = Route.useNavigate()
  const search = Route.useSearch()
  const { message } = AntdApp.useApp()

  const { page, pageSize, type } = search

  const { data: result, isFetching } = useAccounts(search)

  const createMutation = useCreateAccount()
  const updateMutation = useUpdateAccount()
  const deleteMutation = useDeleteAccount()

  const accounts = result?.data ?? []
  const total = result?.total ?? 0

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

  const [form] = Form.useForm<AccountFormValues>()

  function handleTypeFilterChange(value: AccountType | undefined) {
    navigate({
      search: (prev: AccountsSearch) => ({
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
    const updates: Partial<AccountsSearch> = {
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
      search: (prev: AccountsSearch) => ({ ...prev, ...updates }),
      replace: true,
    })
  }

  function handleOpenCreate() {
    setEditingAccount(undefined)
    form.resetFields()
    setModalOpen(true)
  }

  function handleOpenEdit(account: LedgerAccountRow) {
    setEditingAccount({
      id: account.id,
      code: account.code,
      name: account.name,
      type: account.type,
      description: account.description,
    })
    form.setFieldsValue({
      code: account.code,
      name: account.name,
      type: account.type,
      description: account.description ?? undefined,
    })
    setModalOpen(true)
  }

  async function handleSubmit(values: AccountFormValues) {
    try {
      if (editingAccount) {
        await updateMutation.mutateAsync({
          data: {
            id: editingAccount.id,
            code: values.code,
            name: values.name,
            type: values.type,
            description: values.description,
          },
        })
        message.success('Akun berhasil diperbarui')
      } else {
        await createMutation.mutateAsync({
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
    } catch (err: unknown) {
      const errorMessage = err instanceof Error ? err.message : 'Terjadi kesalahan'
      message.error(errorMessage)
    }
  }

  async function handleDelete(account: LedgerAccountRow) {
    try {
      await deleteMutation.mutateAsync({ data: { id: account.id } })
      message.success(`Akun "${account.name}" berhasil dihapus`)
    } catch (err: unknown) {
      const errorMessage = err instanceof Error ? err.message : 'Gagal menghapus akun'
      message.error(errorMessage)
    }
  }

  const isSubmitting = createMutation.isPending || updateMutation.isPending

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
            value={type}
            onChange={handleTypeFilterChange}
          />

          <AccountTable
            data={accounts}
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
        title={editingAccount ? 'Edit Akun' : 'Tambah Akun Baru'}
        open={modalOpen}
        onCancel={handleModalClose}
        destroyOnClose
        footer={[
          <Button key="cancel" onClick={handleModalClose}>
            Batal
          </Button>,
          <Button key="submit" type="primary" loading={isSubmitting} onClick={() => form.submit()}>
            {editingAccount ? 'Simpan Perubahan' : 'Tambah'}
          </Button>,
        ]}
      >
        <AccountForm
          form={form}
          key={editingAccount?.id ?? 'create'}
          onSubmit={handleSubmit}
          loading={isSubmitting}
        />
      </Modal>
    </main>
  )
}
