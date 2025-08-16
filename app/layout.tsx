
'use client'
import './globals.css'
import Link from 'next/link'
import { useEffect, useState } from 'react'

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const [dark, setDark] = useState<boolean>(false)

  useEffect(() => {
    const stored = typeof window !== 'undefined' ? localStorage.getItem('theme') : null
    if (stored === 'dark') {
      setDark(true); document.documentElement.classList.add('dark')
    } else if (stored === 'light') {
      setDark(false); document.documentElement.classList.remove('dark')
    } else {
      const prefers = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches
      setDark(prefers); document.documentElement.classList.toggle('dark', prefers)
    }
  }, [])

  function toggleTheme() {
    const next = !dark
    setDark(next)
    document.documentElement.classList.toggle('dark', next)
    localStorage.setItem('theme', next ? 'dark' : 'light')
  }

  return (
    <html lang="en">
      <body>
        <header className="border-b border-gray-200 dark:border-gray-800 bg-gray-50/70 dark:bg-gray-900/70 backdrop-blur">
          <div className="container py-4 flex items-center justify-between gap-4">
            <div>
              <h1 className="text-2xl font-bold">Connectiv</h1>
              <p className="text-sm text-gray-600 dark:text-gray-400">Where innovation takes place</p>
            </div>
            <nav className="flex items-center gap-3">
              <Link className="btn btn-ghost" href="/">Dialer</Link>
              <Link className="btn btn-ghost" href="/call-logs">Call Logs</Link>
              <Link className="btn btn-ghost" href="/recordings">Recordings</Link>
              <button onClick={toggleTheme} className="btn btn-primary">
                {dark ? 'Light Mode' : 'Dark Mode'}
              </button>
            </nav>
          </div>
        </header>
        <main className="container py-6">{children}</main>
      </body>
    </html>
  )
}
