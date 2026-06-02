'use client'

import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useCallback, useEffect, useMemo, useState } from 'react'
import AppNav from '@/components/layout/AppNav'

type Theme = 'dark' | 'light'
type SectionKey = 'overview' | 'getting-started' | 'endpoints' | 'widget' | 'examples' | 'faq'

const SECTIONS: Array<{ key: SectionKey; label: string }> = [
  { key: 'overview', label: 'Overview' },
  { key: 'getting-started', label: 'Getting Started' },
  { key: 'endpoints', label: 'Endpoints' },
  { key: 'widget', label: 'Widget' },
  { key: 'examples', label: 'Examples' },
  { key: 'faq', label: 'FAQ' },
]

export default function ApiDocsPage() {
  const router = useRouter()

  const [theme, setTheme] = useState<Theme>(() => {
    if (typeof window === 'undefined') return 'dark'
    const stored = localStorage.getItem('fitora_theme')
    return stored === 'light' ? 'light' : 'dark'
  })
  const [activeSection, setActiveSection] = useState<SectionKey>('overview')
  const [apiKey, setApiKey] = useState<string | null>(null)
  const [maskedKey, setMaskedKey] = useState<string | null>(null)
  const [showFullKey, setShowFullKey] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [success, setSuccess] = useState<string | null>(null)
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const [hasBrandAccess, setHasBrandAccess] = useState(true)
  const [showDemo, setShowDemo] = useState(false)

  useEffect(() => {
    localStorage.setItem('fitora_theme', theme)
  }, [theme])

  const fetchApiKey = useCallback(async () => {
    const token = localStorage.getItem('fitora_token')
    const role = localStorage.getItem('fitora_role')

    setIsLoggedIn(Boolean(token))
    if (!token) return

    if (role && role !== 'seller' && role !== 'brand' && role !== 'admin') {
      setHasBrandAccess(false)
      return
    }

    setLoading(true)
    setError(null)
    try {
      const response = await fetch('/api/user/api-key', {
        headers: { Authorization: `Bearer ${token}` },
      })
      const data = await response.json().catch(() => ({}))

      if (!response.ok) {
        setError('Failed to fetch API key.')
        return
      }

      const key = typeof data.api_key === 'string' ? data.api_key : ''
      if (!key) {
        setError('Please contact support.')
        return
      }

      setApiKey(key)
      const masked =
        key.length > 10 ? `${key.slice(0, 8)}****${key.slice(-4)}` : `${key.slice(0, 4)}****`
      setMaskedKey(masked)
    } catch {
      setError('Failed to fetch API key.')
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    const id = window.setTimeout(() => {
      void fetchApiKey()
    }, 0)
    return () => window.clearTimeout(id)
  }, [fetchApiKey])

  const palette = useMemo(
    () =>
      theme === 'dark'
        ? {
            page: 'text-white bg-[radial-gradient(circle_at_20%_10%,rgba(56,189,248,0.20),transparent_38%),radial-gradient(circle_at_80%_85%,rgba(168,85,247,0.20),transparent_36%),linear-gradient(165deg,#070d1b_0%,#121b33_48%,#1f1a3a_100%)]',
            shell: 'bg-white/10 border-white/15',
            card: 'bg-black/25 border-white/15',
            muted: 'text-slate-300',
            ghost: 'bg-white/8 border-white/20 hover:bg-white/15',
            code: 'bg-black/40 border-white/20 text-slate-100',
          }
        : {
            page: 'text-slate-900 bg-[radial-gradient(circle_at_20%_10%,rgba(96,165,250,0.20),transparent_38%),radial-gradient(circle_at_80%_85%,rgba(196,181,253,0.35),transparent_36%),linear-gradient(165deg,#f8fafc_0%,#eef2ff_48%,#f5f3ff_100%)]',
            shell: 'bg-white/85 border-slate-300/80',
            card: 'bg-white/95 border-slate-300/80',
            muted: 'text-slate-600',
            ghost: 'bg-white border-slate-300 hover:bg-slate-50',
            code: 'bg-slate-100 border-slate-300/80 text-slate-800',
          },
    [theme]
  )

  function handleCopy() {
    if (!apiKey) return
    setSuccess('API key copied.')
  }

  function handleViewFullKey() {
    setShowFullKey(true)
    setSuccess(null)
  }

  function renderSectionContent() {
    if (activeSection === 'overview') {
      return (
        <div className="space-y-3">
          <h2 className="text-2xl font-semibold">Overview</h2>
          <p className={palette.muted}>
            FITORA Brand API helps fashion brands integrate virtual try-on into product journeys with a lightweight
            integration flow.
          </p>
          <p className={palette.muted}>
            Brands use this to increase conversion, reduce returns, and offer an immersive trial experience directly
            on PDP, app, or checkout funnels.
          </p>
        </div>
      )
    }

    if (activeSection === 'getting-started') {
      return (
        <div className="space-y-3">
          <h2 className="text-2xl font-semibold">Getting Started</h2>
          <ol className={`space-y-2 text-sm ${palette.muted}`}>
            <li>Step 1: Get your API key from your FITORA brand console.</li>
            <li>Step 2: Add our widget script in your head section.</li>
            <li>Step 3: Add product data attributes on garment images and action buttons.</li>
            <li>Step 4: Test the full flow in sandbox before going live.</li>
          </ol>
        </div>
      )
    }

    if (activeSection === 'endpoints') {
      const endpointCards = [
        {
          method: 'POST',
          path: '/api/try-on',
          desc: 'Generate a virtual try-on result with user image and garment metadata.',
          params: 'Headers: Authorization. Body: user_image_url, garment_image_url, product_id.',
          response: 'Fields: try_on_url, fit_score, size_recommendation, latency_ms.',
        },
        {
          method: 'GET',
          path: '/api/products',
          desc: 'Fetch available garment catalog for widget rendering.',
          params: 'Query: search, category, size, price_min, price_max.',
          response: 'Fields: products array with id, name, image, price, sizes.',
        },
        {
          method: 'GET',
          path: '/api/analytics/brand',
          desc: 'Read KPI and activity metrics for your brand dashboard.',
          params: 'Query: range (7d, 30d, 90d).',
          response: 'Fields: kpis, charts, recentActions.',
        },
      ]

      return (
        <div className="space-y-4">
          <h2 className="text-2xl font-semibold">Endpoints</h2>
          {endpointCards.map((endpoint) => (
            <article key={endpoint.path} className={`rounded-2xl border p-4 ${palette.card}`}>
              <p className="text-sm font-semibold">
                {endpoint.method} {endpoint.path}
              </p>
              <p className={`mt-2 text-sm ${palette.muted}`}>{endpoint.desc}</p>
              <p className={`mt-2 text-xs ${palette.muted}`}>Parameters: {endpoint.params}</p>
              <p className={`mt-1 text-xs ${palette.muted}`}>Sample response: {endpoint.response}</p>
            </article>
          ))}
        </div>
      )
    }

    if (activeSection === 'widget') {
      return (
        <div className="space-y-3">
          <h2 className="text-2xl font-semibold">Widget</h2>
          <p className={palette.muted}>
            Embed FITORA widget via iframe in your PDP and pass garment and user metadata using approved data
            attributes or secure query parameters.
          </p>
          <p className={palette.muted}>
            Choose client-side embed for faster setup or server-side embed for strict control and validation.
          </p>
          <button
            type="button"
            onClick={() => setShowDemo(true)}
            className="h-11 rounded-full bg-gradient-to-r from-indigo-400 via-violet-400 to-fuchsia-400 px-5 text-sm font-semibold text-slate-950"
          >
            Try Widget
          </button>
        </div>
      )
    }

    if (activeSection === 'examples') {
      return (
        <div className="space-y-3">
          <h2 className="text-2xl font-semibold">Examples</h2>
          <div className={`grid grid-cols-1 gap-3 md:grid-cols-3`}>
            {[
              'Example 1: Myntra-style PDP flow with Try On This CTA.',
              'Example 2: Shopify product page with embedded FITORA panel.',
              'Example 3: Boutique brand page with side-drawer try-on experience.',
            ].map((text) => (
              <div key={text} className={`rounded-xl border p-3 ${palette.card}`}>
                <p className={`text-sm ${palette.muted}`}>{text}</p>
              </div>
            ))}
          </div>
        </div>
      )
    }

    return (
      <div className="space-y-3">
        <h2 className="text-2xl font-semibold">FAQ</h2>
        <div className={`space-y-3 text-sm ${palette.muted}`}>
          <p>How is revenue share calculated? It is based on agreed commercial terms and validated conversions.</p>
          <p>What are latency and SLA expectations? Standard enterprise SLA with monitored regional latency.</p>
          <p>Can I customize widget UI? Yes, branding and theme tokens are configurable for partner plans.</p>
          <p>How do I test in sandbox? Use sandbox key and staging widget URL before switching production keys.</p>
          <p>Need a custom integration? Contact Support.</p>
        </div>
      </div>
    )
  }

  return (
    <main className={`min-h-screen ${palette.page}`}>
      <AppNav />

      <div className="mx-auto w-full max-w-7xl px-4 pb-10 pt-8 md:px-8 md:pt-12">
        <section className="mb-8 flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <div>
            <h1 className="text-3xl font-semibold tracking-tight md:text-5xl">Brand API & Widget</h1>
            <p className={`mt-3 max-w-2xl text-sm md:text-base ${palette.muted}`}>
              Embed FITORA&apos;s virtual try-on experience into your website or app.
            </p>
          </div>
          <button
            type="button"
            onClick={() => setShowDemo(true)}
            className="h-11 rounded-full bg-gradient-to-r from-indigo-400 via-violet-400 to-fuchsia-400 px-5 text-sm font-semibold text-slate-950"
          >
            Try Interactive Demo
          </button>
        </section>

        {error ? (
          <p className="mb-4 rounded-xl border border-red-300/40 bg-red-500/10 px-3 py-2 text-sm text-red-200">{error}</p>
        ) : null}
        {success ? (
          <p className="mb-4 rounded-xl border border-emerald-300/40 bg-emerald-500/10 px-3 py-2 text-sm text-emerald-200">
            {success}
          </p>
        ) : null}

        <section className="grid grid-cols-1 gap-6 xl:grid-cols-12">
          <aside className={`rounded-2xl border p-4 backdrop-blur-xl xl:col-span-3 ${palette.card}`}>
            <div className="space-y-2">
              {SECTIONS.map((section) => (
                <button
                  key={section.key}
                  type="button"
                  onClick={() => setActiveSection(section.key)}
                  className={`w-full rounded-xl border px-3 py-2 text-left text-sm ${
                    activeSection === section.key ? 'border-violet-300 bg-violet-500/20' : palette.ghost
                  }`}
                >
                  {section.label}
                </button>
              ))}
            </div>
          </aside>

          <div className="space-y-4 xl:col-span-9">
            <section className={`rounded-2xl border p-5 backdrop-blur-xl md:p-6 ${palette.card}`}>
              <h2 className="text-lg font-semibold">API Key Access</h2>
              {!isLoggedIn ? (
                <div className="mt-3">
                  <p className={`text-sm ${palette.muted}`}>Sign in to view your API key.</p>
                  <button
                    type="button"
                    onClick={() => router.push('/login?next=/api-docs')}
                    className="mt-3 h-10 rounded-full bg-gradient-to-r from-indigo-400 via-violet-400 to-fuchsia-400 px-4 text-sm font-semibold text-slate-950"
                  >
                    Sign In
                  </button>
                </div>
              ) : !hasBrandAccess ? (
                <p className={`mt-3 text-sm ${palette.muted}`}>
                  You do not have access to API keys. Please contact support.
                </p>
              ) : (
                <div className="mt-3 space-y-3">
                  <div className={`rounded-xl border p-3 ${palette.code}`}>
                    <p className="font-mono text-sm">
                      API Key: {showFullKey ? apiKey || 'Unavailable' : maskedKey || 'Loading...'}
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <button
                      type="button"
                      onClick={handleViewFullKey}
                      disabled={loading || !apiKey}
                      className="h-10 rounded-full bg-gradient-to-r from-indigo-400 via-violet-400 to-fuchsia-400 px-4 text-sm font-semibold text-slate-950 disabled:opacity-60"
                    >
                      View Full Key
                    </button>
                    <button
                      type="button"
                      onClick={handleCopy}
                      disabled={!apiKey}
                      className={`h-10 rounded-full border px-4 text-sm ${palette.ghost} disabled:opacity-60`}
                    >
                      Copy
                    </button>
                  </div>
                </div>
              )}
            </section>

            <section className={`rounded-2xl border p-5 backdrop-blur-xl md:p-6 ${palette.card}`}>{renderSectionContent()}</section>
          </div>
        </section>
      </div>

      {showDemo ? (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4">
          <div className={`w-full max-w-3xl rounded-2xl border p-5 ${palette.card}`}>
            <div className="mb-3 flex items-center justify-between">
              <h3 className="text-lg font-semibold">Try the Widget (Demo only)</h3>
              <button type="button" onClick={() => setShowDemo(false)} className={`h-9 rounded-full border px-3 text-xs ${palette.ghost}`}>
                Close
              </button>
            </div>
            <div className={`flex h-80 items-center justify-center rounded-xl border ${palette.code}`}>
              <p className={`text-sm ${palette.muted}`}>
                Interactive demo container. This uses sample data and has no billing impact.
              </p>
            </div>
          </div>
        </div>
      ) : null}
    </main>
  )
}
