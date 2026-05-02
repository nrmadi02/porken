import { createContext, useContext, useMemo } from 'react'
import { useThemeMode } from '#/hooks/use-theme-mode'
import type { ThemeMode } from '#/hooks/use-theme-mode'
import { antdDarkTheme, antdLightTheme } from '#/lib/antd-theme'

interface ThemeContextValue {
  mode: ThemeMode
  resolved: 'light' | 'dark'
  cycleMode: () => void
  setThemeMode: (mode: ThemeMode) => void
  antdThemeConfig: typeof antdLightTheme
}

const ThemeContext = createContext<ThemeContextValue | null>(null)

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const { mode, resolved, cycleMode, setThemeMode } = useThemeMode()

  const antdThemeConfig = useMemo(
    () => (resolved === 'dark' ? antdDarkTheme : antdLightTheme),
    [resolved],
  )

  const value = useMemo(
    () => ({ mode, resolved, cycleMode, setThemeMode, antdThemeConfig }),
    [mode, resolved, cycleMode, setThemeMode, antdThemeConfig],
  )

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
}

export function useTheme() {
  const ctx = useContext(ThemeContext)
  if (!ctx) throw new Error('useTheme must be used within ThemeProvider')
  return ctx
}
