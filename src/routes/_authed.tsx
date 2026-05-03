import {
  Outlet,
  createFileRoute,
  redirect,
  useNavigate,
  useRouterState,
} from '@tanstack/react-router'
import { Avatar, Button, Dropdown, Layout, Menu, Typography, theme } from 'antd'
import { App as AntdApp } from 'antd'
import {
  ArrowLeftRight,
  BarChart3,
  BookOpen,
  LayoutDashboard,
  LogOut,
  PanelLeftClose,
  PanelLeftOpen,
  Scale,
  TrendingUp,
  User,
  Users,
  Wallet,
} from 'lucide-react'
import { useMemo, useState } from 'react'
import ThemeToggle from '#/components/ThemeToggle'
import { useTheme } from '#/integrations/theme-provider'
import { authClient } from '#/lib/auth-client'
import { getCurrentUser } from '#/lib/auth-guard'

const { Header, Sider, Content } = Layout
const { Text } = Typography

export const Route = createFileRoute('/_authed')({
  beforeLoad: async ({ location }) => {
    const user = await getCurrentUser()

    if (!user) {
      throw redirect({
        to: '/auth/login',
        search: { redirect: location.href },
      })
    }

    return { user }
  },
  component: AuthedLayout,
})

function AuthedLayout() {
  const [collapsed, setCollapsed] = useState(false)
  const navigate = useNavigate()
  const routerState = useRouterState()
  const { resolved } = useTheme()
  const { token } = theme.useToken()
  const { message } = AntdApp.useApp()
  const { user } = Route.useRouteContext()

  const currentPath = routerState.location.pathname

  const menuItems = useMemo(
    () => [
      {
        key: '/dashboard',
        icon: <LayoutDashboard size={18} />,
        label: 'Dashboard',
      },
      {
        key: '/transactions',
        icon: <ArrowLeftRight size={18} />,
        label: 'Transaksi',
      },
      {
        key: '/accounts',
        icon: <BookOpen size={18} />,
        label: 'Akun/COA',
      },
      {
        key: '/contacts',
        icon: <Users size={18} />,
        label: 'Kontak',
      },
      {
        key: 'reports',
        icon: <BarChart3 size={18} />,
        label: 'Laporan',
        children: [
          {
            key: '/reports/profit-loss',
            icon: <TrendingUp size={16} />,
            label: 'Laba/Rugi',
          },
          {
            key: '/reports/balance-sheet',
            icon: <Scale size={16} />,
            label: 'Neraca',
          },
          {
            key: '/reports/cash-flow',
            icon: <Wallet size={16} />,
            label: 'Arus Kas',
          },
        ],
      },
    ],
    [],
  )

  const selectedKeys = useMemo(() => {
    const allRouteKeys = menuItems.flatMap((item) => {
      if ('children' in item && item.children) {
        return item.children.map((child) => child.key)
      }
      return [item.key]
    })

    const matches = allRouteKeys
      .filter((key): key is string => typeof key === 'string' && currentPath.startsWith(key))
      .sort((a, b) => b.length - a.length)

    return matches.length > 0 ? [matches[0]] : ['/dashboard']
  }, [currentPath, menuItems])

  const openKeys = useMemo(
    () => (currentPath.startsWith('/reports') ? ['reports'] : []),
    [currentPath],
  )

  const handleMenuClick = (info: { key: string }) => {
    if (info.key.startsWith('/')) {
      navigate({ to: info.key })
    }
  }

  const handleSignOut = async () => {
    await authClient.signOut()
    message.success('Berhasil keluar')
    navigate({ to: '/auth/login' })
  }

  const userMenuItems = [
    {
      key: 'profile',
      icon: <User size={14} />,
      label: 'Profil',
    },
    {
      type: 'divider' as const,
    },
    {
      key: 'signout',
      icon: <LogOut size={14} />,
      label: 'Keluar',
      danger: true,
    },
  ]

  const handleUserMenuClick = (info: { key: string }) => {
    if (info.key === 'signout') {
      handleSignOut()
    }
  }

  const pageTitle = useMemo(() => {
    if (currentPath === '/dashboard') return 'Dashboard'
    if (currentPath.startsWith('/transactions')) return 'Transaksi'
    if (currentPath.startsWith('/accounts')) return 'Akun / COA'
    if (currentPath.startsWith('/contacts')) return 'Kontak'
    if (currentPath === '/reports/profit-loss') return 'Laporan Laba/Rugi'
    if (currentPath === '/reports/balance-sheet') return 'Laporan Neraca'
    if (currentPath === '/reports/cash-flow') return 'Laporan Arus Kas'
    if (currentPath.startsWith('/reports')) return 'Laporan'
    return 'Porken'
  }, [currentPath])

  return (
    <Layout style={{ minHeight: '100vh' }}>
      <Sider
        collapsible
        collapsed={collapsed}
        onCollapse={setCollapsed}
        trigger={null}
        width={240}
        collapsedWidth={72}
        style={{
          overflow: 'auto',
          height: '100vh',
          position: 'fixed',
          insetInlineStart: 0,
          top: 0,
          bottom: 0,
          zIndex: 100,
          background: resolved === 'dark' ? '#0f172a' : '#1e293b',
          borderInlineEnd: '1px solid rgba(255,255,255,0.08)',
        }}
      >
        <div
          style={{
            height: 64,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 10,
            paddingInline: 16,
            borderBottom: '1px solid rgba(255,255,255,0.08)',
          }}
        >
          <span style={{ fontSize: 22, lineHeight: 1 }}>💰</span>
          {!collapsed && (
            <Text
              strong
              style={{
                color: '#f1f5f9',
                fontSize: 18,
                letterSpacing: '-0.02em',
                whiteSpace: 'nowrap',
              }}
            >
              Porken
            </Text>
          )}
        </div>

        <Menu
          theme="dark"
          mode="inline"
          selectedKeys={selectedKeys}
          defaultOpenKeys={openKeys}
          items={menuItems}
          onClick={handleMenuClick}
          style={{
            borderInlineEnd: 'none',
            background: 'transparent',
            marginTop: 8,
          }}
        />
      </Sider>

      <Layout
        style={{
          marginInlineStart: collapsed ? 72 : 240,
          transition: 'margin-inline-start 200ms ease',
          minHeight: '100vh',
        }}
      >
        <Header
          style={{
            position: 'sticky',
            top: 0,
            zIndex: 99,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            paddingInline: 24,
            height: 64,
            background: token.colorBgContainer,
            borderBottom: `1px solid ${token.colorBorderSecondary}`,
            boxShadow: token.boxShadow,
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
            <Button
              type="text"
              onClick={() => setCollapsed((prev) => !prev)}
              icon={collapsed ? <PanelLeftOpen size={18} /> : <PanelLeftClose size={18} />}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                width: 36,
                height: 36,
              }}
            />
            <Typography.Title level={4} style={{ margin: 0 }}>
              {pageTitle}
            </Typography.Title>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <ThemeToggle />
            <Dropdown
              menu={{ items: userMenuItems, onClick: handleUserMenuClick }}
              trigger={['click']}
              placement="bottomRight"
            >
              <Button
                type="text"
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 8,
                  height: 40,
                  paddingInline: 8,
                  borderRadius: 8,
                }}
              >
                <Avatar
                  size={30}
                  src={user.image}
                  style={{ backgroundColor: token.colorPrimary, flexShrink: 0 }}
                >
                  {user.name?.charAt(0)?.toUpperCase() ?? 'U'}
                </Avatar>
                <Text style={{ maxWidth: 120 }} ellipsis>
                  {user.name}
                </Text>
              </Button>
            </Dropdown>
          </div>
        </Header>

        <Content style={{ padding: 24 }}>
          <Outlet />
        </Content>
      </Layout>
    </Layout>
  )
}
