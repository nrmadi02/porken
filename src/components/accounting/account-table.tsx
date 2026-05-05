import type { TablePaginationConfig } from 'antd'
import { Badge, Button, Popconfirm, Table, Tag } from 'antd'
import type { TableColumnsType } from 'antd'
import { Edit, Trash2 } from 'lucide-react'
import type { Key } from 'react'
import type { LedgerAccount } from '#/generated/prisma/client'
import type { AccountType } from '#/generated/prisma/enums'
import { PAGE_SIZE_OPTIONS } from '#/lib/search-params'

type LedgerAccountRow = LedgerAccount

interface AccountTableProps {
  data: LedgerAccountRow[]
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
  onEdit: (account: LedgerAccountRow) => void
  onDelete: (account: LedgerAccountRow) => Promise<void>
}

const TYPE_TAG_COLOR: Record<AccountType, string> = {
  ASSET: 'blue',
  LIABILITY: 'red',
  EQUITY: 'purple',
  REVENUE: 'green',
  EXPENSE: 'orange',
}

const TYPE_LABEL: Record<AccountType, string> = {
  ASSET: 'Aset',
  LIABILITY: 'Kewajiban',
  EQUITY: 'Ekuitas',
  REVENUE: 'Pendapatan',
  EXPENSE: 'Beban',
}

function AccountTable({
  data,
  total,
  page,
  pageSize,
  loading,
  onChange,
  onEdit,
  onDelete,
}: AccountTableProps) {
  const columns: TableColumnsType<LedgerAccountRow> = [
    {
      title: 'Kode',
      dataIndex: 'code',
      key: 'code',
      width: 120,
      sorter: true,
    },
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
      render: (type: AccountType) => <Tag color={TYPE_TAG_COLOR[type]}>{TYPE_LABEL[type]}</Tag>,
      sorter: true,
    },
    {
      title: 'Deskripsi',
      dataIndex: 'description',
      key: 'description',
      ellipsis: true,
      render: (text: string | null) => text || '-',
    },
    {
      title: 'Status',
      dataIndex: 'isActive',
      key: 'isActive',
      width: 110,
      render: (isActive: boolean) => (
        <Badge status={isActive ? 'success' : 'default'} text={isActive ? 'Aktif' : 'Nonaktif'} />
      ),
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
            title="Hapus akun ini?"
            description="Akun yang sudah memiliki transaksi tidak dapat dihapus."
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
    <Table<LedgerAccountRow>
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
        showTotal: (t) => `Total ${t} akun`,
      }}
      onChange={(pagination, _filters, sorter) => {
        onChange(pagination, sorter)
      }}
      scroll={{ x: 700 }}
    />
  )
}

export { AccountTable }
export type { LedgerAccountRow, AccountTableProps }
