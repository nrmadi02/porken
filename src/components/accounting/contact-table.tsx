import { Button, Popconfirm, Table, Tag } from 'antd'
import type { TableColumnsType } from 'antd'
import { Edit, Trash2 } from 'lucide-react'
import type { Contact } from '#/generated/prisma/client'
import type { ContactType } from '#/generated/prisma/enums'

type ContactRow = Contact

interface ContactTableProps {
  contacts: ContactRow[]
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

function ContactTable({ contacts, onEdit, onDelete }: ContactTableProps) {
  const columns: TableColumnsType<ContactRow> = [
    {
      title: 'Nama',
      dataIndex: 'name',
      key: 'name',
      sorter: (a, b) => a.name.localeCompare(b.name),
    },
    {
      title: 'Tipe',
      dataIndex: 'type',
      key: 'type',
      width: 140,
      render: (type: ContactType) => <Tag color={TYPE_TAG_COLOR[type]}>{TYPE_LABEL[type]}</Tag>,
      sorter: (a, b) => a.type.localeCompare(b.type),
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
      dataSource={contacts}
      columns={columns}
      rowKey="id"
      pagination={{
        pageSize: 20,
        showSizeChanger: true,
        showTotal: (total) => `Total ${total} kontak`,
      }}
      scroll={{ x: 600 }}
    />
  )
}

export { ContactTable }
export type { ContactRow, ContactTableProps }
