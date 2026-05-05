import { createFileRoute } from '@tanstack/react-router'
import { App as AntdApp, Button, Card, Flex, Form, Modal, Select, Typography } from 'antd'
import { Plus } from 'lucide-react'
import type { Key } from 'react'
import { useState } from 'react'
import { CategoryForm } from '#/components/accounting/category-form'
import type { CategoryFormValues } from '#/components/accounting/category-form'
import { CategoryTable } from '#/components/accounting/category-table'
import type { CategoryRow } from '#/components/accounting/category-table'
import { useCreateCategory, useDeleteCategory, useUpdateCategory } from '#/lib/mutations/categories'
import { useCategoriesPaginated } from '#/lib/queries/categories'
import { queryKeys } from '#/lib/queries/query-keys'
import { DEFAULT_PAGE_SIZE } from '#/lib/search-params'
import { getCategoriesPaginated } from '#/lib/server/categories.functions'
import {
  type CategoriesSearch,
  categoriesSearchSchema,
} from '#/lib/server/schemas/categories.schemas'

const { Title } = Typography

const TYPE_FILTER_OPTIONS: { value: string; label: string }[] = [
  { value: 'income', label: 'Pemasukan' },
  { value: 'expense', label: 'Pengeluaran' },
]

export const Route = createFileRoute('/_authed/categories/')({
  validateSearch: categoriesSearchSchema,
  loaderDeps: ({ search }) => ({ search }),
  loader: async ({ context, deps: { search } }) => {
    const result = await getCategoriesPaginated({ data: search })
    context.queryClient.ensureQueryData({
      queryKey: queryKeys.categories.paginated(search),
      queryFn: () => Promise.resolve(result),
    })
    return result
  },
  component: CategoriesListPage,
})

function CategoriesListPage() {
  const navigate = Route.useNavigate()
  const search = Route.useSearch()
  const { message } = AntdApp.useApp()

  const { page, pageSize, type } = search

  const { data: result, isFetching } = useCategoriesPaginated(search)

  const createMutation = useCreateCategory()
  const updateMutation = useUpdateCategory()
  const deleteMutation = useDeleteCategory()

  const categories = result?.data ?? []
  const total = result?.total ?? 0

  const [modalOpen, setModalOpen] = useState(false)
  const [editingCategory, setEditingCategory] = useState<
    | {
        id: string
        name: string
        type: 'income' | 'expense'
        icon: string | null
        color: string | null
        defaultAccountId: string | null
      }
    | undefined
  >(undefined)

  const [form] = Form.useForm<CategoryFormValues>()

  function handleTypeFilterChange(value: string | undefined) {
    navigate({
      search: (prev: CategoriesSearch) => ({
        ...prev,
        type: value as 'income' | 'expense' | undefined,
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
    const updates: Partial<CategoriesSearch> = {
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
      search: (prev: CategoriesSearch) => ({ ...prev, ...updates }),
      replace: true,
    })
  }

  function handleOpenCreate() {
    setEditingCategory(undefined)
    form.resetFields()
    setModalOpen(true)
  }

  function handleOpenEdit(category: CategoryRow) {
    setEditingCategory({
      id: category.id,
      name: category.name,
      type: category.type as 'income' | 'expense',
      icon: category.icon,
      color: category.color,
      defaultAccountId: category.defaultAccountId,
    })
    form.setFieldsValue({
      name: category.name,
      type: category.type as 'income' | 'expense',
      icon: category.icon ?? undefined,
      color: category.color ?? undefined,
      defaultAccountId: category.defaultAccountId ?? undefined,
    })
    setModalOpen(true)
  }

  async function handleSubmit(values: CategoryFormValues) {
    try {
      if (editingCategory) {
        await updateMutation.mutateAsync({
          data: {
            id: editingCategory.id,
            name: values.name,
            type: values.type,
            icon: values.icon,
            color: values.color,
            defaultAccountId: values.defaultAccountId,
          },
        })
        message.success('Kategori berhasil diperbarui')
      } else {
        await createMutation.mutateAsync({
          data: {
            name: values.name,
            type: values.type,
            icon: values.icon,
            color: values.color,
            defaultAccountId: values.defaultAccountId,
          },
        })
        message.success('Kategori berhasil ditambahkan')
      }
      setModalOpen(false)
      setEditingCategory(undefined)
    } catch (err: unknown) {
      const errorMessage = err instanceof Error ? err.message : 'Terjadi kesalahan'
      message.error(errorMessage)
    }
  }

  async function handleDelete(category: CategoryRow) {
    try {
      await deleteMutation.mutateAsync({ data: { id: category.id } })
      message.success(`Kategori "${category.name}" berhasil dihapus`)
    } catch (err: unknown) {
      const errorMessage = err instanceof Error ? err.message : 'Gagal menghapus kategori'
      message.error(errorMessage)
    }
  }

  const isSubmitting = createMutation.isPending || updateMutation.isPending

  function handleModalClose() {
    setModalOpen(false)
    setEditingCategory(undefined)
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
              Daftar Kategori
            </Title>
            <Button type="primary" icon={<Plus size={14} />} onClick={handleOpenCreate}>
              Tambah Kategori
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

          <CategoryTable
            data={categories}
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
        title={editingCategory ? 'Edit Kategori' : 'Tambah Kategori Baru'}
        open={modalOpen}
        onCancel={handleModalClose}
        destroyOnClose
        footer={[
          <Button key="cancel" onClick={handleModalClose}>
            Batal
          </Button>,
          <Button key="submit" type="primary" loading={isSubmitting} onClick={() => form.submit()}>
            {editingCategory ? 'Simpan Perubahan' : 'Tambah'}
          </Button>,
        ]}
      >
        <CategoryForm
          form={form}
          key={editingCategory?.id ?? 'create'}
          onSubmit={handleSubmit}
          loading={isSubmitting}
        />
      </Modal>
    </main>
  )
}
