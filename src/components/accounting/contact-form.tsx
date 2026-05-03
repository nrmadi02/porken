import { Form, Input, Select } from 'antd'
import type { FormInstance } from 'antd'
import { useEffect } from 'react'

interface ContactFormValues {
  name: string
  type: 'CUSTOMER' | 'SUPPLIER' | 'BOTH'
  email?: string
  phone?: string
  address?: string
  notes?: string
}

interface ContactFormProps {
  form: FormInstance<ContactFormValues>
  initialValues?: Partial<ContactFormValues>
  onSubmit: (values: ContactFormValues) => Promise<void>
  loading?: boolean
}

const CONTACT_TYPE_OPTIONS: { value: string; label: string }[] = [
  { value: 'CUSTOMER', label: 'Pelanggan' },
  { value: 'SUPPLIER', label: 'Pemasok' },
  { value: 'BOTH', label: 'Keduanya' },
]

function ContactForm({ form, initialValues, onSubmit, loading }: ContactFormProps) {
  useEffect(() => {
    if (initialValues) {
      form.setFieldsValue(initialValues)
    }
  }, [initialValues, form])

  return (
    <Form form={form} layout="vertical" onFinish={onSubmit} autoComplete="off" disabled={loading}>
      <Form.Item
        name="name"
        label="Nama Kontak"
        rules={[{ required: true, message: 'Nama kontak wajib diisi' }]}
      >
        <Input placeholder="Nama lengkap atau perusahaan" />
      </Form.Item>

      <Form.Item
        name="type"
        label="Tipe Kontak"
        rules={[{ required: true, message: 'Tipe kontak wajib dipilih' }]}
      >
        <Select placeholder="Pilih tipe kontak" options={CONTACT_TYPE_OPTIONS} />
      </Form.Item>

      <Form.Item
        name="email"
        label="Email"
        rules={[{ type: 'email', message: 'Format email tidak valid' }]}
      >
        <Input placeholder="email@contoh.com" />
      </Form.Item>

      <Form.Item name="phone" label="Telepon">
        <Input placeholder="08xxxxxxxxxx" />
      </Form.Item>

      <Form.Item name="address" label="Alamat">
        <Input.TextArea rows={2} placeholder="Alamat lengkap" />
      </Form.Item>

      <Form.Item name="notes" label="Catatan">
        <Input.TextArea rows={2} placeholder="Catatan tambahan (opsional)" />
      </Form.Item>
    </Form>
  )
}

export { ContactForm }
export type { ContactFormValues, ContactFormProps }
