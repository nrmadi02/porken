import { Form, Input, Select } from 'antd'
import type { FormInstance } from 'antd'
import { useEffect } from 'react'
import type { AccountType } from '#/generated/prisma/enums'

interface AccountFormValues {
  code: string
  name: string
  type: AccountType
  description?: string
}

interface AccountFormProps {
  form: FormInstance<AccountFormValues>
  initialValues?: Partial<AccountFormValues>
  onSubmit: (values: AccountFormValues) => Promise<void>
  loading?: boolean
}

const ACCOUNT_TYPE_OPTIONS: { value: AccountType; label: string }[] = [
  { value: 'ASSET' as AccountType, label: 'Aset' },
  { value: 'LIABILITY' as AccountType, label: 'Kewajiban' },
  { value: 'EQUITY' as AccountType, label: 'Ekuitas' },
  { value: 'REVENUE' as AccountType, label: 'Pendapatan' },
  { value: 'EXPENSE' as AccountType, label: 'Beban' },
]

function AccountForm({ form, initialValues, onSubmit, loading }: AccountFormProps) {
  useEffect(() => {
    if (initialValues) {
      form.setFieldsValue(initialValues)
    }
  }, [initialValues, form])

  return (
    <Form form={form} layout="vertical" onFinish={onSubmit} autoComplete="off" disabled={loading}>
      <Form.Item
        name="code"
        label="Kode Akun"
        rules={[{ required: true, message: 'Kode akun wajib diisi' }]}
      >
        <Input placeholder="Contoh: 1-1000" />
      </Form.Item>

      <Form.Item
        name="name"
        label="Nama Akun"
        rules={[{ required: true, message: 'Nama akun wajib diisi' }]}
      >
        <Input placeholder="Contoh: Kas" />
      </Form.Item>

      <Form.Item
        name="type"
        label="Tipe Akun"
        rules={[{ required: true, message: 'Tipe akun wajib dipilih' }]}
      >
        <Select placeholder="Pilih tipe akun" options={ACCOUNT_TYPE_OPTIONS} />
      </Form.Item>

      <Form.Item name="description" label="Deskripsi">
        <Input.TextArea rows={3} placeholder="Deskripsi opsional" />
      </Form.Item>
    </Form>
  )
}

export { AccountForm }
export type { AccountFormValues, AccountFormProps }
