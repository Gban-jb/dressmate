import { useEffect, useState } from 'react'
import { initThemeOnLoad, toggleTheme } from '../theme/theme'

export function ThemeToggle() {
  const [mode, setMode] = useState<'light' | 'dark'>('light')

  useEffect(() => {
    setMode(initThemeOnLoad())
  }, [])

  function onToggle() {
    const next = toggleTheme()
    setMode(next)
  }

  return (
    <button
      onClick={onToggle}
      aria-label="Toggle dark mode"
      className="inline-flex items-center justify-center rounded-md p-2 text-gray-600 ring-1 ring-gray-300 transition-colors hover:bg-gray-50 hover:text-gray-900"
    >
      {mode === 'dark' ? (
        // Sun icon
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5">
          <path d="M12 18a6 6 0 1 0 0-12 6 6 0 0 0 0 12Z" />
          <path fillRule="evenodd" d="M12 2.25a.75.75 0 0 1 .75.75v1.5a.75.75 0 0 1-1.5 0V3A.75.75 0 0 1 12 2.25Zm0 16.5a.75.75 0 0 1 .75.75v1.5a.75.75 0 0 1-1.5 0V19.5a.75.75 0 0 1 .75-.75Zm9-6a.75.75 0 0 1-.75.75h-1.5a.75.75 0 0 1 0-1.5H20.25a.75.75 0 0 1 .75.75ZM6 12a.75.75 0 0 1-.75.75H3.75a.75.75 0 0 1 0-1.5H5.25A.75.75 0 0 1 6 12Zm12.784 6.034a.75.75 0 0 1 0 1.06l-1.06 1.061a.75.75 0 1 1-1.06-1.061l1.06-1.06a.75.75 0 0 1 1.06 0ZM7.336 4.905a.75.75 0 0 1 0 1.06L6.276 7.027a.75.75 0 1 1-1.06-1.06l1.06-1.061a.75.75 0 0 1 1.06 0Zm10.327-1.061a.75.75 0 0 1 1.06 0l1.061 1.06a.75.75 0 1 1-1.06 1.061l-1.06-1.06a.75.75 0 0 1 0-1.061ZM4.784 17.966a.75.75 0 0 1 0 1.06l-1.06 1.061a.75.75 0 1 1-1.06-1.061l1.06-1.06a.75.75 0 0 1 1.06 0Z" clipRule="evenodd" />
        </svg>
      ) : (
        // Moon icon
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5">
          <path fillRule="evenodd" d="M9.528 1.718a.75.75 0 0 1 .162.819A8.25 8.25 0 0 0 20.25 12c0 4.556-3.694 8.25-8.25 8.25S3.75 16.556 3.75 12A8.25 8.25 0 0 1 11.463 2.4a.75.75 0 0 1 .819.162l.036.034.036.036.034.035.032.036.03.036.028.037.026.038.023.039.02.04.018.04.014.042.012.042.008.043.006.044.003.044v.045Z" clipRule="evenodd" />
        </svg>
      )}
    </button>
  )
}


