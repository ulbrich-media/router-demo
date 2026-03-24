import { useState } from 'react'

// --- Slow Mode ---

const STORAGE_KEY = 'slowMode'

export function getSlowMode(): boolean {
  return localStorage.getItem(STORAGE_KEY) === 'true'
}

export function setSlowMode(value: boolean): void {
  localStorage.setItem(STORAGE_KEY, String(value))
}

export function useSlowMode() {
  const [slowMode, setSlowModeState] = useState<boolean>(getSlowMode)

  function toggle(value: boolean) {
    setSlowMode(value)
    setSlowModeState(value)
  }

  return [slowMode, toggle] as const
}

// --- Theme ---

export const THEMES = ['light', 'dark'] as const

export type Theme = (typeof THEMES)[number]

const THEME_STORAGE_KEY = 'theme'
const DEFAULT_THEME: Theme = 'light'

export function getTheme(): Theme {
  const stored = localStorage.getItem(THEME_STORAGE_KEY)
  return (THEMES as readonly string[]).includes(stored ?? '')
    ? (stored as Theme)
    : DEFAULT_THEME
}

export function applyTheme(theme: Theme): void {
  document.documentElement.setAttribute('data-theme', theme)
  localStorage.setItem(THEME_STORAGE_KEY, theme)
}

export function useTheme() {
  const [theme, setThemeState] = useState<Theme>(getTheme)

  function setTheme(value: Theme) {
    applyTheme(value)
    setThemeState(value)
  }

  return [theme, setTheme] as const
}
