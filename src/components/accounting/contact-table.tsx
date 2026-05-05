import type { TablePaginationConfig } from 'antd'
import { Button, Popconfirm, Table, Tag } from 'antd'
import type { TableColumnsType } from 'antd'
import { Edit, Trash2 } from 'lucide-react'
import type { Key } from 'react'
import type { Contact } from '#/generated/prisma/client'
import type { ContactType } from '#/generated/prisma/enums'
import { PAGE_SIZE_OPTIONS } from '#/lib/search-params'

type ContactRow = Contact

interface ContactTableProps {
  data: ContactRow[]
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
  onEdit: (contact: ContactRow) => void
  onDelete: (contact: ContactRow) => Promise<void>
}

const TYPE_TAG_COLOR: Record<ContactType, string> = {
  CUSTOMER: 'blue',
  SUPPLIER: 'orange',
  BOTH: 'purple',
}

const TYPE_LABEL: Record<ContactType, string> = {
  CUSTOMER: 'Pelanggan',
  SUPPLIER: 'Pemasok',
  BOTH: 'Keduanya',
}

function ContactTable({
  data,
  total,
  page,
  pageSize,
  loading,
  onChange,
  onEdit,
  onDelete,
}: ContactTableProps) {
  const columns: TableColumnsType<ContactRow> = [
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
      render: (type: ContactType) => <Tag color={TYPE_TAG_COLOR[type]}>{TYPE_LABEL[type]}</Tag>,
      sorter: true,
    },
    {
      title: 'Email',
      dataIndex: 'email',
      key: 'email',
      ellipsis: true,
      render: (text: string | null) => text || '-',
    },
    {
      title: 'Telepon',
      dataIndex: 'phone',
      key: 'phone',
      width: 160,
      render: (text: string | null) => text || '-',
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
            title="Hapus kontak ini?"
            description="Kontak yang sudah memiliki transaksi tidak dapat dihapus."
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
    <Table<ContactRow>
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
        showTotal: (t) => `Total ${t} kontak`,
      }}
      onChange={(pagination, _filters, sorter) => {
        onChange(pagination, sorter)
      }}
      scroll={{ x: 600 }}
    />
  )
}

export { ContactTable }
export type { ContactRow, ContactTableProps }
