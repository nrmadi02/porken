import { Alert, App, Button, Checkbox, Flex, Form, Input, Typography } from 'antd'
import { Lock, Mail } from 'lucide-react'
import { useState } from 'react'
import { authClient } from '#/lib/auth-client'

const { Link } = Typography

interface LoginFormProps {
  onSuccess?: () => void
}

interface LoginFormValues {
  email: string
  password: string
  remember?: boolean
}

export default function LoginForm({ onSuccess }: LoginFormProps) {
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [form] = Form.useForm<LoginFormValues>()
  const { message } = App.useApp()

  const handleSubmit = async (values: LoginFormValues) => {
    setError('')
    setLoading(true)

    try {
      const result = await authClient.signIn.email({
        email: values.email,
        password: values.password,
      })

      if (result.error) {
        setError(result.error.message || 'Login gagal. Periksa email dan password Anda.')
      } else {
        message.success('Login berhasil! Selamat datang.')
        onSuccess?.()
      }
    } catch (_err) {
      setError('Terjadi kesalahan yang tidak terduga. Silakan coba lagi.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <Form
      form={form}
      layout="vertical"
      size="large"
      onFinish={handleSubmit}
      requiredMark={false}
      style={{ width: '100%' }}
    >
      {error && (
        <Alert
          message={error}
          type="error"
          showIcon
          closable
          onClose={() => setError('')}
          style={{ marginBottom: 16, borderRadius: 10 }}
        />
      )}

      <Form.Item
        name="email"
        label={<span style={{ fontWeight: 500, color: 'var(--sea-ink)' }}>Email</span>}
        rules={[
          { required: true, message: 'Masukkan email Anda' },
          { type: 'email', message: 'Format email tidak valid' },
        ]}
      >
        <Input
          prefix={<Mail style={{ color: 'var(--sea-ink-soft)' }} />}
          placeholder="nama@email.com"
          style={{ borderRadius: 10 }}
          autoComplete="email"
        />
      </Form.Item>

      <Form.Item
        name="password"
        label={<span style={{ fontWeight: 500, color: 'var(--sea-ink)' }}>Password</span>}
        rules={[
          { required: true, message: 'Masukkan password Anda' },
          { min: 8, message: 'Password minimal 8 karakter' },
        ]}
      >
        <Input.Password
          prefix={<Lock style={{ color: 'var(--sea-ink-soft)' }} />}
          placeholder="••••••••"
          style={{ borderRadius: 10 }}
          autoComplete="current-password"
        />
      </Form.Item>

      <Form.Item>
        <Flex justify="space-between" align="center">
          <Form.Item name="remember" valuePropName="checked" noStyle>
            <Checkbox style={{ color: 'var(--sea-ink-soft)' }}>Ingat saya</Checkbox>
          </Form.Item>
          <Link style={{ fontSize: 13 }}>Lupa password?</Link>
        </Flex>
      </Form.Item>

      <Form.Item style={{ marginBottom: 8 }}>
        <Button
          type="primary"
          htmlType="submit"
          block
          loading={loading}
          className="glow-btn"
          style={{
            height: 44,
            borderRadius: 10,
            fontWeight: 600,
            fontSize: 15,
          }}
        >
          Masuk
        </Button>
      </Form.Item>
    </Form>
  )
}
