'use client'

import Link from 'next/link'
import { useEffect, useState } from 'react'
import AppNav from '@/components/layout/AppNav'

const FEATURES = [
  {
    title: 'AI Virtual Try-On',
    description: 'See how any outfit looks on you before buying. Upload a photo and instantly preview clothing with realistic fit and drape.',
    icon: 'S1',
  },
  {
    title: 'Personal AI Stylist',
    description: 'Chat with your personal stylist powered by advanced AI. Get outfit advice, style tips, and wardrobe recommendations.',
    icon: 'S2',
  },
  {
    title: 'StyleDNA Quiz',
    description: 'Answer a few questions and unlock your unique fashion profile. Our AI learns your preferences for hyper-personalized picks.',
    icon: 'S3',
  },
  {
    title: 'Smart Wardrobe',
    description: 'Upload and organize your wardrobe. The AI suggests new combinations from clothes you already own.',
    icon: 'S4',
  },
  {
    title: 'Premium Product Library',
    description: 'Browse curated collections from top brands. Each product is AI-enriched with size guides, fabric info, and styling ideas.',
    icon: 'S5',
  },
  {
    title: 'GlowUp Intelligence',
    description: 'Weekly style insights based on your wardrobe, weather, and upcoming events. Never wonder what to wear again.',
    icon: 'S6',
  },
]

export default function FeaturesPage() {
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
      <div className="mx-auto w-full max-w-6xl px-4 pb-20 pt-10 md:px-8 md:pt-16">
        <div className="text-center">
          <h1 className="text-4xl font-semibold tracking-tight md:text-6xl">Features</h1>
          <p className={`mx-auto mt-4 max-w-2xl text-lg ${muted}`}>
            Everything you need to dress better, powered by AI.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((feature) => (
            <div
              key={feature.title}
              className={`rounded-2xl border p-6 transition hover:-translate-y-1 hover:shadow-[0_0_26px_rgba(202,138,4,0.15)] ${cardBg}`}
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-[#CA8A04] to-[#FACC15] text-sm font-bold text-slate-950">
                {feature.icon}
              </div>
              <h3 className="mt-4 text-lg font-semibold">{feature.title}</h3>
              <p className={`mt-2 text-sm leading-relaxed ${muted}`}>{feature.description}</p>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <Link
            href="/tryon"
            className="inline-flex h-12 items-center rounded-full bg-gradient-to-r from-[#CA8A04] to-[#FACC15] px-8 text-sm font-bold text-slate-950 transition hover:shadow-[0_0_26px_rgba(202,138,4,0.5)]"
          >
            Try It Free
          </Link>
          <Link
            href="/pricing"
            className="ml-4 inline-flex h-12 items-center rounded-full border border-current/20 px-8 text-sm font-medium transition hover:bg-white/10"
          >
            View Pricing
          </Link>
        </div>
      </div>
    </main>
  )
}
