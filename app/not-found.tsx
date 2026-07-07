'use client'

import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import { useEffect, useMemo, useState } from 'react'

type Theme = 'dark' | 'light'

export default function NotFoundPage() {
  const router = useRouter()
  const pathname = usePathname()

  const [theme, setTheme] = useState<Theme>('dark')
  const [referrer, setReferrer] = useState<string | null>(null)
  const attemptUrl = pathname || null

  // Hydrate theme and referrer client-side only to avoid mismatch
  useEffect(() => {
    const stored = localStorage.getItem('fitora_theme')
    if (stored === 'light') {
      setTheme('light')
    }
    setReferrer(document.referrer || null)
  }, [])

  // Persist theme changes
  useEffect(() => {
    localStorage.setItem('fitora_theme', theme)
  }, [theme])

  const palette = useMemo(
    () =>
      theme === 'dark'
        ? {
            page: 'text-white bg-[radial-gradient(circle_at_20%_10%,rgba(56,189,248,0.20),transparent_38%),radial-gradient(circle_at_80%_85%,rgba(168,85,247,0.20),transparent_36%),linear-gradient(165deg,#070d1b_0%,#121b33_48%,#1f1a3a_100%)]',
            shell: 'bg-white/10 border-white/15',
            card: 'bg-black/25 border-white/15',
            muted: 'text-slate-300',
            ghost: 'bg-white/8 border-white/20 hover:bg-white/14',
          }
        : {
            page: 'text-slate-900 bg-[radial-gradient(circle_at_20%_10%,rgba(96,165,250,0.20),transparent_38%),radial-gradient(circle_at_80%_85%,rgba(196,181,253,0.35),transparent_36%),linear-gradient(165deg,#f8fafc_0%,#eef2ff_48%,#f5f3ff_100%)]',
            shell: 'bg-white/85 border-slate-300/80',
            card: 'bg-white/95 border-slate-300/80',
            muted: 'text-slate-600',
            ghost: 'bg-white border-slate-300 hover:bg-slate-50',
          },
    [theme]
  )

  return (
    <main className={`min-h-screen ${palette.page}`}>
      <header className="px-4 pt-4 md:px-8">
        <div
          className={`mx-auto flex h-14 w-full max-w-6xl items-center justify-between rounded-2xl border px-4 backdrop-blur-xl md:px-6 ${palette.shell}`}
        >
          <Link href="/" className="text-sm font-semibold tracking-[0.18em]">
            FITORA
          </Link>
          <button
            type="button"
            onClick={() => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))}
            className={`inline-flex h-9 w-9 items-center justify-center rounded-full border text-sm ${palette.ghost} cursor-pointer`}
            aria-label="Toggle theme"
          >
            {theme === 'dark' ? '\u263E' : '\u2600'}
          </button>
        </div>
      </header>

      <section className="mx-auto flex min-h-[calc(100vh-5rem)] w-full max-w-4xl flex-col items-center justify-center px-4 py-10 text-center md:px-8">
        <div
          role="img"
          aria-label="Broken virtual mirror placeholder"
          className={`mb-6 flex h-36 w-36 items-center justify-center rounded-full border ${palette.card}`}
        >
          <svg className="h-14 w-14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
            <rect x="4" y="3" width="16" height="18" rx="2.5" />
            <path d="M8 7h8M9 11l2 2m0 0 2-2m-2 2v4" />
          </svg>
        </div>

        <p className="text-6xl font-semibold tracking-tight md:text-8xl">404</p>
        <h1 className="mt-2 text-2xl font-semibold tracking-tight md:text-4xl">Page Not Found</h1>
        <p className={`mt-3 max-w-2xl text-sm md:text-base ${palette.muted}`}>
          The page you&apos;re looking for doesn&apos;t exist. Don&apos;t worry, your fashion sense is still intact.
        </p>
        <p className={`mt-2 text-xs ${palette.muted}`}>Check the URL or try one of the links below.</p>

        {(attemptUrl || referrer) && (
          <div className={`mt-5 w-full max-w-2xl rounded-xl border p-3 text-left text-xs ${palette.card}`}>
            {attemptUrl ? <p className={palette.muted}>You were trying to reach: {attemptUrl}</p> : null}
            {referrer ? <p className={`mt-1 ${palette.muted}`}>You came from: {referrer}</p> : null}
            <p className={`mt-1 ${palette.muted}`}>Maybe you meant: /tryon or /pricing.</p>
          </div>
        )}

        <div className="mt-6 grid w-full max-w-3xl grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-4">
          <button
            type="button"
            onClick={() => router.push('/')}
            className="h-12 rounded-full bg-gradient-to-r from-indigo-400 via-violet-400 to-fuchsia-400 px-4 text-sm font-semibold text-slate-950 cursor-pointer"
          >
            Go to Home
          </button>
          <button
            type="button"
            onClick={() => router.push('/tryon')}
            className="h-12 rounded-full bg-gradient-to-r from-indigo-400 via-violet-400 to-fuchsia-400 px-4 text-sm font-semibold text-slate-950 cursor-pointer"
          >
            Try-On Studio
          </button>
          <button
            type="button"
            onClick={() => router.push('/pricing')}
            className="h-12 rounded-full bg-gradient-to-r from-indigo-400 via-violet-400 to-fuchsia-400 px-4 text-sm font-semibold text-slate-950 cursor-pointer"
          >
            View Pricing
          </button>
          <button
            type="button"
            onClick={() => router.push('/dashboard')}
            className={`h-12 rounded-full border px-4 text-sm cursor-pointer ${palette.ghost}`}
          >
            Back to Dashboard
          </button>
        </div>

        <p className={`mt-5 text-xs ${palette.muted}`}>Try-on your way back to the main page.</p>
      </section>
    </main>
  )
}
