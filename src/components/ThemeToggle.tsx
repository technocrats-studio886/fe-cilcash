import { useEffect, useState } from 'react'
import { Sun, Moon, Monitor } from 'lucide-react'

type Theme = 'light' | 'dark' | 'auto'

function resolveTheme(mode: Theme): 'light' | 'dark' {
  if (mode !== 'auto') return mode
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
}

function applyTheme(mode: Theme) {
  const resolved = resolveTheme(mode)
  const root = document.documentElement
  root.classList.remove('light', 'dark')
  root.classList.add(resolved)
  if (mode === 'auto') {
    root.removeAttribute('data-theme')
  } else {
    root.setAttribute('data-theme', mode)
  }
  root.style.colorScheme = resolved
  localStorage.setItem('theme', mode)
}

export default function ThemeToggle() {
  const [mode, setMode] = useState<Theme>('auto')

  useEffect(() => {
    const stored = localStorage.getItem('theme') as Theme | null
    if (stored === 'light' || stored === 'dark' || stored === 'auto') {
      setMode(stored)
    }
  }, [])

  const cycle = () => {
    const next: Theme = mode === 'auto' ? 'light' : mode === 'light' ? 'dark' : 'auto'
    setMode(next)
    applyTheme(next)
  }

  const Icon = mode === 'light' ? Sun : mode === 'dark' ? Moon : Monitor

  return (
    <button
      className="theme-toggle"
      onClick={cycle}
      aria-label={`Current theme: ${mode}. Click to cycle.`}
      title={`Theme: ${mode}`}
    >
      <Icon size={16} />
    </button>
  )
}
