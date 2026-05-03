import { Link, useNavigate } from '@tanstack/react-router'
import { Avatar, Button, Dropdown, Flex, Typography } from 'antd'
import { LayoutDashboard, LogOut, User } from 'lucide-react'
import { useTheme } from '#/integrations/theme-provider'
import { authClient } from '#/lib/auth-client'

export default function BetterAuthHeader() {
  const { data: session, isPending } = authClient.useSession()
  const { resolved } = useTheme()
  const navigate = useNavigate()

  if (isPending) {
    return (
      <Avatar
        size={32}
        style={{
          backgroundColor: resolved === 'dark' ? 'var(--line)' : 'var(--chip-bg)',
          border: '1px solid var(--chip-line)',
        }}
      />
    )
  }

  if (session?.user) {
    const menuItems = [
      {
        key: 'user-info',
        label: (
          <Flex vertical gap={2}>
            <Typography.Text strong style={{ fontSize: 13 }}>
              {session.user.name || 'User'}
            </Typography.Text>
            <Typography.Text type="secondary" style={{ fontSize: 12 }}>
              {session.user.email}
            </Typography.Text>
          </Flex>
        ),
        disabled: true,
      },
      { type: 'divider' as const },
      {
        key: 'dashboard',
        label: 'Dashboard',
        icon: <LayoutDashboard size={14} />,
        onClick: () => {
          void navigate({ to: '/dashboard' })
        },
      },
      {
        key: 'sign-out',
        label: 'Sign out',
        icon: <LogOut size={14} />,
        danger: true,
        onClick: () => {
          void authClient.signOut()
        },
      },
    ]

    return (
      <Dropdown menu={{ items: menuItems }} trigger={['click']} placement="bottomRight">
        <Button
          type="text"
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 8,
            padding: '4px 8px',
            height: 'auto',
            borderRadius: 8,
            color: 'var(--sea-ink)',
          }}
        >
          {session.user.image ? (
            <Avatar
              size={28}
              src={session.user.image}
              style={{ border: '1px solid var(--chip-line)' }}
            />
          ) : (
            <Avatar
              size={28}
              icon={<User size={14} />}
              style={{
                backgroundColor:
                  resolved === 'dark' ? 'rgba(99,102,241,0.2)' : 'rgba(99,102,241,0.1)',
                color: '#6366f1',
                border: '1px solid var(--chip-line)',
              }}
            />
          )}
          <span className="hidden sm:inline" style={{ fontSize: 13, fontWeight: 500 }}>
            {session.user.name?.split(' ')[0] || 'User'}
          </span>
        </Button>
      </Dropdown>
    )
  }

  return (
    <Link
      to="/auth/login"
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        height: 32,
        padding: '0 16px',
        fontSize: 13,
        fontWeight: 500,
        color: 'var(--sea-ink)',
        backgroundColor: 'var(--chip-bg)',
        border: '1px solid var(--chip-line)',
        borderRadius: 8,
        textDecoration: 'none',
        transition: 'background-color 180ms ease, border-color 180ms ease',
      }}
    >
      Login
    </Link>
  )
}
