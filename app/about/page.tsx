'use client'

import Link from 'next/link'
import { useEffect, useState } from 'react'
import AppNav from '@/components/layout/AppNav'

export default function AboutPage() {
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
      ? 'bg-black/30 border-white/15'
      : 'bg-white/95 border-slate-300/80'

  const muted = theme === 'dark' ? 'text-slate-300' : 'text-slate-600'

  return (
    <main className={theme === 'dark'
      ? 'min-h-screen text-white bg-[radial-gradient(circle_at_20%_10%,rgba(56,189,248,0.20),transparent_38%),radial-gradient(circle_at_80%_85%,rgba(168,85,247,0.20),transparent_36%),linear-gradient(165deg,#070d1b_0%,#121b33_48%,#1f1a3a_100%)]'
      : 'min-h-screen text-slate-900 bg-[radial-gradient(circle_at_20%_10%,rgba(96,165,250,0.20),transparent_38%),radial-gradient(circle_at_80%_85%,rgba(196,181,253,0.35),transparent_36%),linear-gradient(165deg,#f8fafc_0%,#eef2ff_48%,#f5f3ff_100%)]'
    }>
      <AppNav />
      <div className="mx-auto w-full max-w-4xl px-4 pb-20 pt-10 md:px-8 md:pt-16">
        <h1 className="text-4xl font-semibold tracking-tight md:text-6xl">About FITORA</h1>
        <p className={`mt-4 max-w-2xl text-lg ${muted}`}>
          AI fashion intelligence that knows you. Built for the modern wardrobe.
        </p>

        <div className={`mt-12 rounded-2xl border p-8 ${cardBg}`}>
          <h2 className="text-2xl font-semibold">Our Mission</h2>
          <p className={`mt-3 ${muted}`}>
            FITORA was born from a simple idea: every person deserves a personal stylist.
            We combine cutting-edge AI with an understanding of fashion, body types, and personal taste
            to deliver outfit recommendations that feel like they came from your best-dressed friend.
          </p>
        </div>

        <div className={`mt-6 rounded-2xl border p-8 ${cardBg}`}>
          <h2 className="text-2xl font-semibold">How It Works</h2>
          <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-3">
            {[
              { step: '1', title: 'Upload', desc: 'Snap a photo or upload your picture.' },
              { step: '2', title: 'Analyze', desc: 'Our AI studies your style, body type, and preferences.' },
              { step: '3', title: 'Style', desc: 'Get personalized outfit recommendations in seconds.' },
            ].map((item) => (
              <div key={item.step} className="rounded-xl border border-current/10 p-5">
                <span className="text-3xl font-bold text-[#CA8A04]">{item.step}</span>
                <h3 className="mt-2 font-semibold">{item.title}</h3>
                <p className={`mt-1 text-sm ${muted}`}>{item.desc}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-12 text-center">
          <Link
            href="/tryon"
            className="inline-flex h-12 items-center rounded-full bg-gradient-to-r from-[#CA8A04] to-[#FACC15] px-8 text-sm font-bold text-slate-950 transition hover:shadow-[0_0_26px_rgba(202,138,4,0.5)]"
          >
            Try It Now
          </Link>
          <Link href="/" className="ml-4 inline-flex h-12 items-center rounded-full border border-current/20 px-8 text-sm font-medium transition hover:bg-white/10">
            Back to Home
          </Link>
        </div>
      </div>
    </main>
  )
}
