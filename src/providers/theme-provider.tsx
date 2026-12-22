import {
  useCallback,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react'

import {
  applyTheme,
  getStoredTheme,
  resolveTheme,
  SYSTEM_THEME_QUERY,
  THEME_STORAGE_KEY,
} from '@/config/theme'

import { ThemeContext } from './theme-context'

import type {
  Theme,
  ResolvedTheme,
} from '@/types/theme'

interface ThemeProviderProps {
  children: ReactNode
}

export function ThemeProvider({
  children,
}: ThemeProviderProps) {
  const [theme, setThemeState] =
    useState<Theme>(getStoredTheme)

  const [resolvedTheme, setResolvedTheme] =
    useState<ResolvedTheme>(() =>
      resolveTheme(getStoredTheme()),
    )

  const setTheme = useCallback((nextTheme: Theme) => {
    setThemeState(nextTheme)

    const nextResolved = resolveTheme(nextTheme)

    applyTheme(nextResolved)
    setResolvedTheme(nextResolved)

    try {
      window.localStorage.setItem(
        THEME_STORAGE_KEY,
        nextTheme,
      )
    } catch {
      // Theme remains functional when storage is unavailable.
    }
  }, [])

  useEffect(() => {
    const media = window.matchMedia(SYSTEM_THEME_QUERY)

    const updateTheme = () => {
      const nextResolved = resolveTheme(theme)

      applyTheme(nextResolved)
      setResolvedTheme(nextResolved)
    }

    updateTheme()

    if (theme === 'system') {
      media.addEventListener('change', updateTheme)
    }

    return () => {
      media.removeEventListener('change', updateTheme)
    }
  }, [theme])

  const value = useMemo(
    () => ({
      theme,
      resolvedTheme,
      setTheme,
    }),
    [theme, resolvedTheme, setTheme],
  )

  return (
    <ThemeContext.Provider value={value}>
      {children}
    </ThemeContext.Provider>
  )
}