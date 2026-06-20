'use client'

import Link from 'next/link'
import { useEffect, useState } from 'react'
import AppNav from '@/components/layout/AppNav'

export default function SellerPage() {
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
      ? 'bg-white/8 border-white/15'
      : 'bg-white/95 border-slate-300/80'

  const muted = theme === 'dark' ? 'text-slate-300' : 'text-slate-600'

  const benefits = [
    'Increase try-on conversion by up to 40%',
    'Reduce return rates with AI fit recommendations',
    'Embed our widget on any e-commerce store',
    'Get detailed analytics and customer insights',
    'Custom API integration for enterprise',
  ]

  return (
    <main className={theme === 'dark'
      ? 'min-h-screen text-white bg-[radial-gradient(circle_at_20%_10%,rgba(56,189,248,0.20),transparent_38%),radial-gradient(circle_at_80%_85%,rgba(168,85,247,0.20),transparent_36%),linear-gradient(165deg,#070d1b_0%,#121b33_48%,#1f1a3a_100%)]'
      : 'min-h-screen text-slate-900 bg-[radial-gradient(circle_at_20%_10%,rgba(96,165,250,0.20),transparent_38%),radial-gradient(circle_at_80%_85%,rgba(196,181,253,0.35),transparent_36%),linear-gradient(165deg,#f8fafc_0%,#eef2ff_48%,#f5f3ff_100%)]'
    }>
      <AppNav />
      <div className="mx-auto w-full max-w-5xl px-4 pb-20 pt-10 md:px-8 md:pt-16">
        <div className="text-center">
          <h1 className="text-4xl font-semibold tracking-tight md:text-6xl">For Sellers</h1>
          <p className={`mx-auto mt-4 max-w-2xl text-lg ${muted}`}>
            Boost sales and reduce returns with AI-powered virtual try-on for your e-commerce store.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
          <div className={`rounded-2xl border p-8 ${cardBg}`}>
            <h2 className="text-2xl font-semibold">Why Partner With Us?</h2>
            <ul className="mt-6 space-y-3">
              {benefits.map((b) => (
                <li key={b} className="flex items-start gap-3 text-sm">
                  <svg className="mt-0.5 h-5 w-5 shrink-0 text-[#CA8A04]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="m5 13 4 4L19 7" />
                  </svg>
                  <span>{b}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className={`rounded-2xl border p-8 ${cardBg}`}>
            <h2 className="text-2xl font-semibold">Seller Dashboard</h2>
            <p className={`mt-3 ${muted}`}>
              Track try-ons, conversion rates, and revenue in real time. Manage your product catalog,
              view customer insights, and optimize your inventory based on AI-driven analytics.
            </p>
            <div className="mt-6 space-y-2">
              <Link
                href="/dashboard"
                className="inline-flex h-12 w-full items-center justify-center rounded-full bg-gradient-to-r from-[#CA8A04] to-[#FACC15] text-sm font-bold text-slate-950 transition hover:shadow-[0_0_26px_rgba(202,138,4,0.5)]"
              >
                Go to Dashboard
              </Link>
              <Link
                href="/pricing"
                className="inline-flex h-12 w-full items-center justify-center rounded-full border border-current/20 text-sm font-medium transition hover:bg-white/10"
              >
                View Pricing
              </Link>
            </div>
          </div>
        </div>
      </div>
    </main>
  )
}
