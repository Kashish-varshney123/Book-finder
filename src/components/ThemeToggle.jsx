import React, { useEffect, useState } from 'react'

export default function ThemeToggle() {
  const [isDark, setIsDark] = useState(() => {
    if (typeof window === 'undefined') return false
    const saved = localStorage.getItem('theme')
    if (saved) return saved === 'dark'
    return window.matchMedia('(prefers-color-scheme: dark)').matches
  })

  useEffect(() => {
    const root = document.documentElement
    if (isDark) {
      root.classList.add('dark')
      localStorage.setItem('theme', 'dark')
    } else {
      root.classList.remove('dark')
      localStorage.setItem('theme', 'light')
    }
  }, [isDark])

  return (
    <button
      type="button"
      onClick={() => setIsDark(v => !v)}
      className="btn btn-secondary h-9 px-3"
      aria-label="Toggle theme"
      title="Toggle theme"
    >
      {isDark ? (
        <span className="inline-flex items-center gap-2">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4"><path d="M21.64 13.65A9 9 0 1 1 10.35 2.36 7 7 0 0 0 21.64 13.65z"></path></svg>
          <span className="hidden sm:inline">Dark</span>
        </span>
      ) : (
        <span className="inline-flex items-center gap-2">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4"><path d="M6.76 4.84l-1.8-1.79-1.41 1.41 1.79 1.8 1.42-1.42zm10.45 12.02l1.79 1.8 1.41-1.41-1.8-1.79-1.4 1.4zM12 4V1h-0v3h0zm0 19v-3h0v3h0zm8-8h3v0h-3v0zM1 12h3v0H1v0zm3.22 6.36l-1.8 1.79 1.41 1.41 1.79-1.8-1.4-1.4zM18.36 5.64l1.79-1.8-1.41-1.41-1.8 1.79 1.42 1.42z"></path><circle cx="12" cy="12" r="5"></circle></svg>
          <span className="hidden sm:inline">Light</span>
        </span>
      )}
    </button>
  )
}
