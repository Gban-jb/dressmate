export type Theme = 'light' | 'dark'

const STORAGE_KEY = 'dressmate:theme'

export function getStoredTheme(): Theme | null {
  try {
    const v = localStorage.getItem(STORAGE_KEY)
    if (v === 'light' || v === 'dark') return v
    return null
  } catch {
    return null
  }
}

export function applyThemeToDocument(theme: Theme) {
  const root = document.documentElement
  if (theme === 'dark') {
    root.classList.add('dark')
  } else {
    root.classList.remove('dark')
  }
}

export function initThemeOnLoad() {
  const stored = getStoredTheme()
  if (stored) {
    applyThemeToDocument(stored)
    return stored
  }
  // Fallback to media query
  const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches
  const initial: Theme = prefersDark ? 'dark' : 'light'
  applyThemeToDocument(initial)
  return initial
}

export function setTheme(theme: Theme) {
  try {
    localStorage.setItem(STORAGE_KEY, theme)
  } catch {}
  applyThemeToDocument(theme)
}

export function toggleTheme(): Theme {
  const isDark = document.documentElement.classList.contains('dark')
  const next: Theme = isDark ? 'light' : 'dark'
  setTheme(next)
  return next
}


