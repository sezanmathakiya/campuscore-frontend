import type { ResolvedTheme, Theme } from '@/types/theme'

export const THEME_STORAGE_KEY = 'campuscore-theme'
export const DEFAULT_THEME: Theme = 'system'
export const SYSTEM_THEME_QUERY = '(prefers-color-scheme: dark)'

export function isTheme(value: unknown): value is Theme {
  return value === 'light' || value === 'dark' || value === 'system'
}

export function getStoredTheme(): Theme {
  try {
    const stored = window.localStorage.getItem(THEME_STORAGE_KEY)

    return isTheme(stored) ? stored : DEFAULT_THEME
  } catch {
    return DEFAULT_THEME
  }
}

export function resolveTheme(theme: Theme): ResolvedTheme {
  if (theme !== 'system') {
    return theme
  }

  return window.matchMedia(SYSTEM_THEME_QUERY).matches
    ? 'dark'
    : 'light'
}

export function applyTheme(theme: ResolvedTheme): void {
  const root = document.documentElement

  root.classList.remove('light', 'dark')
  root.classList.add(theme)
  root.style.colorScheme = theme
}