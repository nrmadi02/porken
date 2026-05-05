import { DatePicker, Form, Input, InputNumber, Radio, Select } from 'antd'
import type { FormInstance } from 'antd'
import dayjs from 'dayjs'
import { useEffect, useState } from 'react'

interface TransactionFormValues {
  date: dayjs.Dayjs
  type: 'income' | 'expense'
  amount: number
  cashAccountId: string
  categoryId: string
  contactId?: string
  description: string
  referenceNo?: string
  notes?: string
}

interface LedgerAccount {
  id: string
  code: string
  name: string
  type: string
}

interface Category {
  id: string
  name: string
  type: string
  icon: string | null
  color: string | null
}

interface Contact {
  id: string
  name: string
}

interface TransactionFormProps {
  form: FormInstance<TransactionFormValues>
  accounts: LedgerAccount[]
  categories: Category[]
  contacts: Contact[]
  onSubmit: (values: TransactionFormValues) => Promise<void>
  loading?: boolean
  initialValues?: Partial<TransactionFormValues>
}

const rupiahFormatter = (value: number | string | undefined): string => {
  if (value === undefined || value === null) return ''
  return new Intl.NumberFormat('id-ID').format(Number(value))
}

const rupiahParser = (value: string | undefined): string | number => {
  if (!value) return ''
  const cleaned = value.replace(/\./g, '').replace(/,/g, '.')
  const parsed = Number(cleaned)
  return Number.isNaN(parsed) ? '' : parsed
}

function TransactionForm({
  form,
  accounts,
  categories,
  contacts,
  onSubmit,
  loading,
  initialValues,
}: TransactionFormProps) {
  const [transactionType, setTransactionType] = useState<'income' | 'expense'>(
    initialValues?.type ?? 'expense',
  )

  useEffect(() => {
    if (initialValues) {
      form.setFieldsValue({
        ...initialValues,
        date: initialValues.date ?? dayjs(),
        type: initialValues.type ?? 'expense',
      })
    }
  }, [initialValues, form])

  const filteredCategories = categories.filter((c) => c.type === transactionType)

  function handleTypeChange(type: 'income' | 'expense') {
    setTransactionType(type)
    form.setFieldValue('categoryId', undefined)
  }

  return (
    <Form
      form={form}
      layout="vertical"
      onFinish={onSubmit}
      autoComplete="off"
      disabled={loading}
      initialValues={{
        date: dayjs(),
        type: 'expense',
        ...initialValues,
      }}
    >
      <Form.Item
        name="date"
        label="Tanggal"
        rules={[{ required: true, message: 'Tanggal wajib diisi' }]}
      >
        <DatePicker format="DD/MM/YYYY" style={{ width: '100%' }} />
      </Form.Item>

      <Form.Item
        name="type"
        label="Jenis"
        rules={[{ required: true, message: 'Jenis transaksi wajib dipilih' }]}
      >
        <Radio.Group onChange={(e) => handleTypeChange(e.target.value)}>
          <Radio value="income">Pendapatan</Radio>
          <Radio value="expense">Pengeluaran</Radio>
        </Radio.Group>
      </Form.Item>

      <Form.Item
        name="amount"
        label="Jumlah (Rp)"
        rules={[{ required: true, message: 'Jumlah wajib diisi' }]}
      >
        <InputNumber
          style={{ width: '100%' }}
          formatter={rupiahFormatter}
          parser={rupiahParser}
          min={1}
          placeholder="Contoh: 500.000"
        />
      </Form.Item>

      <Form.Item
        name="cashAccountId"
        label="Akun Kas/Bank"
        rules={[{ required: true, message: 'Akun kas/bank wajib dipilih' }]}
      >
        <Select
          placeholder="Pilih akun kas/bank"
          showSearch
          optionFilterProp="label"
          options={accounts.map((a) => ({
            value: a.id,
            label: `${a.code} - ${a.name} (${a.type})`,
          }))}
        />
      </Form.Item>

      <Form.Item
        name="categoryId"
        label="Kategori"
        rules={[{ required: true, message: 'Kategori wajib dipilih' }]}
      >
        <Select
          placeholder="Pilih kategori"
          showSearch
          optionFilterProp="label"
          options={filteredCategories.map((c) => ({
            value: c.id,
            label: c.name,
          }))}
        />
      </Form.Item>

      <Form.Item name="contactId" label="Kontak">
        <Select
          placeholder="Pilih kontak (opsional)"
          allowClear
          showSearch
          optionFilterProp="label"
          options={contacts.map((c) => ({
            value: c.id,
            label: c.name,
          }))}
        />
      </Form.Item>

      <Form.Item
        name="description"
        label="Deskripsi"
        rules={[{ required: true, message: 'Deskripsi wajib diisi' }]}
      >
        <Input placeholder="Contoh: Pembelian perlengkapan kantor" />
      </Form.Item>

      <Form.Item name="referenceNo" label="No. Referensi">
        <Input placeholder="Opsional" />
      </Form.Item>

      <Form.Item name="notes" label="Catatan">
        <Input.TextArea rows={3} placeholder="Opsional" />
      </Form.Item>
    </Form>
  )
}

export { TransactionForm }
export type { TransactionFormValues, TransactionFormProps }
