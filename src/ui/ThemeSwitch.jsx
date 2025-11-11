import React, { useEffect, useState } from 'react'

function getInitialTheme() {
  if (typeof window === 'undefined') return 'dark'
  const saved = localStorage.getItem('saa_theme')
  if (saved === 'light' || saved === 'dark') return saved
  const prefersLight = window.matchMedia && window.matchMedia('(prefers-color-scheme: light)').matches
  return prefersLight ? 'light' : 'dark'
}

export default function ThemeSwitch() {
  const [theme, setTheme] = useState(getInitialTheme())

  useEffect(() => {
    try { localStorage.setItem('saa_theme', theme) } catch {}
    const el = document.documentElement
    el.classList.remove('theme-light', 'theme-dark')
    el.classList.add(theme === 'light' ? 'theme-light' : 'theme-dark')
  }, [theme])

  const toggle = () => setTheme((t) => (t === 'light' ? 'dark' : 'light'))

  const isLight = theme === 'light'
  return (
    <div className="theme-switch">
      <button className="theme-chip" onClick={toggle} title="Toggle theme">
        {isLight ? (
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none"><path d="M12 4V2M12 22v-2M4 12H2m20 0h-2M5 5l-1.4-1.4M20.4 20.4 19 19M5 19l-1.4 1.4M20.4 3.6 19 5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round"/><circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="1.6"/></svg>
        ) : (
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79Z" stroke="currentColor" strokeWidth="1.6" fill="none"/></svg>
        )}
        <span style={{ fontWeight: 700 }}>{isLight ? 'Light' : 'Dark'}</span>
      </button>
    </div>
  )
}

