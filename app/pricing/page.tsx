'use client'

import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { FormEvent, useEffect, useMemo, useState } from 'react'
import AppNav from '@/components/layout/AppNav'

type Theme = 'dark' | 'light'
type PlanKey = 'free' | 'pro' | 'b2b'

type B2BForm = {
  companyName: string
  email: string
  phone: string
  monthlyVolume: string
  websiteUrl: string
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

const PLAN_FEATURES: Record<PlanKey, string[]> = {
  free: [
    '5 try-ons per day',
    '720p output quality',
    'Basic outfit library access',
    'Standard processing queue',
    'Community support',
    'Ads shown in studio',
  ],
  pro: [
    'Unlimited try-ons',
    '1080p HD outputs',
    'No ads in try-on studio',
    'Priority support',
    'Faster generation queue',
    'Advanced fit scoring',
    'Saved outfit presets',
  ],
  b2b: [
    'Custom API integration',
    'Embedded try-on widget',
    'Dedicated onboarding',
    '2% revenue share plan',
    'SLA-backed uptime',
    'Team collaboration seats',
    'Advanced analytics dashboard',
  ],
}

const initialB2BForm: B2BForm = {
  companyName: '',
  email: '',
  phone: '',
  monthlyVolume: '',
  websiteUrl: '',
}

export default function PricingPage() {
  const router = useRouter()

  const [theme, setTheme] = useState<Theme>(() => {
    if (typeof window === 'undefined') return 'dark'
    const stored = localStorage.getItem('fitora_theme')
    return stored === 'light' ? 'light' : 'dark'
  })

  const [activePlan, setActivePlan] = useState<PlanKey>(() => {
    if (typeof window === 'undefined') return 'free'
    const savedPlan = localStorage.getItem('fitora_plan')
    if (savedPlan === 'pro' || savedPlan === 'b2b') return savedPlan
    return 'free'
  })

  const [loggedIn] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false
    return Boolean(localStorage.getItem('fitora_token'))
  })

  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [success, setSuccess] = useState<string | null>(null)
  const [showB2BForm, setShowB2BForm] = useState(false)
  const [b2bForm, setB2bForm] = useState<B2BForm>(initialB2BForm)
  const [b2bErrors, setB2bErrors] = useState<Partial<B2BForm>>({})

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
            buttonGhost: 'bg-white/8 border-white/20 hover:bg-white/15',
            input: 'bg-white/8 border-white/20 placeholder:text-slate-300 text-white',
          }
        : {
            page: 'text-slate-900 bg-[radial-gradient(circle_at_20%_10%,rgba(96,165,250,0.20),transparent_38%),radial-gradient(circle_at_80%_85%,rgba(196,181,253,0.35),transparent_36%),linear-gradient(165deg,#f8fafc_0%,#eef2ff_48%,#f5f3ff_100%)]',
            shell: 'bg-white/85 border-slate-300/80',
            card: 'bg-white/95 border-slate-300/80',
            muted: 'text-slate-600',
            buttonGhost: 'bg-white border-slate-300 hover:bg-slate-50',
            input: 'bg-white border-slate-300 placeholder:text-slate-400 text-slate-900',
          },
    [theme]
  )

  function resetNotices() {
    setError(null)
    setSuccess(null)
  }

  function handleStartFree() {
    resetNotices()
    if (loggedIn) router.push('/tryon')
    else router.push('/login?next=/tryon')
  }

  function handleProAction() {
    resetNotices()
    if (!loggedIn) {
      router.push('/login?next=/billing')
      return
    }

    if (activePlan === 'pro') {
      setSuccess("You're on Pro. You can manage your subscription anytime.")
      router.push('/billing')
      return
    }

    router.push('/billing')
  }

  function openB2BForm() {
    resetNotices()
    setShowB2BForm(true)
  }

  function validateB2BForm(): Partial<B2BForm> {
    const nextErrors: Partial<B2BForm> = {}

    if (!b2bForm.companyName.trim()) nextErrors.companyName = 'Company name is required.'
    if (!b2bForm.email.trim()) nextErrors.email = 'Email is required.'
    else if (!EMAIL_REGEX.test(b2bForm.email.trim())) nextErrors.email = 'Invalid email format.'
    if (!b2bForm.phone.trim()) nextErrors.phone = 'Phone is required.'

    return nextErrors
  }

  async function submitB2BForm(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    resetNotices()

    const nextErrors = validateB2BForm()
    setB2bErrors(nextErrors)
    if (Object.keys(nextErrors).length > 0) return

    setLoading(true)
    try {
      const response = await fetch('/api/b2b/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          company_name: b2bForm.companyName.trim(),
          email: b2bForm.email.trim(),
          phone: b2bForm.phone.trim(),
          monthly_try_on_volume: b2bForm.monthlyVolume.trim(),
          website_url: b2bForm.websiteUrl.trim(),
        }),
      })

      if (!response.ok) {
        setError('Failed to send. Please try again.')
        return
      }

      setSuccess('Thank you. Our team will contact you soon.')
      setB2bForm(initialB2BForm)
      setB2bErrors({})
      setShowB2BForm(false)
      setActivePlan('b2b')
    } catch {
      setError('Network error. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <main className={`min-h-screen ${palette.page}`}>
      <AppNav />

      <div className="mx-auto w-full max-w-7xl px-4 pb-10 pt-8 md:px-8 md:pt-12">
        <section className="text-center">
          <h1 className="text-3xl font-semibold tracking-tight md:text-5xl">Pricing Plans</h1>
          <p className={`mx-auto mt-3 max-w-2xl text-sm md:text-base ${palette.muted}`}>
            Choose the right plan for your style and scale.
          </p>
        </section>

        {error ? (
          <p className="mx-auto mt-5 max-w-4xl rounded-xl border border-red-300/40 bg-red-500/10 px-3 py-2 text-sm text-red-200">
            {error}
          </p>
        ) : null}
        {success ? (
          <p className="mx-auto mt-5 max-w-4xl rounded-xl border border-emerald-300/40 bg-emerald-500/10 px-3 py-2 text-sm text-emerald-200">
            {success}
          </p>
        ) : null}

        <section className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
          <article className={`rounded-2xl border p-6 backdrop-blur-xl ${palette.card}`}>
            <h2 className="text-2xl font-semibold">Free</h2>
            <p className="mt-2 text-3xl font-semibold">Rs 0<span className={`text-sm font-normal ${palette.muted}`}> / month</span></p>
            <ul className={`mt-4 space-y-2 text-sm ${palette.muted}`}>
              {PLAN_FEATURES.free.map((feature) => (
                <li key={feature} className="flex items-start gap-2">
                  <svg className="mt-0.5 h-4 w-4 shrink-0 text-emerald-300" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="m5 13 4 4L19 7" />
                  </svg>
                  {feature}
                </li>
              ))}
            </ul>
            <button
              type="button"
              onClick={handleStartFree}
              className="mt-6 h-12 w-full rounded-full bg-gradient-to-r from-indigo-400 via-violet-400 to-fuchsia-400 text-sm font-semibold text-slate-950"
            >
              Start Free
            </button>
            <p className={`mt-3 text-xs ${palette.muted}`}>No credit card required for Free.</p>
          </article>

          <article className={`relative rounded-2xl border p-6 backdrop-blur-xl shadow-[0_0_26px_rgba(139,92,246,0.28)] ${palette.card}`}>
            <span className="absolute right-4 top-4 rounded-full bg-violet-500/90 px-3 py-1 text-[10px] font-semibold tracking-[0.08em] text-white">
              POPULAR
            </span>
            <h2 className="text-2xl font-semibold">Pro</h2>
            <p className="mt-2 text-3xl font-semibold">Rs 399<span className={`text-sm font-normal ${palette.muted}`}> / month</span></p>
            <ul className={`mt-4 space-y-2 text-sm ${palette.muted}`}>
              {PLAN_FEATURES.pro.map((feature) => (
                <li key={feature} className="flex items-start gap-2">
                  <svg className="mt-0.5 h-4 w-4 shrink-0 text-emerald-300" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="m5 13 4 4L19 7" />
                  </svg>
                  {feature}
                </li>
              ))}
            </ul>
            <button
              type="button"
              onClick={handleProAction}
              disabled={loading}
              className={`mt-6 h-12 w-full rounded-full text-sm font-semibold text-slate-950 ${
                activePlan === 'pro'
                  ? 'bg-slate-300 text-slate-700'
                  : 'bg-gradient-to-r from-indigo-400 via-violet-400 to-fuchsia-400'
              }`}
            >
              {activePlan === 'pro' ? "You're on Pro" : 'Upgrade to Pro'}
            </button>
            <p className={`mt-3 text-xs ${palette.muted}`}>Best for daily style creators and power users.</p>
          </article>

          <article className={`relative rounded-2xl border p-6 backdrop-blur-xl md:col-span-2 xl:col-span-1 ${palette.card}`}>
            <span className="absolute right-4 top-4 rounded-full bg-slate-700/90 px-3 py-1 text-[10px] font-semibold tracking-[0.08em] text-white">
              ENTERPRISE
            </span>
            <h2 className="text-2xl font-semibold">B2B</h2>
            <p className="mt-2 text-3xl font-semibold">Custom<span className={`text-sm font-normal ${palette.muted}`}> pricing</span></p>
            <ul className={`mt-4 space-y-2 text-sm ${palette.muted}`}>
              {PLAN_FEATURES.b2b.map((feature) => (
                <li key={feature} className="flex items-start gap-2">
                  <svg className="mt-0.5 h-4 w-4 shrink-0 text-emerald-300" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="m5 13 4 4L19 7" />
                  </svg>
                  {feature}
                </li>
              ))}
            </ul>
            <button
              type="button"
              onClick={openB2BForm}
              className="mt-6 h-12 w-full rounded-full bg-gradient-to-r from-indigo-400 via-violet-400 to-fuchsia-400 text-sm font-semibold text-slate-950"
            >
              Contact Sales
            </button>
            <p className={`mt-3 text-xs ${palette.muted}`}>Need a custom plan? We will tailor it for your brand scale.</p>
          </article>
        </section>

        {showB2BForm ? (
          <section className={`mx-auto mt-8 max-w-3xl rounded-2xl border p-6 backdrop-blur-xl ${palette.card}`}>
            <h3 className="text-xl font-semibold">Contact B2B Sales</h3>
            <p className={`mt-2 text-sm ${palette.muted}`}>
              Share your requirements and our team will reach out shortly.
            </p>
            <form onSubmit={submitB2BForm} className="mt-5 grid grid-cols-1 gap-3 md:grid-cols-2">
              <label className="block">
                <span className="mb-1 block text-xs font-medium">Company name</span>
                <input
                  value={b2bForm.companyName}
                  onChange={(event) => setB2bForm((prev) => ({ ...prev, companyName: event.target.value }))}
                  className={`h-11 w-full rounded-xl border px-3 text-sm outline-none ${palette.input}`}
                />
                {b2bErrors.companyName ? <span className="mt-1 block text-xs text-red-300">{b2bErrors.companyName}</span> : null}
              </label>
              <label className="block">
                <span className="mb-1 block text-xs font-medium">Email</span>
                <input
                  value={b2bForm.email}
                  onChange={(event) => setB2bForm((prev) => ({ ...prev, email: event.target.value }))}
                  className={`h-11 w-full rounded-xl border px-3 text-sm outline-none ${palette.input}`}
                />
                {b2bErrors.email ? <span className="mt-1 block text-xs text-red-300">{b2bErrors.email}</span> : null}
              </label>
              <label className="block">
                <span className="mb-1 block text-xs font-medium">Phone</span>
                <input
                  value={b2bForm.phone}
                  onChange={(event) => setB2bForm((prev) => ({ ...prev, phone: event.target.value }))}
                  className={`h-11 w-full rounded-xl border px-3 text-sm outline-none ${palette.input}`}
                />
                {b2bErrors.phone ? <span className="mt-1 block text-xs text-red-300">{b2bErrors.phone}</span> : null}
              </label>
              <label className="block">
                <span className="mb-1 block text-xs font-medium">Monthly try-ons expected volume</span>
                <input
                  value={b2bForm.monthlyVolume}
                  onChange={(event) => setB2bForm((prev) => ({ ...prev, monthlyVolume: event.target.value }))}
                  className={`h-11 w-full rounded-xl border px-3 text-sm outline-none ${palette.input}`}
                />
              </label>
              <label className="block md:col-span-2">
                <span className="mb-1 block text-xs font-medium">Website URL</span>
                <input
                  value={b2bForm.websiteUrl}
                  onChange={(event) => setB2bForm((prev) => ({ ...prev, websiteUrl: event.target.value }))}
                  className={`h-11 w-full rounded-xl border px-3 text-sm outline-none ${palette.input}`}
                />
              </label>
              <div className="mt-2 flex gap-2 md:col-span-2">
                <button
                  type="submit"
                  disabled={loading}
                  className="h-11 rounded-full bg-gradient-to-r from-indigo-400 via-violet-400 to-fuchsia-400 px-5 text-sm font-semibold text-slate-950 disabled:opacity-60"
                >
                  {loading ? 'Sending...' : 'Submit'}
                </button>
                <button
                  type="button"
                  onClick={() => setShowB2BForm(false)}
                  className={`h-11 rounded-full border px-5 text-sm ${palette.buttonGhost}`}
                >
                  Cancel
                </button>
              </div>
            </form>
          </section>
        ) : null}
      </div>
    </main>
  )
}
