import { useCallback, useEffect, useState } from 'react'

export type ThemeMode = 'light' | 'dark' | 'auto'

function getInitialMode(): ThemeMode {
  if (typeof window === 'undefined') return 'auto'
  const stored = window.localStorage.getItem('theme')
  if (stored === 'light' || stored === 'dark' || stored === 'auto') return stored
  return 'auto'
}

function resolveMode(mode: ThemeMode): 'light' | 'dark' {
  if (typeof window === 'undefined') return 'light'
  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches
  return mode === 'auto' ? (prefersDark ? 'dark' : 'light') : mode
}

function applyTheme(mode: ThemeMode) {
  const resolved = resolveMode(mode)
  const root = document.documentElement
  root.classList.remove('light', 'dark')
  root.classList.add(resolved)
  if (mode === 'auto') {
    root.removeAttribute('data-theme')
  } else {
    root.setAttribute('data-theme', mode)
  }
  root.style.colorScheme = resolved
}

export function useThemeMode() {
  const [mode, setMode] = useState<ThemeMode>(getInitialMode)
  const [resolved, setResolved] = useState<'light' | 'dark'>(() => resolveMode(mode))

  useEffect(() => {
    applyTheme(mode)
    setResolved(resolveMode(mode))
  }, [mode])

  // Listen for system theme changes when in auto mode
  useEffect(() => {
    if (mode !== 'auto') return
    const media = window.matchMedia('(prefers-color-scheme: dark)')
    const onChange = () => {
      applyTheme('auto')
      setResolved(resolveMode('auto'))
    }
    media.addEventListener('change', onChange)
    return () => media.removeEventListener('change', onChange)
  }, [mode])

  const cycleMode = useCallback(() => {
    setMode((prev) => {
      const next: ThemeMode = prev === 'light' ? 'dark' : prev === 'dark' ? 'auto' : 'light'
      window.localStorage.setItem('theme', next)
      return next
    })
  }, [])

  const setThemeMode = useCallback((newMode: ThemeMode) => {
    setMode(newMode)
    window.localStorage.setItem('theme', newMode)
  }, [])

  return { mode, resolved, cycleMode, setThemeMode }
}
