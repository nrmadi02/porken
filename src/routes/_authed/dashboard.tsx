import { createFileRoute } from '@tanstack/react-router'
import { Button, Card, Flex, Typography } from 'antd'
import { ArrowLeft, LogOut, User } from 'lucide-react'
import { authClient } from '#/lib/auth-client'

const { Title, Paragraph, Text } = Typography

export const Route = createFileRoute('/_authed/dashboard')({
  component: DashboardPage,
})

function DashboardPage() {
  const { user } = Route.useRouteContext()

  return (
    <main
      style={{
        maxWidth: 720,
        margin: '3rem auto',
        padding: '0 1rem',
      }}
    >
      <Flex align="center" gap={12} style={{ marginBottom: 24 }}>
        <Button type="text" icon={<ArrowLeft size={16} />} onClick={() => window.history.back()} />
        <Title level={3} style={{ margin: 0 }}>
          Dashboard
        </Title>
      </Flex>

      <Card
        style={{
          borderRadius: 16,
          border: '1px solid var(--line)',
          boxShadow: '0 4px 16px rgba(0,0,0,0.06)',
        }}
      >
        <Flex vertical gap={16}>
          <Flex align="center" gap={12}>
            <div
              style={{
                width: 48,
                height: 48,
                borderRadius: 12,
                background: 'rgba(99,102,241,0.1)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#6366f1',
              }}
            >
              <User size={22} />
            </div>
            <Flex vertical>
              <Text strong style={{ fontSize: 16 }}>
                {user.name || 'User'}
              </Text>
              <Text type="secondary" style={{ fontSize: 13 }}>
                {user.email}
              </Text>
            </Flex>
          </Flex>

          <div
            style={{
              borderTop: '1px solid var(--line)',
              paddingTop: 16,
            }}
          >
            <Title level={5} style={{ marginBottom: 8 }}>
              Selamat Datang di Porken!
            </Title>
            <Paragraph type="secondary" style={{ margin: 0 }}>
              Ini adalah halaman yang diproteksi. Hanya user yang sudah login yang bisa mengakses
              halaman ini. Middleware sudah berjalan dengan baik.
            </Paragraph>
          </div>

          <div
            style={{
              borderTop: '1px solid var(--line)',
              paddingTop: 16,
            }}
          >
            <Flex justify="space-between" align="center">
              <Text type="secondary" style={{ fontSize: 12 }}>
                User ID: {user.id}
              </Text>
              <Button
                danger
                icon={<LogOut size={14} />}
                onClick={() => {
                  void authClient.signOut()
                }}
              >
                Sign Out
              </Button>
            </Flex>
          </div>
        </Flex>
      </Card>
    </main>
  )
}
