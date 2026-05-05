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
  ChevronLeft,
  ChevronRight,
  LayoutDashboard,
  LogOut,
  PanelLeftClose,
  PanelLeftOpen,
  PiggyBank,
  Scale,
  Settings,
  Tag,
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

const { Sider, Content } = Layout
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

  const isDark = resolved === 'dark'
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
        key: '/categories',
        icon: <Tag size={18} />,
        label: 'Kategori',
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
      key: 'settings',
      icon: <Settings size={14} />,
      label: 'Pengaturan',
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
    if (currentPath.startsWith('/categories')) return 'Kategori'
    if (currentPath === '/reports/profit-loss') return 'Laporan Laba/Rugi'
    if (currentPath === '/reports/balance-sheet') return 'Laporan Neraca'
    if (currentPath === '/reports/cash-flow') return 'Laporan Arus Kas'
    if (currentPath.startsWith('/reports')) return 'Laporan'
    return 'Porken'
  }, [currentPath])

  return (
    <Layout style={{ minHeight: '100vh' }}>
      {/* ─── Glassmorphism Sidebar ─── */}
      <Sider
        trigger={null}
        collapsible
        collapsed={collapsed}
        width={256}
        collapsedWidth={72}
        className="dashboard-sidebar-glass"
        style={{
          overflow: 'auto',
          height: '100vh',
          position: 'fixed',
          insetInlineStart: 0,
          top: 0,
          bottom: 0,
          zIndex: 100,
          background: isDark ? 'rgba(15, 23, 42, 0.88)' : 'rgba(255, 255, 255, 0.88)',
          borderRight: isDark ? '1px solid rgba(255,255,255,0.06)' : '1px solid rgba(0,0,0,0.06)',
          boxShadow: isDark ? '4px 0 32px rgba(0,0,0,0.35)' : '4px 0 32px rgba(0,0,0,0.06)',
        }}
      >
        {/* Logo */}
        <div
          style={{
            height: 64,
            display: 'flex',
            alignItems: 'center',
            gap: 12,
            paddingInline: collapsed ? 0 : 20,
            justifyContent: collapsed ? 'center' : 'flex-start',
            borderBottom: isDark
              ? '1px solid rgba(255,255,255,0.06)'
              : '1px solid rgba(0,0,0,0.06)',
          }}
        >
          <div
            style={{
              width: 36,
              height: 36,
              borderRadius: 10,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              background: 'linear-gradient(135deg, #6366f1 0%, #818cf8 100%)',
              boxShadow: '0 4px 12px rgba(99,102,241,0.3)',
              flexShrink: 0,
            }}
          >
            <PiggyBank size={20} color="#fff" />
          </div>
          {!collapsed && (
            <Text
              strong
              style={{
                fontSize: 18,
                letterSpacing: '-0.02em',
                whiteSpace: 'nowrap',
                background: 'linear-gradient(135deg, #6366f1, #818cf8)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
              }}
            >
              Porken
            </Text>
          )}
        </div>

        {/* Menu */}
        <div style={{ padding: '12px 10px' }}>
          <Menu
            mode="inline"
            selectedKeys={selectedKeys}
            defaultOpenKeys={openKeys}
            items={menuItems}
            onClick={handleMenuClick}
            inlineIndent={12}
            style={{
              border: 'none',
              background: 'transparent',
            }}
            className="dashboard-menu"
          />
        </div>

        {/* Bottom: Collapse + User */}
        <div
          style={{
            position: 'absolute',
            bottom: 0,
            left: 0,
            right: 0,
            padding: '8px 12px 12px',
            borderTop: isDark ? '1px solid rgba(255,255,255,0.06)' : '1px solid rgba(0,0,0,0.06)',
          }}
        >
          <Button
            type="text"
            onClick={() => setCollapsed((prev) => !prev)}
            icon={collapsed ? <ChevronRight size={16} /> : <ChevronLeft size={16} />}
            style={{
              width: '100%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              marginBottom: 8,
              color: isDark ? '#64748b' : '#94a3b8',
              height: 32,
            }}
          />

          {collapsed ? (
            <div style={{ display: 'flex', justifyContent: 'center' }}>
              <Dropdown
                menu={{ items: userMenuItems, onClick: handleUserMenuClick }}
                trigger={['click']}
                placement="topRight"
              >
                <Avatar
                  size={36}
                  src={user.image}
                  style={{
                    backgroundColor: token.colorPrimary,
                    cursor: 'pointer',
                    flexShrink: 0,
                  }}
                >
                  {user.name?.charAt(0)?.toUpperCase() ?? 'U'}
                </Avatar>
              </Dropdown>
            </div>
          ) : (
            <Dropdown
              menu={{ items: userMenuItems, onClick: handleUserMenuClick }}
              trigger={['click']}
              placement="topRight"
            >
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 10,
                  padding: '8px 10px',
                  borderRadius: 12,
                  cursor: 'pointer',
                  transition: 'all 200ms ease',
                  background: isDark ? 'rgba(255,255,255,0.03)' : 'rgba(0,0,0,0.02)',
                }}
                className="dashboard-user-card"
              >
                <Avatar
                  size={36}
                  src={user.image}
                  style={{
                    backgroundColor: token.colorPrimary,
                    flexShrink: 0,
                  }}
                >
                  {user.name?.charAt(0)?.toUpperCase() ?? 'U'}
                </Avatar>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <Text
                    strong
                    style={{
                      fontSize: 13,
                      display: 'block',
                      whiteSpace: 'nowrap',
                      overflow: 'hidden',
                      textOverflow: 'ellipsis',
                      color: isDark ? '#f1f5f9' : '#1e293b',
                    }}
                  >
                    {user.name || 'User'}
                  </Text>
                  <Text
                    style={{
                      fontSize: 11,
                      display: 'block',
                      whiteSpace: 'nowrap',
                      overflow: 'hidden',
                      textOverflow: 'ellipsis',
                      color: isDark ? '#64748b' : '#94a3b8',
                    }}
                  >
                    {user.email}
                  </Text>
                </div>
              </div>
            </Dropdown>
          )}
        </div>
      </Sider>

      {/* ─── Main Layout ─── */}
      <Layout
        style={{
          marginInlineStart: collapsed ? 72 : 256,
          transition: 'margin-inline-start 300ms cubic-bezier(0.16, 1, 0.3, 1)',
          minHeight: '100vh',
        }}
      >
        {/* ─── Glass Header ─── */}
        <Layout.Header
          className="dashboard-header-glass"
          style={{
            position: 'sticky',
            top: 0,
            zIndex: 99,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            paddingInline: 24,
            height: 64,
            background: isDark ? 'rgba(15, 23, 42, 0.75)' : 'rgba(255, 255, 255, 0.75)',
            borderBottom: isDark
              ? '1px solid rgba(255,255,255,0.06)'
              : '1px solid rgba(0,0,0,0.06)',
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
            {collapsed && (
              <Dropdown
                menu={{ items: userMenuItems, onClick: handleUserMenuClick }}
                trigger={['click']}
                placement="bottomRight"
              >
                <Avatar
                  size={36}
                  src={user.image}
                  style={{ backgroundColor: token.colorPrimary, cursor: 'pointer' }}
                >
                  {user.name?.charAt(0)?.toUpperCase() ?? 'U'}
                </Avatar>
              </Dropdown>
            )}
          </div>
        </Layout.Header>

        <Content style={{ padding: 24 }}>
          <Outlet />
        </Content>
      </Layout>
    </Layout>
  )
}
