'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useState, useRef } from 'react'

const PUBLIC_LINKS = [
  { href: '/', label: 'Home' },
  { href: '/about', label: 'About' },
  { href: '/features', label: 'Features' },
  { href: '/pricing', label: 'Pricing' },
]

const APP_LINKS = [
  { href: '/dashboard', label: 'Dashboard' },
  { href: '/wardrobe', label: 'Wardrobe' },
  { href: '/tryon', label: 'Try-On Studio' },
  { href: '/aura', label: 'Aura' },
  { href: '/profile', label: 'Profile' },
]

export default function AppNav() {
  const pathname = usePathname()
  const [theme, setTheme] = useState<'dark' | 'light'>(() => {
    if (typeof window === 'undefined') return 'dark'
    return localStorage.getItem('fitora-theme') === 'light' ? 'light' : 'dark'
  })
  const [menuOpen, setMenuOpen] = useState(false)
  const isInitialMount = useRef(true)

  useEffect(() => {
    if (isInitialMount.current) {
      isInitialMount.current = false
      return
    }
    localStorage.setItem('fitora-theme', theme)
    document.documentElement.classList.toggle('dark', theme === 'dark')
  }, [theme])

  const isActive = (href: string) =>
    pathname === href || pathname.startsWith(`${href}/`)

  const bg =
    theme === 'dark'
      ? 'bg-black/40 border-white/15'
      : 'bg-white/80 border-slate-300/80'

  const ghost =
    theme === 'dark'
      ? 'hover:bg-white/10'
      : 'hover:bg-slate-100'

  const activeLink = 'text-[#CA8A04]'
  const inactiveLink = theme === 'dark' ? 'text-slate-300 hover:text-white' : 'text-slate-600 hover:text-slate-900'

  return (
    <nav className="sticky top-0 z-50 px-4 pt-3 md:px-6">
      <div
        className={`mx-auto flex h-16 w-full max-w-7xl items-center justify-between rounded-2xl border px-4 backdrop-blur-xl transition-colors duration-300 ${bg}`}
      >
        {/* Logo */}
        <Link
          href="/"
          className={`text-sm font-bold tracking-[0.22em] ${
            theme === 'dark' ? 'text-white' : 'text-slate-900'
          }`}
        >
          FITORA
        </Link>

        {/* Desktop Links */}
        <div className="hidden items-center gap-1 lg:flex whitespace-nowrap">
          {PUBLIC_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`rounded-lg px-3.5 py-1.5 text-xs font-medium transition ${ghost} ${
                isActive(link.href) ? activeLink : inactiveLink
              }`}
            >
              {link.label}
            </Link>
          ))}
          {APP_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`rounded-lg px-3.5 py-1.5 text-xs font-medium transition ${ghost} ${
                isActive(link.href) ? activeLink : inactiveLink
              }`}
            >
              {link.label}
            </Link>
          ))}
        </div>

        {/* Right side */}
        <div className="flex items-center gap-2">
          <Link
            href="/login"
            className={`hidden h-9 items-center justify-center rounded-full border px-4 text-xs font-medium whitespace-nowrap transition lg:flex ${ghost} ${
              theme === 'dark' ? 'border-white/20 text-slate-200' : 'border-slate-300 text-slate-700'
            } ${isActive('/login') || isActive('/signup') ? 'text-[#CA8A04]' : ''}`}
          >
            Signup / Login
          </Link>

          <button
            type="button"
            onClick={() => setTheme((t) => (t === 'dark' ? 'light' : 'dark'))}
            className={`inline-flex h-9 w-9 items-center justify-center rounded-full border transition ${ghost} ${
              theme === 'dark' ? 'border-white/20' : 'border-slate-300'
            }`}
            aria-label="Toggle theme"
          >
            {theme === 'dark' ? '☾' : '☀'}
          </button>

          {/* Mobile hamburger */}
          <button
            type="button"
            onClick={() => setMenuOpen(!menuOpen)}
            className={`inline-flex h-9 w-9 items-center justify-center rounded-md lg:hidden ${ghost}`}
            aria-label="Toggle menu"
          >
            <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
              {menuOpen ? (
                <path d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile dropdown */}
      {menuOpen ? (
        <div
          className={`mx-auto mt-2 w-full max-w-7xl rounded-2xl border p-3 backdrop-blur-xl lg:hidden ${bg}`}
        >
          {[...PUBLIC_LINKS, ...APP_LINKS].map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className={`block rounded-lg px-3.5 py-2 text-sm transition ${ghost} ${
                isActive(link.href) ? activeLink : inactiveLink
              }`}
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="/login"
            onClick={() => setMenuOpen(false)}
            className={`block rounded-lg px-3.5 py-2 text-sm transition ${ghost} ${
              isActive('/login') || isActive('/signup') ? activeLink : inactiveLink
            }`}
          >
            Signup / Login
          </Link>
        </div>
      ) : null}
    </nav>
  )
}
