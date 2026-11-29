import { useEffect, useState } from 'react'
import { Moon, Sun } from 'lucide-react'

export default function ThemeToggle() {
  const [light, setLight] = useState(() => document.documentElement.classList.contains('light'))

  useEffect(() => {
    document.documentElement.classList.toggle('light', light)
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', light ? '#f7f6f3' : '#0b0b12')
  }, [light])

  return (
    <button
      type="button"
      onClick={() => {
        setLight((v) => {
          localStorage.setItem('theme', v ? 'dark' : 'light')
          return !v
        })
      }}
      aria-label={light ? 'Switch to dark theme' : 'Switch to light theme'}
      className="grid size-9 place-items-center rounded-full text-muted transition hover:bg-surface-strong hover:text-fg"
    >
      {light ? <Moon size={17} /> : <Sun size={17} />}
    </button>
  )
}
