import { Button, Dropdown } from 'antd'
import { Monitor, Moon, Sun } from 'lucide-react'
import type { ThemeMode } from '#/hooks/use-theme-mode'
import { useTheme } from '../integrations/theme-provider'

const THEME_OPTIONS = [
  {
    key: 'light',
    label: 'Light',
    icon: <Sun size={14} />,
  },
  {
    key: 'dark',
    label: 'Dark',
    icon: <Moon size={14} />,
  },
  {
    key: 'auto',
    label: 'System',
    icon: <Monitor size={14} />,
  },
]

const ICON_MAP: Record<ThemeMode, React.ReactNode> = {
  light: <Sun size={16} />,
  dark: <Moon size={16} />,
  auto: <Monitor size={16} />,
}

export default function ThemeToggle() {
  const { mode, setThemeMode } = useTheme()

  const menuItems = THEME_OPTIONS.map((opt) => ({
    ...opt,
    onClick: () => setThemeMode(opt.key as ThemeMode),
    style: {
      fontWeight: mode === opt.key ? 600 : 400,
      color: mode === opt.key ? '#6366f1' : undefined,
    },
  }))

  return (
    <Dropdown
      menu={{ items: menuItems, selectedKeys: [mode] }}
      trigger={['click']}
      placement="bottomRight"
    >
      <Button
        type="text"
        aria-label={`Theme: ${mode}. Click to change.`}
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          justifyContent: 'center',
          width: 34,
          height: 34,
          padding: 0,
          borderRadius: 8,
          color: 'var(--sea-ink)',
          border: '1px solid var(--chip-line)',
          backgroundColor: 'var(--chip-bg)',
        }}
      >
        {ICON_MAP[mode]}
      </Button>
    </Dropdown>
  )
}
