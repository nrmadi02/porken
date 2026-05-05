import type { TablePaginationConfig } from 'antd'
import { Button, Popconfirm, Table, Tag } from 'antd'
import type { TableColumnsType } from 'antd'
import { Edit, Trash2 } from 'lucide-react'
import type { Key } from 'react'
import type { Category } from '#/generated/prisma/client'
import { useAccountsByType } from '#/lib/queries/accounts'
import { PAGE_SIZE_OPTIONS } from '#/lib/search-params'

type CategoryRow = Category

interface CategoryTableProps {
  data: CategoryRow[]
  total: number
  page: number
  pageSize: number
  loading?: boolean
  onChange: (
    pagination: TablePaginationConfig,
    sorter:
      | { field?: Key | readonly Key[]; order?: 'ascend' | 'descend' | null }
      | { field?: Key | readonly Key[]; order?: 'ascend' | 'descend' | null }[],
  ) => void
  onEdit: (category: CategoryRow) => void
  onDelete: (category: CategoryRow) => Promise<void>
}

const TYPE_TAG_COLOR: Record<string, string> = {
  income: 'green',
  expense: 'red',
}

const TYPE_LABEL: Record<string, string> = {
  income: 'Pemasukan',
  expense: 'Pengeluaran',
}

function CategoryTable({
  data,
  total,
  page,
  pageSize,
  loading,
  onChange,
  onEdit,
  onDelete,
}: CategoryTableProps) {
  const { data: accounts } = useAccountsByType()

  const accountMap = new Map(accounts?.map((a) => [a.id, a.name]) ?? [])

  const columns: TableColumnsType<CategoryRow> = [
    {
      title: 'Nama',
      dataIndex: 'name',
      key: 'name',
      sorter: true,
    },
    {
      title: 'Tipe',
      dataIndex: 'type',
      key: 'type',
      width: 140,
      render: (type: string) => (
        <Tag color={TYPE_TAG_COLOR[type] ?? 'default'}>{TYPE_LABEL[type] ?? type}</Tag>
      ),
      sorter: true,
    },
    {
      title: 'Warna',
      dataIndex: 'color',
      key: 'color',
      width: 80,
      render: (color: string | null) =>
        color ? (
          <div
            style={{
              width: 24,
              height: 24,
              borderRadius: '50%',
              backgroundColor: color,
              border: '1px solid var(--line)',
            }}
          />
        ) : (
          '-'
        ),
    },
    {
      title: 'Akun Default',
      dataIndex: 'defaultAccountId',
      key: 'defaultAccountId',
      width: 200,
      render: (id: string | null) => (id ? (accountMap.get(id) ?? id) : '-'),
    },
    {
      title: 'Aksi',
      key: 'actions',
      width: 100,
      render: (_, record) => (
        <div style={{ display: 'flex', gap: 4 }}>
          <Button
            type="text"
            size="small"
            icon={<Edit size={14} />}
            onClick={() => onEdit(record)}
          />
          <Popconfirm
            title="Hapus kategori ini?"
            description="Tindakan ini tidak dapat dibatalkan."
            onConfirm={() => onDelete(record)}
            okText="Hapus"
            cancelText="Batal"
            okButtonProps={{ danger: true }}
          >
            <Button type="text" size="small" danger icon={<Trash2 size={14} />} />
          </Popconfirm>
        </div>
      ),
    },
  ]

  return (
    <Table<CategoryRow>
      dataSource={data}
      columns={columns}
      rowKey="id"
      loading={loading}
      pagination={{
        current: page,
        pageSize: pageSize,
        total: total,
        showSizeChanger: true,
        pageSizeOptions: PAGE_SIZE_OPTIONS,
        showTotal: (t) => `Total ${t} kategori`,
      }}
      onChange={(pagination, _filters, sorter) => {
        onChange(pagination, sorter)
      }}
      scroll={{ x: 600 }}
    />
  )
}

export { CategoryTable }
export type { CategoryRow, CategoryTableProps }
