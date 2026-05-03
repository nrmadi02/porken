import { useNavigate } from '@tanstack/react-router'
import { Button, Popconfirm, Table, Tag } from 'antd'
import type { TableColumnsType } from 'antd'
import { Eye, Trash2 } from 'lucide-react'
import { formatDateShort, formatRupiah } from '#/lib/format'

interface SerializedLine {
  id: string
  transactionId: string
  accountId: string
  debit: number
  credit: number
  description: string | null
  account: { id: string; code: string; name: string; type: string }
}

interface TransactionWithLines {
  id: string
  date: Date | string
  description: string
  referenceNo: string | null
  notes: string | null
  contactId: string | null
  userId: string
  createdAt: Date | string
  updatedAt: Date | string
  lines: SerializedLine[]
  contact?: { id: string; name: string } | null
}

interface TransactionTableProps {
  transactions: TransactionWithLines[]
  onDelete: (transaction: TransactionWithLines) => Promise<void>
}

function getTransactionType(lines: TransactionWithLines['lines']): 'income' | 'expense' {
  for (const line of lines) {
    const debit = Number(line.debit)
    if (debit > 0) {
      const accountType = (line.account as { type?: string }).type
      if (accountType === 'REVENUE') return 'income'
      if (accountType === 'EXPENSE') return 'expense'
    }
  }
  const firstLine = lines[0]
  if (firstLine) {
    const accountType = (firstLine.account as { type?: string }).type
    if (accountType === 'REVENUE' || accountType === 'ASSET') return 'income'
  }
  return 'expense'
}

function getTotalDebit(lines: TransactionWithLines['lines']): number {
  return lines.reduce((sum, line) => sum + Number(line.debit), 0)
}

function getTotalCredit(lines: TransactionWithLines['lines']): number {
  return lines.reduce((sum, line) => sum + Number(line.credit), 0)
}

function TransactionTable({ transactions, onDelete }: TransactionTableProps) {
  const navigate = useNavigate()

  const columns: TableColumnsType<TransactionWithLines> = [
    {
      title: 'Tanggal',
      dataIndex: 'date',
      key: 'date',
      width: 120,
      render: (date: Date | string) => formatDateShort(date),
      sorter: (a, b) => new Date(a.date).getTime() - new Date(b.date).getTime(),
      defaultSortOrder: 'descend',
    },
    {
      title: 'Deskripsi',
      dataIndex: 'description',
      key: 'description',
      ellipsis: true,
    },
    {
      title: 'Jenis',
      key: 'type',
      width: 140,
      render: (_, record) => {
        const type = getTransactionType(record.lines)
        return type === 'income' ? (
          <Tag color="green">Pendapatan</Tag>
        ) : (
          <Tag color="red">Pengeluaran</Tag>
        )
      },
    },
    {
      title: 'Debit',
      key: 'debit',
      width: 160,
      align: 'right',
      render: (_, record) => {
        const total = getTotalDebit(record.lines)
        return total > 0 ? formatRupiah(total) : '-'
      },
    },
    {
      title: 'Kredit',
      key: 'credit',
      width: 160,
      align: 'right',
      render: (_, record) => {
        const total = getTotalCredit(record.lines)
        return total > 0 ? formatRupiah(total) : '-'
      },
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
            icon={<Eye size={14} />}
            onClick={() =>
              navigate({
                to: '/transactions/$transactionId' as string,
                params: { transactionId: record.id },
              })
            }
          />
          <Popconfirm
            title="Hapus transaksi ini?"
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
    <Table<TransactionWithLines>
      dataSource={transactions}
      columns={columns}
      rowKey="id"
      pagination={{
        pageSize: 20,
        showSizeChanger: true,
        showTotal: (total) => `Total ${total} transaksi`,
      }}
      scroll={{ x: 800 }}
    />
  )
}

export { TransactionTable }
export type { TransactionTableProps, TransactionWithLines }
