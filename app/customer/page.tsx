'use client'

import Link from 'next/link'
import { useEffect, useState } from 'react'
import AppNav from '@/components/layout/AppNav'

const ACTIONS = [
  { label: 'AI Try-On', href: '/tryon', desc: 'Preview outfits on yourself' },
  { label: 'Personal Stylist', href: '/stylist', desc: 'Chat for style advice' },
  { label: 'Product Library', href: '/product-library', desc: 'Browse curated collections' },
  { label: 'Your Wardrobe', href: '/profile', desc: 'Manage your items' },
]

export default function CustomerPage() {
  const [theme, setTheme] = useState<'dark' | 'light'>(() => {
    if (typeof window === 'undefined') return 'dark'
    return localStorage.getItem('fitora-theme') === 'light' ? 'light' : 'dark'
  })

  useEffect(() => {
    localStorage.setItem('fitora-theme', theme)
    document.documentElement.classList.toggle('dark', theme === 'dark')
  }, [theme])

  const cardBg =
    theme === 'dark'
      ? 'bg-white/8 border-white/15 hover:bg-white/12'
      : 'bg-white/95 border-slate-300/80 hover:bg-slate-50'

  const muted = theme === 'dark' ? 'text-slate-300' : 'text-slate-600'

  return (
    <main className={theme === 'dark'
      ? 'min-h-screen text-white bg-[radial-gradient(circle_at_20%_10%,rgba(56,189,248,0.20),transparent_38%),radial-gradient(circle_at_80%_85%,rgba(168,85,247,0.20),transparent_36%),linear-gradient(165deg,#070d1b_0%,#121b33_48%,#1f1a3a_100%)]'
      : 'min-h-screen text-slate-900 bg-[radial-gradient(circle_at_20%_10%,rgba(96,165,250,0.20),transparent_38%),radial-gradient(circle_at_80%_85%,rgba(196,181,253,0.35),transparent_36%),linear-gradient(165deg,#f8fafc_0%,#eef2ff_48%,#f5f3ff_100%)]'
    }>
      <AppNav />
      <div className="mx-auto w-full max-w-4xl px-4 pb-20 pt-10 md:px-8 md:pt-16">
        <div className="text-center">
          <h1 className="text-4xl font-semibold tracking-tight md:text-6xl">Welcome Back</h1>
          <p className={`mx-auto mt-4 max-w-xl text-lg ${muted}`}>
            Your AI fashion assistant is ready. What would you like to do today?
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2">
          {ACTIONS.map((action) => (
            <Link
              key={action.label}
              href={action.href}
              className={`rounded-2xl border p-6 transition ${cardBg}`}
            >
              <h3 className="text-lg font-semibold">{action.label}</h3>
              <p className={`mt-1 text-sm ${muted}`}>{action.desc}</p>
            </Link>
          ))}
        </div>

        <div className={`mt-10 rounded-2xl border p-8 ${cardBg}`}>
          <h2 className="text-xl font-semibold">Style Tip of the Day</h2>
          <p className={`mt-2 text-sm ${muted}`}>
            Layering textures (knit + leather, silk + denim) adds instant sophistication to any outfit.
            Try pairing a chunky knit sweater with a structured leather jacket today.
          </p>
        </div>
      </div>
    </main>
  )
}
