import { Form, Input, Select } from 'antd'
import type { FormInstance } from 'antd'
import { useAccountsByType } from '#/lib/queries/accounts'

interface CategoryFormValues {
  name: string
  type: 'income' | 'expense'
  icon?: string
  color?: string
  defaultAccountId?: string
}

interface CategoryFormProps {
  form: FormInstance<CategoryFormValues>
  initialValues?: Partial<CategoryFormValues>
  onSubmit: (values: CategoryFormValues) => Promise<void>
  loading?: boolean
}

const CATEGORY_TYPE_OPTIONS: { value: string; label: string }[] = [
  { value: 'income', label: 'Pemasukan' },
  { value: 'expense', label: 'Pengeluaran' },
]

function CategoryForm({ form, onSubmit, loading }: CategoryFormProps) {
  const { data: accounts } = useAccountsByType()

  const accountOptions =
    accounts?.map((a) => ({
      value: a.id,
      label: `${a.code} — ${a.name}`,
    })) ?? []

  return (
    <Form form={form} layout="vertical" onFinish={onSubmit} autoComplete="off" disabled={loading}>
      <Form.Item
        name="name"
        label="Nama Kategori"
        rules={[{ required: true, message: 'Nama kategori wajib diisi' }]}
      >
        <Input placeholder="Contoh: Gaji, Makanan, Transportasi" />
      </Form.Item>

      <Form.Item
        name="type"
        label="Tipe Kategori"
        rules={[{ required: true, message: 'Tipe kategori wajib dipilih' }]}
      >
        <Select placeholder="Pilih tipe kategori" options={CATEGORY_TYPE_OPTIONS} />
      </Form.Item>

      <Form.Item name="color" label="Warna">
        <Input type="color" style={{ width: 80, height: 36, padding: 2, cursor: 'pointer' }} />
      </Form.Item>

      <Form.Item name="icon" label="Icon (opsional)">
        <Input placeholder="Nama icon Lucide, contoh: ShoppingBag" />
      </Form.Item>

      <Form.Item name="defaultAccountId" label="Akun Default">
        <Select
          allowClear
          placeholder="Pilih akun default"
          options={accountOptions}
          showSearch
          filterOption={(input, option) =>
            (option?.label ?? '').toLowerCase().includes(input.toLowerCase())
          }
        />
      </Form.Item>
    </Form>
  )
}

export { CategoryForm }
export type { CategoryFormValues, CategoryFormProps }
