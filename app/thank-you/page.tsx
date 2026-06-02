'use client'

import { Suspense } from 'react'

import Link from 'next/link'
import { useRouter, useSearchParams } from 'next/navigation'
import { FormEvent, useEffect, useMemo, useState } from 'react'

type Theme = 'dark' | 'light'
type ActionType = 'register' | 'subscribe' | 'purchase' | 'invite'

function ThankYouPage() {
  const router = useRouter()
  const searchParams = useSearchParams()

  const [theme, setTheme] = useState<Theme>(() => {
    if (typeof window === 'undefined') return 'dark'
    const stored = localStorage.getItem('fitora_theme')
    return stored === 'light' ? 'light' : 'dark'
  })

  const [actionType, setActionType] = useState<ActionType>('subscribe')
  const [orderId, setOrderId] = useState<string | null>(null)
  const [subscriptionId, setSubscriptionId] = useState<string | null>(null)
  const [emailSent, setEmailSent] = useState(false)
  const [inviteEmail, setInviteEmail] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [success, setSuccess] = useState<string | null>(null)
  const [isLoggedIn, setIsLoggedIn] = useState(false)

  useEffect(() => {
    localStorage.setItem('fitora_theme', theme)
  }, [theme])

  useEffect(() => {
    const id = window.setTimeout(() => {
      const token = localStorage.getItem('fitora_token')
      setIsLoggedIn(Boolean(token))

      const intent = searchParams.get('intent')
      if (intent === 'register' || intent === 'subscribe' || intent === 'purchase' || intent === 'invite') {
        setActionType(intent)
      } else {
        setActionType('subscribe')
      }

      if (searchParams.get('token')) {
        setSuccess('You will be logged in shortly via email confirmation.')
      }
    }, 0)
    return () => window.clearTimeout(id)
  }, [searchParams])

  useEffect(() => {
    const id = window.setTimeout(async () => {
      setLoading(true)
      setError(null)
      try {
        const response = await fetch('/api/user/last-order')
        const data = await response.json().catch(() => ({}))
        if (!response.ok) {
          setError('We will get in touch soon.')
          return
        }
        if (typeof data?.orderId === 'string') setOrderId(data.orderId)
        if (typeof data?.subscriptionId === 'string') setSubscriptionId(data.subscriptionId)
      } catch {
        setError('Confirmation email will arrive shortly.')
      } finally {
        setLoading(false)
      }
    }, 0)
    return () => window.clearTimeout(id)
  }, [])

  async function handleInviteSend(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setLoading(true)
    setError(null)
    setSuccess(null)

    try {
      const response = await fetch('/api/invite/send', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: inviteEmail, message: 'Join me on FITORA' }),
      })
      if (!response.ok) {
        setError('We will send your confirmation shortly.')
        return
      }
      setEmailSent(true)
      setSuccess('Invite sent!')
      setInviteEmail('')
    } catch {
      setError('We will send your confirmation shortly.')
    } finally {
      setLoading(false)
    }
  }

  const copy = useMemo(() => {
    if (actionType === 'register') {
      return {
        title: 'Registration successful.',
        subtitle: "You're moments away from trying on your first look.",
      }
    }
    if (actionType === 'purchase') {
      return {
        title: 'Your order was confirmed.',
        subtitle: 'Thanks for your purchase. Your premium access is almost ready.',
      }
    }
    if (actionType === 'invite') {
      return {
        title: 'Invite sent!',
        subtitle: 'Your friend will receive an email shortly.',
      }
    }
    return {
      title: 'Thank you for subscribing!',
      subtitle: "You're moments away from trying on your first look.",
    }
  }, [actionType])

  const palette =
    theme === 'dark'
      ? {
          page: 'text-white bg-[radial-gradient(circle_at_20%_10%,rgba(56,189,248,0.20),transparent_38%),radial-gradient(circle_at_80%_85%,rgba(168,85,247,0.20),transparent_36%),linear-gradient(165deg,#070d1b_0%,#121b33_48%,#1f1a3a_100%)]',
          shell: 'bg-white/10 border-white/15',
          card: 'bg-black/25 border-white/15',
          muted: 'text-slate-300',
          ghost: 'bg-white/8 border-white/20 hover:bg-white/15',
          input: 'bg-white/8 border-white/20 placeholder:text-slate-300 text-white',
        }
      : {
          page: 'text-slate-900 bg-[radial-gradient(circle_at_20%_10%,rgba(96,165,250,0.20),transparent_38%),radial-gradient(circle_at_80%_85%,rgba(196,181,253,0.35),transparent_36%),linear-gradient(165deg,#f8fafc_0%,#eef2ff_48%,#f5f3ff_100%)]',
          shell: 'bg-white/85 border-slate-300/80',
          card: 'bg-white/95 border-slate-300/80',
          muted: 'text-slate-600',
          ghost: 'bg-white border-slate-300 hover:bg-slate-50',
          input: 'bg-white border-slate-300 placeholder:text-slate-400 text-slate-900',
        }

  return (
    <main className={`min-h-screen ${palette.page}`}>
      <nav className="sticky top-0 z-40 px-4 pt-4 md:px-8">
        <div
          className={`mx-auto flex h-16 w-full max-w-7xl items-center justify-between rounded-2xl border px-4 backdrop-blur-xl md:px-6 ${palette.shell}`}
        >
          <p className="text-sm font-semibold tracking-[0.18em]">FITORA</p>
          <div className="flex items-center gap-2 text-xs md:gap-3 md:text-sm">
            <Link href="/">Home</Link>
            <Link href="/tryon">Try-On</Link>
            <Link href="/pricing">Pricing</Link>
            <Link href="/profile">My Profile</Link>
            <button
              type="button"
              onClick={() => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))}
              className={`inline-flex h-9 w-9 items-center justify-center rounded-full border ${palette.ghost}`}
              aria-label="Toggle theme"
            >
              {theme === 'dark' ? '☾' : '☀'}
            </button>
          </div>
        </div>
      </nav>

      <div className="mx-auto w-full max-w-4xl px-4 pb-12 pt-10 md:px-8">
        <section className="text-center">
          <div className="mx-auto mb-5 flex h-20 w-20 items-center justify-center rounded-full border border-emerald-300/40 bg-emerald-500/20">
            <svg className="h-9 w-9 text-emerald-200" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="m5 13 4 4L19 7" />
            </svg>
          </div>
          <h1 className="text-3xl font-semibold tracking-tight md:text-5xl">{copy.title}</h1>
          <p className={`mx-auto mt-3 max-w-2xl text-sm md:text-base ${palette.muted}`}>{copy.subtitle}</p>
          {orderId ? <p className={`mt-2 text-xs ${palette.muted}`}>Order ID: {orderId}</p> : null}
          {subscriptionId ? <p className={`text-xs ${palette.muted}`}>Subscription ID: {subscriptionId}</p> : null}
        </section>

        {error ? (
          <p className="mt-5 rounded-xl border border-red-300/40 bg-red-500/10 px-3 py-2 text-sm text-red-200">{error}</p>
        ) : null}
        {success ? (
          <p className="mt-5 rounded-xl border border-emerald-300/40 bg-emerald-500/10 px-3 py-2 text-sm text-emerald-200">
            {success}
          </p>
        ) : null}

        {!isLoggedIn ? (
          <p className={`mt-5 text-center text-sm ${palette.muted}`}>
            You will be logged in shortly via email confirmation.
          </p>
        ) : null}

        <section className={`mt-8 rounded-2xl border p-5 backdrop-blur-xl ${palette.card}`}>
          <h2 className="text-xl font-semibold">What happens next?</h2>
          <ul className={`mt-3 list-disc space-y-1 pl-5 text-sm ${palette.muted}`}>
            <li>Your subscription is active.</li>
            <li>You will receive a confirmation email shortly.</li>
            <li>You can now use unlimited try-ons if your plan includes Pro benefits.</li>
          </ul>
        </section>

        <section className="mt-6 grid grid-cols-1 gap-3 md:grid-cols-3">
          {[
            'Get started with /try-on',
            'View Dashboard insights',
            'Explore FITORA brand partners',
          ].map((item) => (
            <article key={item} className={`rounded-2xl border p-4 ${palette.card}`}>
              <div className="mb-2 h-8 w-8 rounded-full border border-white/20 bg-white/10" />
              <p className={`text-sm ${palette.muted}`}>{item}</p>
            </article>
          ))}
        </section>

        <section className={`mt-6 rounded-2xl border p-5 backdrop-blur-xl ${palette.card}`}>
          <h2 className="text-xl font-semibold">Love FITORA? Share it with a friend and get extra credits.</h2>
          <form onSubmit={handleInviteSend} className="mt-4 flex flex-col gap-3 sm:flex-row">
            <input
              value={inviteEmail}
              onChange={(event) => setInviteEmail(event.target.value)}
              className={`h-12 flex-1 rounded-full border px-4 text-sm outline-none ${palette.input}`}
            />
            <button
              type="submit"
              disabled={loading}
              className="h-12 rounded-full bg-gradient-to-r from-indigo-400 via-violet-400 to-fuchsia-400 px-5 text-sm font-semibold text-slate-950 disabled:opacity-60"
            >
              {loading ? 'Loading...' : 'Send Invite'}
            </button>
          </form>
          <div className="mt-4 flex flex-wrap gap-2">
            {['WhatsApp', 'Instagram', 'LinkedIn', 'X'].map((network) => (
              <button key={network} type="button" className={`h-10 rounded-full border px-4 text-xs ${palette.ghost}`}>
                Share on {network}
              </button>
            ))}
          </div>
          {emailSent ? <p className={`mt-2 text-xs ${palette.muted}`}>Invite processed successfully.</p> : null}
        </section>

        <section className="mt-6 flex flex-wrap justify-center gap-2">
          <button
            type="button"
            onClick={() => router.push('/tryon')}
            className="h-12 rounded-full bg-gradient-to-r from-indigo-400 via-violet-400 to-fuchsia-400 px-6 text-sm font-semibold text-slate-950"
          >
            Go to Try-On
          </button>
          <button
            type="button"
            onClick={() => router.push('/dashboard')}
            className={`h-12 rounded-full border px-6 text-sm ${palette.ghost}`}
          >
            View Dashboard
          </button>
        </section>
      </div>
    </main>
  )
}

// Wrapper to satisfy Next.js static generation (useSearchParams needs Suspense)
export default function ThankYouPageWrapper() {
  return (
    <Suspense fallback={<div />}>
      <ThankYouPage />
    </Suspense>
  );
}
